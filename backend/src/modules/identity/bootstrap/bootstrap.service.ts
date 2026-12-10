import { randomUUID } from 'node:crypto';

import { Inject, Injectable } from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';
import { PasswordService } from '../password/password.service.js';
import { ensureInitialRoles, ROLE_CODES } from '../roles/initial-roles.js';
import { assignInitialSuperAdmin } from '../roles/initial-role-assignment.js';
import { validateBootstrapInput } from './bootstrap-input.js';

export class BootstrapAlreadyInitializedError extends Error {
  constructor() {
    super('La plataforma ya fue inicializada.');

    this.name = 'BootstrapAlreadyInitializedError';
  }
}

export class BootstrapUnsafeStateError extends Error {
  constructor() {
    super('La plataforma contiene usuarios y no puede inicializarse de forma segura.');

    this.name = 'BootstrapUnsafeStateError';
  }
}

export class BootstrapPersistenceError extends Error {
  constructor() {
    super('No se pudo completar la inicialización de la plataforma.');

    this.name = 'BootstrapPersistenceError';
  }
}

export type BootstrapResult = {
  userId: string;
  assignmentId: string;
  requestId: string;
  role: 'SUPER_ADMIN';
  scope: 'GLOBAL';
};

@Injectable()
export class BootstrapService {
  constructor(
    @Inject(PrismaService)
    private readonly prisma: PrismaService,

    @Inject(PasswordService)
    private readonly passwords: PasswordService
  ) {}

  async initialize(input: unknown): Promise<BootstrapResult> {
    const data = validateBootstrapInput(input);

    // Perform expensive cryptographic work before opening a transaction.
    const passwordHash = await this.passwords.hash(data.password);

    const requestId = randomUUID();

    try {
      return await this.prisma.$transaction(
        async (tx) => {
          // Reserved EnJuego transaction lock for HU-011 bootstrap.
          await tx.$queryRaw`
            SELECT 1 AS locked
            FROM pg_advisory_xact_lock(1162758725, 11)
          `;

          const state = await tx.bootstrapState.findUnique({
            where: { id: 1 },
            select: { id: true },
          });

          if (state) {
            throw new BootstrapAlreadyInitializedError();
          }

          const existingUsers = await tx.user.count();

          if (existingUsers !== 0) {
            throw new BootstrapUnsafeStateError();
          }

          await ensureInitialRoles(tx);

          const user = await tx.user.create({
            data: {
              firstName: data.firstName,
              lastName: data.lastName,
              email: data.email,
              passwordHash,
              status: 'ACTIVE',
              emailVerifiedAt: null,
              lastLoginAt: null,
            },
            select: {
              id: true,
            },
          });

          const assignment = await assignInitialSuperAdmin(tx, user.id);

          await tx.bootstrapState.create({
            data: {
              id: 1,
              superAdminId: user.id,
            },
            select: {
              id: true,
            },
          });

          await tx.auditLog.create({
            data: {
              actorUserId: null,
              organizationId: null,
              action: 'INITIAL_SUPER_ADMIN_CREATED',
              resourceType: 'User',
              resourceId: user.id,
              reason: 'SYSTEM_BOOTSTRAP',
              requestId,
              newData: {
                role: ROLE_CODES.SUPER_ADMIN,
                scope: 'GLOBAL',
                assignmentId: assignment.id,
              },
            },
            select: {
              id: true,
            },
          });

          return {
            userId: user.id,
            assignmentId: assignment.id,
            requestId,
            role: ROLE_CODES.SUPER_ADMIN,
            scope: 'GLOBAL',
          };
        },
        {
          isolationLevel: 'ReadCommitted',
          maxWait: 5000,
          timeout: 15000,
        }
      );
    } catch (error) {
      if (
        error instanceof BootstrapAlreadyInitializedError ||
        error instanceof BootstrapUnsafeStateError
      ) {
        throw error;
      }

      // Never expose raw database errors or credential data.
      throw new BootstrapPersistenceError();
    }
  }
}
