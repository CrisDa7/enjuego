import 'dotenv/config';
import assert from 'node:assert/strict';
import { NestFactory } from '@nestjs/core';
import { DatabaseModule } from '../dist/modules/database/database.module.js';
import { PrismaService } from '../dist/modules/database/prisma.service.js';

const app = await NestFactory.createApplicationContext(DatabaseModule, {
  logger: false,
  abortOnError: false,
});

try {
  const prisma = app.get(PrismaService);

  const result = await prisma.$queryRaw`
    SELECT current_database() AS database,
           current_user AS username,
           1 AS connection_test
  `;

  assert.equal(result.length, 1);
  assert.equal(result[0].connection_test, 1);

  console.log(result);
  console.log('PASS: NestJS + Prisma + PostgreSQL');
} finally {
  await app.close();
}
