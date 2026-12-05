import type { INestApplicationContext } from '@nestjs/common';

import { NestFactory } from '@nestjs/core';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { DatabaseModule } from '../../src/modules/database/database.module.js';
import { PrismaService } from '../../src/modules/database/prisma.service.js';

type DatabaseIdentity = {
  database: string;
  username: string;
  connection_test: number;
};

type ProbeRow = {
  id: number;
  label: string;
};

describe('Isolated PostgreSQL integration', () => {
  let app: INestApplicationContext | undefined;
  let prisma: PrismaService;

  async function getIdentity() {
    return prisma.$queryRaw<DatabaseIdentity[]>`
      SELECT current_database() AS database,
             current_user AS username,
             1 AS connection_test
    `;
  }

  beforeAll(async () => {
    if (process.env.NODE_ENV !== 'test' || process.env.APP_ENV !== 'test') {
      throw new Error('Integration tests require a test environment');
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

    app = await NestFactory.createApplicationContext(DatabaseModule, {
      logger: false,
      abortOnError: false,
    });

    prisma = app.get(PrismaService);

    const identity = await getIdentity();

    expect(identity).toEqual([
      {
        database: 'enjuego_test',
        username: 'enjuego_test',
        connection_test: 1,
      },
    ]);

    await prisma.$executeRaw`
      CREATE TABLE hu008_probe (
        id INTEGER PRIMARY KEY,
        label TEXT NOT NULL
      )
    `;
  });

  afterAll(async () => {
    await app?.close();
  });

  it('CP-DB-I01 connects to the isolated test database', async () => {
    expect(await getIdentity()).toEqual([
      {
        database: 'enjuego_test',
        username: 'enjuego_test',
        connection_test: 1,
      },
    ]);
  });

  it('CP-DB-I02 supports parameterized queries', async () => {
    const label = "Copa d'EnJuego";

    const result = await prisma.$queryRaw<{ label: string }[]>`
      SELECT ${label}::text AS label
    `;

    expect(result).toEqual([{ label }]);
  });

  it('CP-DB-I03 commits transactions', async () => {
    await prisma.$transaction(async (tx) => {
      await tx.$executeRaw`
        INSERT INTO hu008_probe (id, label)
        VALUES (1, 'Committed')
      `;
    });

    const rows = await prisma.$queryRaw<ProbeRow[]>`
      SELECT id, label
      FROM hu008_probe
      WHERE id = 1
    `;

    expect(rows).toEqual([{ id: 1, label: 'Committed' }]);
  });

  it('CP-DB-I04 rolls back failed transactions', async () => {
    await expect(
      prisma.$transaction(async (tx) => {
        await tx.$executeRaw`
          INSERT INTO hu008_probe (id, label)
          VALUES (2, 'Rolled back')
        `;

        throw new Error('Intentional rollback');
      })
    ).rejects.toThrow('Intentional rollback');

    const rows = await prisma.$queryRaw<ProbeRow[]>`
      SELECT id, label
      FROM hu008_probe
      WHERE id = 2
    `;

    expect(rows).toEqual([]);
  });

  it('CP-DB-I05 rejects duplicate primary keys', async () => {
    await prisma.$executeRaw`
      INSERT INTO hu008_probe (id, label)
      VALUES (3, 'Original')
    `;

    await expect(
      prisma.$executeRaw`
        INSERT INTO hu008_probe (id, label)
        VALUES (3, 'Duplicate')
      `
    ).rejects.toThrow();

    const rows = await prisma.$queryRaw<ProbeRow[]>`
      SELECT id, label
      FROM hu008_probe
      WHERE id = 3
    `;

    expect(rows).toEqual([{ id: 3, label: 'Original' }]);
  });

  it('CP-DB-I06 remains operational after a query error', async () => {
    await expect(prisma.$queryRaw`SELECT 1 / 0`).rejects.toThrow();

    const rows = await prisma.$queryRaw<{ result: number }[]>`
      SELECT 42 AS result
    `;

    expect(rows).toEqual([{ result: 42 }]);
  });
});
