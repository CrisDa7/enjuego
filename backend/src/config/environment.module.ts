import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnvironment } from './env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      skipProcessEnv: true,
      ignoreEnvFile:
        process.env.NODE_ENV === 'test' ||
        process.env.NODE_ENV === 'production',
      validate: validateEnvironment,
    }),
  ],
  exports: [ConfigModule],
})
export class EnvironmentModule {}
