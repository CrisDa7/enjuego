import { vi } from 'vitest';

import type { Prisma } from '../../../generated/prisma/client.js';

import { ensureInitialRoles, InvalidInitialRolesError, ROLE_CODES } from './initial-roles.js';

const superAdminRole = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  code: ROLE_CODES.SUPER_ADMIN,
  isSystemRole: true,
  isActive: true,
};

const adminRole = {
  id: '550e8400-e29b-41d4-a716-446655440002',
  code: ROLE_CODES.ADMIN,
  isSystemRole: true,
  isActive: true,
};

function createStore(rows = [superAdminRole, adminRole], count = 2) {
  const createMany = vi.fn().mockResolvedValue({ count });

  const findMany = vi.fn().mockResolvedValue(rows);

  const tx = {
    role: {
      createMany,
      findMany,
    },
  } as unknown as Pick<Prisma.TransactionClient, 'role'>;

  return {
    tx,
    createMany,
    findMany,
  };
}

describe('HU-011 initial roles', () => {
  it('creates the two initial protected roles', async () => {
    const store = createStore();

    await expect(ensureInitialRoles(store.tx)).resolves.toEqual({
      superAdminRoleId: superAdminRole.id,
      adminRoleId: adminRole.id,
    });

    expect(store.createMany).toHaveBeenCalledTimes(1);

    expect(store.createMany).toHaveBeenCalledWith({
      data: [
        expect.objectContaining({
          code: 'SUPER_ADMIN',
          isSystemRole: true,
          isActive: true,
        }),
        expect.objectContaining({
          code: 'ADMIN',
          isSystemRole: true,
          isActive: true,
        }),
      ],
      skipDuplicates: true,
    });
  });

  it('reuses existing valid roles without overwriting them', async () => {
    const store = createStore([superAdminRole, adminRole], 0);

    await expect(ensureInitialRoles(store.tx)).resolves.toEqual({
      superAdminRoleId: superAdminRole.id,
      adminRoleId: adminRole.id,
    });
  });

  it('does not depend on database result order', async () => {
    const store = createStore([adminRole, superAdminRole]);

    await expect(ensureInitialRoles(store.tx)).resolves.toEqual({
      superAdminRoleId: superAdminRole.id,
      adminRoleId: adminRole.id,
    });
  });

  it.each([
    [superAdminRole],
    [adminRole],
    [{ ...superAdminRole, isActive: false }, adminRole],
    [superAdminRole, { ...adminRole, isActive: false }],
    [{ ...superAdminRole, isSystemRole: false }, adminRole],
    [superAdminRole, { ...adminRole, isSystemRole: false }],
  ])('rejects incomplete or unsafe role catalogs', async (...rows) => {
    const store = createStore(rows);

    await expect(ensureInitialRoles(store.tx)).rejects.toThrow(InvalidInitialRolesError);
  });

  it('propagates persistence failures to the transaction', async () => {
    const store = createStore();

    store.createMany.mockRejectedValueOnce(new Error('Fixture persistence failure'));

    await expect(ensureInitialRoles(store.tx)).rejects.toThrow('Fixture persistence failure');

    expect(store.findMany).not.toHaveBeenCalled();
  });
});
