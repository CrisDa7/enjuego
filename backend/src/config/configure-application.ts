import type { INestApplication, LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { API_PREFIX } from '../common/constants/api.constants.js';
import { GlobalExceptionFilter } from '../common/errors/global-exception.filter.js';
import { requestIdMiddleware, REQUEST_ID_HEADER } from '../common/errors/request-id.middleware.js';
import type { Environment } from './env.schema.js';

export function configureApplication(app: INestApplication): void {
  const config = app.get<ConfigService<Environment, true>>(ConfigService);

  const levels: LogLevel[] = ['fatal', 'error', 'warn', 'log', 'debug', 'verbose'];

  const logLevel = config.getOrThrow('LOG_LEVEL', {
    infer: true,
  });

  app.useLogger(levels.slice(0, levels.indexOf(logLevel) + 1));

  app.use(requestIdMiddleware);

  app.setGlobalPrefix(API_PREFIX);

  app.useGlobalFilters(new GlobalExceptionFilter());

  app.enableCors({
    origin: config.getOrThrow('CORS_ORIGINS', {
      infer: true,
    }),
    credentials: false,
    exposedHeaders: [REQUEST_ID_HEADER],
  });
}
