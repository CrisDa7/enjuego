import { randomUUID } from 'node:crypto';

import { Client } from 'pg';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';

describe('HU-011 identity migration', () => {
  let client: Client;

  const migrationName = '20261208021830_initial_identity';

  beforeAll(async () => {
    if (process.env.NODE_ENV !== 'test' || process.env.APP_ENV !== 'test') {
      throw new Error('Integration tests require test environment');
    }

    const url = new URL(process.env.DATABASE_URL ?? '');

    if (
      url.protocol !== 'postgresql:' ||
      url.hostname !== 'postgres-test' ||
      url.port !== '5432' ||
      url.username !== 'enjuego_test' ||
      url.pathname !== '/enjuego_test'
    ) {
      throw new Error('Unsafe integration database target');
    }

    client = new Client({
      connectionString: url.toString(),
    });

    await client.connect();

    const identity = await client.query<{
      database: string;
      username: string;
    }>(`
      SELECT current_database() AS database,
             current_user AS username
    `);

    expect(identity.rows).toEqual([
      {
        database: 'enjuego_test',
        username: 'enjuego_test',
      },
    ]);
  });

  beforeEach(async () => {
    await client.query('BEGIN');
  });

  afterEach(async () => {
    await client.query('ROLLBACK');
  });

  afterAll(async () => {
    await client?.end();
  });

  async function insertUser(email = `${randomUUID()}@example.test`): Promise<string> {
    const id = randomUUID();

    await client.query(
      `INSERT INTO users
       (id, email, password_hash, first_name,
        last_name, status, updated_at)
       VALUES ($1, $2, $3, $4, $5, 'ACTIVE', now())`,
      [id, email, 'fixture-not-a-real-credential', 'Test', 'User']
    );

    return id;
  }

  async function insertRole(code = 'MIGRATION_TEST_ROLE'): Promise<string> {
    const id = randomUUID();

    await client.query(
      `INSERT INTO roles
       (id, code, name, is_system_role)
       VALUES ($1, $2, $3, false)`,
      [id, code, 'Test role']
    );

    return id;
  }

  async function insertAssignment(
    userId: string,
    roleId: string,
    organizationId: string | null = null,
    status: 'ACTIVE' | 'REVOKED' = 'ACTIVE',
    revokedAt: Date | null = null
  ) {
    await client.query(
      `INSERT INTO role_assignments
       (id, user_id, role_id, scope,
        organization_id, status, revoked_at)
       VALUES ($1, $2, $3, 'GLOBAL', $4, $5, $6)`,
      [randomUUID(), userId, roleId, organizationId, status, revokedAt]
    );
  }

  it('CP-MIG-01 creates all identity tables', async () => {
    const result = await client.query<{
      table_name: string;
    }>(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN (
        'users',
        'roles',
        'role_assignments',
        'audit_logs',
        'bootstrap_state'
      )
      ORDER BY table_name
    `);

    expect(result.rows.map((row) => row.table_name)).toEqual([
      'audit_logs',
      'bootstrap_state',
      'role_assignments',
      'roles',
      'users',
    ]);
  });

  it('CP-MIG-02 registers a completed migration', async () => {
    const result = await client.query<{
      completed: boolean;
      rolled_back: boolean;
    }>(
      `SELECT
         finished_at IS NOT NULL AS completed,
         rolled_back_at IS NOT NULL AS rolled_back
       FROM _prisma_migrations
       WHERE migration_name = $1`,
      [migrationName]
    );

    expect(result.rows).toEqual([
      {
        completed: true,
        rolled_back: false,
      },
    ]);
  });

  it('CP-MIG-03 preserves a single migration record', async () => {
    const result = await client.query<{ total: number }>(
      `SELECT count(*)::int AS total
       FROM _prisma_migrations
       WHERE migration_name = $1`,
      [migrationName]
    );

    expect(result.rows).toEqual([{ total: 1 }]);
  });

  it('CP-MIG-04 rejects duplicate emails', async () => {
    await insertUser('duplicate@example.test');

    await expect(insertUser('duplicate@example.test')).rejects.toMatchObject({
      code: '23505',
      constraint: 'users_email_key',
    });
  });

  it.each(['UPPERCASE@example.test', ' spaces@example.test '])(
    'CP-MIG-05 rejects non-normalized email %s',
    async (email) => {
      await expect(insertUser(email)).rejects.toMatchObject({
        code: '23514',
        constraint: 'users_email_normalized_check',
      });
    }
  );

  it('CP-MIG-06 rejects duplicate role codes', async () => {
    await insertRole();

    await expect(insertRole()).rejects.toMatchObject({
      code: '23505',
      constraint: 'roles_code_key',
    });
  });

  it('CP-MIG-07 rejects duplicate active global assignments', async () => {
    const userId = await insertUser();
    const roleId = await insertRole();

    await insertAssignment(userId, roleId);

    await expect(insertAssignment(userId, roleId)).rejects.toMatchObject({
      code: '23505',
      constraint: 'role_assignments_active_global_unique',
    });
  });

  it('CP-MIG-08 rejects organizations in global assignments', async () => {
    const userId = await insertUser();
    const roleId = await insertRole();

    await expect(insertAssignment(userId, roleId, randomUUID())).rejects.toMatchObject({
      code: '23514',
      constraint: 'role_assignments_global_scope_check',
    });
  });

  it.each([
    ['ACTIVE', new Date('2026-01-01T00:00:00Z')],
    ['REVOKED', null],
    ['REVOKED', new Date('2000-01-01T00:00:00Z')],
  ] as const)('CP-MIG-09 rejects inconsistent revocation %s %s', async (status, revokedAt) => {
    const userId = await insertUser();
    const roleId = await insertRole();

    await expect(insertAssignment(userId, roleId, null, status, revokedAt)).rejects.toMatchObject({
      code: '23514',
      constraint: 'role_assignments_revocation_check',
    });
  });

  it('CP-MIG-10 rejects invalid bootstrap identifiers', async () => {
    const userId = await insertUser();

    await expect(
      client.query(
        `INSERT INTO bootstrap_state
         (id, super_admin_id)
         VALUES (2, $1)`,
        [userId]
      )
    ).rejects.toMatchObject({
      code: '23514',
      constraint: 'bootstrap_state_singleton_check',
    });
  });

  it('CP-MIG-11 protects foreign key integrity', async () => {
    const roleId = await insertRole();

    await expect(insertAssignment(randomUUID(), roleId)).rejects.toMatchObject({
      code: '23503',
      constraint: 'role_assignments_user_id_fkey',
    });
  });

  it('CP-MIG-12 rejects unsupported organization audit scope', async () => {
    const id = randomUUID();

    await expect(
      client.query(
        `INSERT INTO audit_logs
         (id, organization_id, action,
          resource_type, resource_id)
         VALUES ($1, $2, $3, $4, $5)`,
        [id, randomUUID(), 'TEST_ACTION', 'TEST_RESOURCE', randomUUID()]
      )
    ).rejects.toMatchObject({
      code: '23514',
      constraint: 'audit_logs_initial_scope_check',
    });
  });

  it('CP-MIG-13 prevents a second bootstrap record', async () => {
    const firstUserId = await insertUser();
    const secondUserId = await insertUser();

    await client.query(
      `INSERT INTO bootstrap_state
       (id, super_admin_id)
       VALUES (1, $1)`,
      [firstUserId]
    );

    await expect(
      client.query(
        `INSERT INTO bootstrap_state
         (id, super_admin_id)
         VALUES (1, $1)`,
        [secondUserId]
      )
    ).rejects.toMatchObject({
      code: '23505',
      constraint: 'bootstrap_state_pkey',
    });
  });
});
