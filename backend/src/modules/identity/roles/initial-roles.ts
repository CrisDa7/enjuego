import type { Prisma } from '../../../generated/prisma/client.js';

export const ROLE_CODES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
} as const;

const initialRoles = [
  {
    code: ROLE_CODES.SUPER_ADMIN,
    name: 'Superadministrador',
    description: 'Administrador global de la plataforma EnJuego.',
    isSystemRole: true,
    isActive: true,
  },
  {
    code: ROLE_CODES.ADMIN,
    name: 'Administrador',
    description: 'Administrador autorizado de una organización.',
    isSystemRole: true,
    isActive: true,
  },
] as const;

export class InvalidInitialRolesError extends Error {
  constructor() {
    super('El catálogo inicial de roles no es válido.');

    this.name = 'InvalidInitialRolesError';
  }
}

export type InitialRoleIds = {
  superAdminRoleId: string;
  adminRoleId: string;
};

export async function ensureInitialRoles(
  tx: Pick<Prisma.TransactionClient, 'role'>
): Promise<InitialRoleIds> {
  await tx.role.createMany({
    data: initialRoles.map((role) => ({ ...role })),
    skipDuplicates: true,
  });

  const roles = await tx.role.findMany({
    where: {
      code: {
        in: [ROLE_CODES.SUPER_ADMIN, ROLE_CODES.ADMIN],
      },
    },
    select: {
      id: true,
      code: true,
      isSystemRole: true,
      isActive: true,
    },
  });

  const superAdmin = roles.find((role) => role.code === ROLE_CODES.SUPER_ADMIN);

  const admin = roles.find((role) => role.code === ROLE_CODES.ADMIN);

  if (
    roles.length !== 2 ||
    !superAdmin ||
    !admin ||
    !superAdmin.isSystemRole ||
    !admin.isSystemRole ||
    !superAdmin.isActive ||
    !admin.isActive
  ) {
    throw new InvalidInitialRolesError();
  }

  return {
    superAdminRoleId: superAdmin.id,
    adminRoleId: admin.id,
  };
}
