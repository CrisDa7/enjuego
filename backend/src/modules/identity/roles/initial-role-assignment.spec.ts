import { vi } from 'vitest';

import type { Prisma } from '../../../generated/prisma/client.js';

import {
  assignInitialSuperAdmin,
  InvalidInitialAssignmentError,
} from './initial-role-assignment.js';

type UserRow = {
  id: string;
  status: 'ACTIVE' | 'INVITED' | 'INACTIVE' | 'BLOCKED';
};

type RoleRow = {
  id: string;
  isSystemRole: boolean;
  isActive: boolean;
};

const userId = '550e8400-e29b-41d4-a716-446655440001';

const roleId = '550e8400-e29b-41d4-a716-446655440002';

const assignmentId = '550e8400-e29b-41d4-a716-446655440003';

const activeUser: UserRow = {
  id: userId,
  status: 'ACTIVE',
};

const validRole: RoleRow = {
  id: roleId,
  isSystemRole: true,
  isActive: true,
};

const assignment = {
  id: assignmentId,
  userId,
  roleId,
  scope: 'GLOBAL',
  status: 'ACTIVE',
};

function createStore(user: UserRow | null = activeUser, role: RoleRow | null = validRole) {
  const findUser = vi.fn().mockResolvedValue(user);

  const findRole = vi.fn().mockResolvedValue(role);

  const createAssignment = vi.fn().mockResolvedValue(assignment);

  const tx = {
    user: {
      findUnique: findUser,
    },
    role: {
      findUnique: findRole,
    },
    roleAssignment: {
      create: createAssignment,
    },
  } as unknown as Pick<Prisma.TransactionClient, 'user' | 'role' | 'roleAssignment'>;

  return {
    tx,
    findUser,
    findRole,
    createAssignment,
  };
}

describe('HU-011 initial global role assignment', () => {
  it('creates an active global assignment exclusively for SUPER_ADMIN', async () => {
    const store = createStore();

    await expect(assignInitialSuperAdmin(store.tx, userId)).resolves.toEqual(assignment);

    expect(store.findUser).toHaveBeenCalledWith({
      where: {
        id: userId,
      },
      select: {
        id: true,
        status: true,
      },
    });

    expect(store.findRole).toHaveBeenCalledWith({
      where: {
        code: 'SUPER_ADMIN',
      },
      select: {
        id: true,
        isSystemRole: true,
        isActive: true,
      },
    });

    expect(store.createAssignment).toHaveBeenCalledTimes(1);

    expect(store.createAssignment).toHaveBeenCalledWith({
      data: {
        userId,
        roleId,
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
  });

  it('rejects a nonexistent user', async () => {
    const store = createStore(null);

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      InvalidInitialAssignmentError
    );

    expect(store.findRole).not.toHaveBeenCalled();

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it.each(['INVITED', 'INACTIVE', 'BLOCKED'] as const)('rejects user status %s', async (status) => {
    const store = createStore({
      ...activeUser,
      status,
    });

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      InvalidInitialAssignmentError
    );

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('rejects a nonexistent SUPER_ADMIN role', async () => {
    const store = createStore(activeUser, null);

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      InvalidInitialAssignmentError
    );

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('rejects an unprotected role', async () => {
    const store = createStore(activeUser, {
      ...validRole,
      isSystemRole: false,
    });

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      InvalidInitialAssignmentError
    );

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('rejects an inactive role', async () => {
    const store = createStore(activeUser, {
      ...validRole,
      isActive: false,
    });

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      InvalidInitialAssignmentError
    );

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('propagates user lookup failures', async () => {
    const store = createStore();

    store.findUser.mockRejectedValueOnce(new Error('Fixture user lookup failure'));

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      'Fixture user lookup failure'
    );

    expect(store.findRole).not.toHaveBeenCalled();

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('propagates role lookup failures', async () => {
    const store = createStore();

    store.findRole.mockRejectedValueOnce(new Error('Fixture role lookup failure'));

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      'Fixture role lookup failure'
    );

    expect(store.createAssignment).not.toHaveBeenCalled();
  });

  it('propagates assignment persistence failures for rollback', async () => {
    const store = createStore();

    store.createAssignment.mockRejectedValueOnce(new Error('Fixture assignment failure'));

    await expect(assignInitialSuperAdmin(store.tx, userId)).rejects.toThrow(
      'Fixture assignment failure'
    );
  });
});
