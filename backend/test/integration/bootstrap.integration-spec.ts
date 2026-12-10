import type { INestApplicationContext } from '@nestjs/common';

import { NestFactory } from '@nestjs/core';

import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { DatabaseModule } from '../../src/modules/database/database.module.js';
import { PrismaService } from '../../src/modules/database/prisma.service.js';
import { PasswordService } from '../../src/modules/identity/password/password.service.js';

import {
  BootstrapAlreadyInitializedError,
  BootstrapPersistenceError,
  BootstrapService,
  BootstrapUnsafeStateError,
} from '../../src/modules/identity/bootstrap/bootstrap.service.js';

describe('HU-011 isolated bootstrap integration', () => {
  let app: INestApplicationContext | undefined;
  let prisma: PrismaService;
  let service: BootstrapService;
  let cleanupAllowed = false;

  const passwords = new PasswordService();

  const password = 'Fixture password only for integration tests';

  function input(email = 'bootstrap@example.test') {
    return {
      firstName: 'Test',
      lastName: 'Administrator',
      email,
      password,
      confirmPassword: password,
    };
  }

  async function counts() {
    return {
      users: await prisma.user.count(),
      roles: await prisma.role.count(),
      assignments: await prisma.roleAssignment.count(),
      bootstrap: await prisma.bootstrapState.count(),
      audits: await prisma.auditLog.count(),
    };
  }

  const empty = {
    users: 0,
    roles: 0,
    assignments: 0,
    bootstrap: 0,
    audits: 0,
  };

  beforeAll(async () => {
    const url = new URL(process.env.DATABASE_URL ?? '');

    if (
      process.env.NODE_ENV !== 'test' ||
      process.env.APP_ENV !== 'test' ||
      url.protocol !== 'postgresql:' ||
      url.hostname !== 'postgres-test' ||
      url.port !== '5432' ||
      url.username !== 'enjuego_test' ||
      url.pathname !== '/enjuego_test' ||
      url.password !== process.env.ENJUEGO_TEST_DB_PASSWORD ||
      !/^[a-f0-9]{64}$/.test(url.password)
    ) {
      throw new Error('Unsafe integration database target');
    }

    app = await NestFactory.createApplicationContext(DatabaseModule, {
      logger: false,
      abortOnError: false,
    });

    prisma = app.get(PrismaService);

    const identity = await prisma.$queryRaw<{ database: string; username: string }[]>`
      SELECT current_database() AS database,
             current_user AS username
    `;

    expect(identity).toEqual([
      {
        database: 'enjuego_test',
        username: 'enjuego_test',
      },
    ]);

    service = new BootstrapService(prisma, passwords);
  });

  beforeEach(async () => {
    cleanupAllowed = false;

    expect(await counts()).toEqual(empty);

    cleanupAllowed = true;
  });

  afterEach(async () => {
    if (!cleanupAllowed) {
      return;
    }

    // Only executed inside the verified disposable database.
    await prisma.$transaction([
      prisma.auditLog.deleteMany(),
      prisma.bootstrapState.deleteMany(),
      prisma.roleAssignment.deleteMany(),
      prisma.user.deleteMany(),
      prisma.role.deleteMany(),
    ]);

    cleanupAllowed = false;

    expect(await counts()).toEqual(empty);
  });

  afterAll(async () => {
    await app?.close();
  });

  it('CP-BOOT-I01 persists the administrator and all related records', async () => {
    const result = await service.initialize(input('BOOTSTRAP@EXAMPLE.TEST'));

    expect(await counts()).toEqual({
      users: 1,
      roles: 2,
      assignments: 1,
      bootstrap: 1,
      audits: 1,
    });

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: result.userId },
    });

    expect(user.email).toBe('bootstrap@example.test');
    expect(user.status).toBe('ACTIVE');
    expect(user.emailVerifiedAt).toBeNull();

    expect(user.passwordHash).not.toBe(password);

    await expect(passwords.verify(password, user.passwordHash)).resolves.toBe(true);

    const assignment = await prisma.roleAssignment.findUniqueOrThrow({
      where: { id: result.assignmentId },
      include: { role: true },
    });

    expect(assignment).toMatchObject({
      userId: result.userId,
      scope: 'GLOBAL',
      status: 'ACTIVE',
      organizationId: null,
      assignedById: null,
      role: {
        code: 'SUPER_ADMIN',
        isSystemRole: true,
        isActive: true,
      },
    });

    const state = await prisma.bootstrapState.findUniqueOrThrow({
      where: { id: 1 },
    });

    expect(state.superAdminId).toBe(result.userId);

    const audit = await prisma.auditLog.findFirstOrThrow({
      where: { requestId: result.requestId },
    });

    expect(audit).toMatchObject({
      action: 'INITIAL_SUPER_ADMIN_CREATED',
      resourceId: result.userId,
      actorUserId: null,
      organizationId: null,
      reason: 'SYSTEM_BOOTSTRAP',
    });

    expect(JSON.stringify(audit)).not.toContain(password);
    expect(JSON.stringify(audit)).not.toContain(user.passwordHash);
  });

  it('CP-BOOT-I02 prevents reinitialization after deactivation', async () => {
    const original = await service.initialize(input());

    await prisma.user.update({
      where: { id: original.userId },
      data: { status: 'INACTIVE' },
    });

    await expect(service.initialize(input('second@example.test'))).rejects.toThrow(
      BootstrapAlreadyInitializedError
    );

    expect(await counts()).toEqual({
      users: 1,
      roles: 2,
      assignments: 1,
      bootstrap: 1,
      audits: 1,
    });

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: original.userId },
    });

    expect(user.status).toBe('INACTIVE');
    expect(user.email).toBe('bootstrap@example.test');
  });

  it('CP-BOOT-I03 permits only one concurrent initialization', async () => {
    const results = await Promise.allSettled([
      service.initialize(input('first@example.test')),
      service.initialize(input('second@example.test')),
    ]);

    expect(results.filter((result) => result.status === 'fulfilled')).toHaveLength(1);

    expect(results.find((result) => result.status === 'rejected')).toMatchObject({
      status: 'rejected',
      reason: expect.any(BootstrapAlreadyInitializedError),
    });

    expect(await counts()).toEqual({
      users: 1,
      roles: 2,
      assignments: 1,
      bootstrap: 1,
      audits: 1,
    });
  });

  it('CP-BOOT-I04 rolls back every record if the audit write fails', async () => {
    await prisma.$executeRaw`
      ALTER TABLE audit_logs
      ADD CONSTRAINT hu011_test_reject_bootstrap_audit
      CHECK (action <> 'INITIAL_SUPER_ADMIN_CREATED')
    `;

    try {
      await expect(service.initialize(input())).rejects.toThrow(BootstrapPersistenceError);

      expect(await counts()).toEqual(empty);
    } finally {
      await prisma.$executeRaw`
        ALTER TABLE audit_logs
        DROP CONSTRAINT hu011_test_reject_bootstrap_audit
      `;
    }

    // A successful retry also proves that the lock was released.
    await expect(service.initialize(input())).resolves.toMatchObject({
      role: 'SUPER_ADMIN',
      scope: 'GLOBAL',
    });
  });

  it('CP-BOOT-I05 rejects existing users without a bootstrap record', async () => {
    const existing = await prisma.user.create({
      data: {
        firstName: 'Existing',
        lastName: 'User',
        email: 'existing@example.test',
        passwordHash: await passwords.hash(password),
        status: 'ACTIVE',
      },
      select: { id: true },
    });

    await expect(service.initialize(input())).rejects.toThrow(BootstrapUnsafeStateError);

    expect(await counts()).toEqual({
      ...empty,
      users: 1,
    });

    expect(
      await prisma.user.findUnique({
        where: { id: existing.id },
        select: { id: true },
      })
    ).toEqual(existing);
  });
});
