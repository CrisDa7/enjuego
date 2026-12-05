import { Module } from '@nestjs/common';
import { EnvironmentModule } from './config/environment.module.js';
import { DatabaseModule } from './modules/database/database.module.js';
import { HealthModule } from './modules/health/health.module.js';

@Module({
  imports: [EnvironmentModule, DatabaseModule, HealthModule],
})
export class AppModule {}
