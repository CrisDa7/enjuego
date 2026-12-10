import { vi } from 'vitest';

import type { Prisma } from '../../../generated/prisma/client.js';
import type { PrismaService } from '../../database/prisma.service.js';
import type { PasswordService } from '../password/password.service.js';

import { PasswordPolicyError } from '../password/password-policy.js';
import { InvalidBootstrapInputError } from './bootstrap-input.js';

import {
  BootstrapAlreadyInitializedError,
  BootstrapPersistenceError,
  BootstrapService,
  BootstrapUnsafeStateError,
} from './bootstrap.service.js';

const userId = '550e8400-e29b-41d4-a716-446655440001';
const roleId = '550e8400-e29b-41d4-a716-446655440002';
const adminRoleId = '550e8400-e29b-41d4-a716-446655440003';
const assignmentId = '550e8400-e29b-41d4-a716-446655440004';

const password = 'Fixture password only for testing';

const input = {
  firstName: 'Test',
  lastName: 'Administrator',
  email: 'ADMIN@EXAMPLE.TEST',
  password,
  confirmPassword: password,
};

function createFixture() {
  const roles = [
    {
      id: roleId,
      code: 'SUPER_ADMIN',
      isSystemRole: true,
      isActive: true,
    },
    {
      id: adminRoleId,
      code: 'ADMIN',
      isSystemRole: true,
      isActive: true,
    },
  ];

  const hash = vi.fn().mockResolvedValue('fixture-hash');

  const queryRaw = vi.fn().mockResolvedValue([{ locked: 1 }]);
  const findState = vi.fn().mockResolvedValue(null);
  const countUsers = vi.fn().mockResolvedValue(0);
  const createUser = vi.fn().mockResolvedValue({ id: userId });

  const findUser = vi.fn().mockResolvedValue({
    id: userId,
    status: 'ACTIVE',
  });

  const createRoles = vi.fn().mockResolvedValue({ count: 2 });
  const findRoles = vi.fn().mockResolvedValue(roles);
  const findRole = vi.fn().mockResolvedValue(roles[0]);

  const createAssignment = vi.fn().mockResolvedValue({
    id: assignmentId,
    userId,
    roleId,
    scope: 'GLOBAL',
    status: 'ACTIVE',
  });

  const createState = vi.fn().mockResolvedValue({ id: 1 });
  const createAudit = vi.fn().mockResolvedValue({ id: 'audit-fixture' });

  const tx = {
    $queryRaw: queryRaw,
    user: {
      count: countUsers,
      create: createUser,
      findUnique: findUser,
    },
    role: {
      createMany: createRoles,
      findMany: findRoles,
      findUnique: findRole,
    },
    roleAssignment: {
      create: createAssignment,
    },
    bootstrapState: {
      findUnique: findState,
      create: createState,
    },
    auditLog: {
      create: createAudit,
    },
  } as unknown as Prisma.TransactionClient;

  const transaction = vi.fn(
    async (callback: (client: Prisma.TransactionClient) => Promise<unknown>) => callback(tx)
  );

  const prisma = {
    $transaction: transaction,
  } as unknown as PrismaService;

  const passwords = {
    hash,
  } as unknown as PasswordService;

  return {
    service: new BootstrapService(prisma, passwords),
    hash,
    transaction,
    queryRaw,
    findState,
    countUsers,
    createUser,
    createRoles,
    findRoles,
    createAssignment,
    createState,
    createAudit,
  };
}

describe('HU-011 bootstrap service', () => {
  it('creates the initial administrator in one transaction', async () => {
    const fixture = createFixture();

    const result = await fixture.service.initialize(input);

    expect(result).toEqual({
      userId,
      assignmentId,
      requestId: expect.stringMatching(/^[0-9a-f-]{36}$/),
      role: 'SUPER_ADMIN',
      scope: 'GLOBAL',
    });

    expect(fixture.hash).toHaveBeenCalledWith(password);

    expect(fixture.transaction).toHaveBeenCalledTimes(1);

    expect(fixture.transaction).toHaveBeenCalledWith(expect.any(Function), {
      isolationLevel: 'ReadCommitted',
      maxWait: 5000,
      timeout: 15000,
    });

    expect(fixture.createUser).toHaveBeenCalledWith({
      data: {
        firstName: 'Test',
        lastName: 'Administrator',
        email: 'admin@example.test',
        passwordHash: 'fixture-hash',
        status: 'ACTIVE',
        emailVerifiedAt: null,
        lastLoginAt: null,
      },
      select: { id: true },
    });

    expect(fixture.createState).toHaveBeenCalledWith({
      data: {
        id: 1,
        superAdminId: userId,
      },
      select: { id: true },
    });

    expect(fixture.createAudit).toHaveBeenCalledWith({
      data: {
        actorUserId: null,
        organizationId: null,
        action: 'INITIAL_SUPER_ADMIN_CREATED',
        resourceType: 'User',
        resourceId: userId,
        reason: 'SYSTEM_BOOTSTRAP',
        requestId: result.requestId,
        newData: {
          role: 'SUPER_ADMIN',
          scope: 'GLOBAL',
          assignmentId,
        },
      },
      select: { id: true },
    });

    expect(fixture.queryRaw).toHaveBeenCalledBefore(fixture.findState);

    expect(fixture.hash).toHaveBeenCalledBefore(fixture.transaction);

    expect(fixture.createState).toHaveBeenCalledBefore(fixture.createAudit);

    expect(JSON.stringify(result)).not.toContain(password);
    expect(JSON.stringify(result)).not.toContain('fixture-hash');
  });

  it('rejects invalid input before hashing or persistence', async () => {
    const fixture = createFixture();

    await expect(fixture.service.initialize({})).rejects.toThrow(InvalidBootstrapInputError);

    expect(fixture.hash).not.toHaveBeenCalled();
    expect(fixture.transaction).not.toHaveBeenCalled();
  });

  it('rejects a blocked password before opening a transaction', async () => {
    const fixture = createFixture();

    fixture.hash.mockRejectedValueOnce(new PasswordPolicyError());

    await expect(fixture.service.initialize(input)).rejects.toThrow(PasswordPolicyError);

    expect(fixture.transaction).not.toHaveBeenCalled();
  });

  it('rejects an already initialized platform', async () => {
    const fixture = createFixture();

    fixture.findState.mockResolvedValueOnce({ id: 1 });

    await expect(fixture.service.initialize(input)).rejects.toThrow(
      BootstrapAlreadyInitializedError
    );

    expect(fixture.countUsers).not.toHaveBeenCalled();
    expect(fixture.createRoles).not.toHaveBeenCalled();
    expect(fixture.createUser).not.toHaveBeenCalled();
    expect(fixture.createAudit).not.toHaveBeenCalled();
  });

  it('rejects existing users without a bootstrap record', async () => {
    const fixture = createFixture();

    fixture.countUsers.mockResolvedValueOnce(1);

    await expect(fixture.service.initialize(input)).rejects.toThrow(BootstrapUnsafeStateError);

    expect(fixture.createRoles).not.toHaveBeenCalled();
    expect(fixture.createUser).not.toHaveBeenCalled();
  });

  it('rejects an invalid initial role catalog', async () => {
    const fixture = createFixture();

    fixture.findRoles.mockResolvedValueOnce([]);

    await expect(fixture.service.initialize(input)).rejects.toThrow(BootstrapPersistenceError);

    expect(fixture.createUser).not.toHaveBeenCalled();
    expect(fixture.createAudit).not.toHaveBeenCalled();
  });

  it('rejects audit failure without exposing internal errors', async () => {
    const fixture = createFixture();

    fixture.createAudit.mockRejectedValueOnce(new Error('Sensitive fixture database details'));

    await expect(fixture.service.initialize(input)).rejects.toThrow(
      /^No se pudo completar la inicialización de la plataforma\.$/
    );

    expect(fixture.createState).toHaveBeenCalledTimes(1);
  });

  it('normalizes transaction failures', async () => {
    const fixture = createFixture();

    fixture.transaction.mockRejectedValueOnce(new Error('Private database connection information'));

    await expect(fixture.service.initialize(input)).rejects.toThrow(BootstrapPersistenceError);

    expect(fixture.createUser).not.toHaveBeenCalled();
  });
});
