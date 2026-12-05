import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApplication } from './config/configure-application.js';
import type { Environment } from './config/env.schema.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  const config =
    app.get<ConfigService<Environment, true>>(ConfigService);

  configureApplication(app);

  app.enableShutdownHooks();

  await app.listen(
    config.getOrThrow('PORT', { infer: true }),
    config.getOrThrow('HOST', { infer: true }),
  );
}

await bootstrap();
