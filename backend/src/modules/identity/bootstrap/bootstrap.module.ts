import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { DatabaseModule } from '../../database/database.module.js';
import { PasswordService } from '../password/password.service.js';

import { BootstrapService, type BootstrapResult } from './bootstrap.service.js';

@Module({
  imports: [DatabaseModule],
  providers: [PasswordService, BootstrapService],
})
export class BootstrapModule {}

export async function initializeBootstrap(input: unknown): Promise<BootstrapResult> {
  const app = await NestFactory.createApplicationContext(BootstrapModule, {
    logger: false,
    abortOnError: false,
  });

  try {
    return await app.get(BootstrapService).initialize(input);
  } finally {
    await app.close();
  }
}
