import { isIP } from 'node:net';
import { z } from 'zod';
import { isHttpOrigin, isHttpUrl } from './url.validation.js';

function integerFromEnv(min: number, max: number) {
  return z.preprocess(
    (value) =>
      typeof value === 'string' && /^\d+$/.test(value)
        ? Number(value)
        : value,
    z.number().int().min(min).max(max),
  );
}

function isPostgresUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return (
      ['postgresql:', 'postgres:'].includes(url.protocol) &&
      Boolean(url.hostname) &&
      Boolean(url.username) &&
      Boolean(url.password) &&
      url.pathname.length > 1 &&
      !url.hash &&
      !value.includes('REPLACE_WITH_SECURE_PASSWORD')
    );
  } catch {
    return false;
  }
}

export const environmentSchema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),

    APP_ENV: z
      .enum(['development', 'test', 'staging', 'production'])
      .default('development'),

    HOST: z
      .string()
      .refine(
        (value) => value === 'localhost' || isIP(value) !== 0,
      )
      .default('127.0.0.1'),

    PORT: integerFromEnv(1, 65535).default(3000),

    DATABASE_URL: z
      .string()
      .min(1)
      .refine(isPostgresUrl),

    DATABASE_CONNECTION_TIMEOUT_MS: integerFromEnv(
      1000,
      60000,
    ).default(5000),

    CORS_ORIGINS: z
      .string()
      .default(
        'http://localhost:3039,http://127.0.0.1:3039',
      )
      .transform((value) => {
        const origins = value
          .split(',')
          .map((origin) => origin.trim());

        return [...new Set(origins)];
      })
      .refine(
        (origins) =>
          origins.length > 0 &&
          origins.every(isHttpOrigin),
      ),

    PUBLIC_APP_URL: z
      .string()
      .refine(isHttpUrl)
      .default('http://localhost:3039'),

    LOG_LEVEL: z
      .enum([
        'error',
        'warn',
        'log',
        'debug',
        'verbose',
        'fatal',
      ])
      .default('log'),
  })
  .superRefine((env, context) => {
    if (
      env.APP_ENV === 'production' ||
      env.APP_ENV === 'staging'
    ) {
      if (env.NODE_ENV !== 'production') {
        context.addIssue({
          code: 'custom',
          path: ['NODE_ENV'],
          message: 'Production runtime required',
        });
      }

      if (!env.PUBLIC_APP_URL.startsWith('https://')) {
        context.addIssue({
          code: 'custom',
          path: ['PUBLIC_APP_URL'],
          message: 'HTTPS required',
        });
      }

      if (
        env.CORS_ORIGINS.some(
          (origin) => !origin.startsWith('https://'),
        )
      ) {
        context.addIssue({
          code: 'custom',
          path: ['CORS_ORIGINS'],
          message: 'HTTPS origins required',
        });
      }
    }
  });

export type Environment = z.infer<
  typeof environmentSchema
>;
