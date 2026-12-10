import type { Prisma } from '../../../generated/prisma/client.js';

import { ROLE_CODES } from './initial-roles.js';

export class InvalidInitialAssignmentError extends Error {
  constructor() {
    super('No se pudo asignar el rol administrativo inicial.');

    this.name = 'InvalidInitialAssignmentError';
  }
}

export async function assignInitialSuperAdmin(
  tx: Pick<Prisma.TransactionClient, 'user' | 'role' | 'roleAssignment'>,
  userId: string
) {
  const user = await tx.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      status: true,
    },
  });

  if (!user || user.status !== 'ACTIVE') {
    throw new InvalidInitialAssignmentError();
  }

  const role = await tx.role.findUnique({
    where: {
      code: ROLE_CODES.SUPER_ADMIN,
    },
    select: {
      id: true,
      isSystemRole: true,
      isActive: true,
    },
  });

  if (!role || !role.isSystemRole || !role.isActive) {
    throw new InvalidInitialAssignmentError();
  }

  return tx.roleAssignment.create({
    data: {
      userId: user.id,
      roleId: role.id,
      scope: 'GLOBAL',
      organizationId: null,
      status: 'ACTIVE',
      assignedById: null,
      revokedAt: null,
    },
    select: {
      id: true,
      userId: true,
      roleId: true,
      scope: true,
      status: true,
    },
  });
}
