import { Module } from '@nestjs/common';
import { EnvironmentModule } from '../../config/environment.module.js';
import { PrismaService } from './prisma.service.js';

@Module({
  imports: [EnvironmentModule],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}
