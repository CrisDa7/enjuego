import { describe, expect, it } from 'vitest';
import { validateEnvironment } from './env.validation.js';

const validInput = {
  DATABASE_URL:
    'postgresql://test:test@127.0.0.1:5438/enjuego_test',
};

describe('Environment validation', () => {
  it('should apply development defaults', () => {
    const env = validateEnvironment(validInput);

    expect(env.NODE_ENV).toBe('development');
    expect(env.APP_ENV).toBe('development');
    expect(env.HOST).toBe('127.0.0.1');
    expect(env.PORT).toBe(3000);
    expect(env.DATABASE_CONNECTION_TIMEOUT_MS).toBe(5000);
    expect(env.LOG_LEVEL).toBe('log');
  });

  it('should transform numeric environment values', () => {
    const env = validateEnvironment({
      ...validInput,
      PORT: '5056',
      DATABASE_CONNECTION_TIMEOUT_MS: '10000',
    });

    expect(env.PORT).toBe(5056);
    expect(env.DATABASE_CONNECTION_TIMEOUT_MS).toBe(10000);
  });

  it.each(['0', '-1', '65536', 'abc', '3.5', ''])(
    'should reject invalid port %s',
    (port) => {
      expect(() =>
        validateEnvironment({
          ...validInput,
          PORT: port,
        }),
      ).toThrow('PORT');
    },
  );

  it('should reject missing database URL', () => {
    expect(() => validateEnvironment({})).toThrow(
      'DATABASE_URL',
    );
  });

  it.each([
    '',
    'invalid-url',
    'mysql://test:test@localhost/database',
    'postgresql://localhost/database',
    'postgresql://test:test@localhost',
    'postgresql://test:REPLACE_WITH_SECURE_PASSWORD@localhost/database',
  ])('should reject invalid database URL', (url) => {
    expect(() =>
      validateEnvironment({
        DATABASE_URL: url,
      }),
    ).toThrow('DATABASE_URL');
  });

  it('should reject unknown runtime environments', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        NODE_ENV: 'unknown',
      }),
    ).toThrow('NODE_ENV');
  });

  it('should reject unknown application environments', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        APP_ENV: 'unknown',
      }),
    ).toThrow('APP_ENV');
  });

  it('should reject invalid host values', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        HOST: 'https://localhost',
      }),
    ).toThrow('HOST');
  });

  it('should allow Docker runtime configuration', () => {
    const env = validateEnvironment({
      ...validInput,
      NODE_ENV: 'production',
      APP_ENV: 'development',
      HOST: '0.0.0.0',
    });

    expect(env.HOST).toBe('0.0.0.0');
    expect(env.APP_ENV).toBe('development');
  });

  it('should normalize and deduplicate CORS origins', () => {
    const env = validateEnvironment({
      ...validInput,
      CORS_ORIGINS:
        'http://localhost:3039, https://example.com, http://localhost:3039',
    });

    expect(env.CORS_ORIGINS).toEqual([
      'http://localhost:3039',
      'https://example.com',
    ]);
  });

  it.each([
    '*',
    '',
    'invalid-origin',
    'https://example.com/path',
    'https://user:password@example.com',
  ])('should reject invalid CORS origins', (origins) => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        CORS_ORIGINS: origins,
      }),
    ).toThrow('CORS_ORIGINS');
  });

  it('should reject invalid database timeout', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        DATABASE_CONNECTION_TIMEOUT_MS: '0',
      }),
    ).toThrow('DATABASE_CONNECTION_TIMEOUT_MS');
  });

  it('should reject unknown log levels', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        LOG_LEVEL: 'unknown',
      }),
    ).toThrow('LOG_LEVEL');
  });

  it('should require production runtime in production', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        APP_ENV: 'production',
        PUBLIC_APP_URL: 'https://example.com',
        CORS_ORIGINS: 'https://example.com',
      }),
    ).toThrow('NODE_ENV');
  });

  it('should reject insecure production URLs', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        NODE_ENV: 'production',
        APP_ENV: 'production',
      }),
    ).toThrow('PUBLIC_APP_URL');
  });

  it('should accept valid production configuration', () => {
    const env = validateEnvironment({
      ...validInput,
      NODE_ENV: 'production',
      APP_ENV: 'production',
      PUBLIC_APP_URL: 'https://example.com',
      CORS_ORIGINS: 'https://example.com',
    });

    expect(env.APP_ENV).toBe('production');
  });

  it('should not expose sensitive values in errors', () => {
    const secret = 'sensitive-test-value';

    expect(() =>
      validateEnvironment({
        DATABASE_URL: `invalid://${secret}`,
      }),
    ).toThrow(
      /^Invalid environment configuration: DATABASE_URL$/,
    );
  });

  it('should exclude unrelated environment variables', () => {
    const env = validateEnvironment({
      ...validInput,
      UNRELATED_SECRET: 'test-secret',
    });

    expect(env).not.toHaveProperty('UNRELATED_SECRET');
  });
});

describe('Deployment environment validation', () => {
  it('should require APP_ENV in production runtime', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        NODE_ENV: 'production',
      }),
    ).toThrow('APP_ENV');
  });

  it.each(['production', 'staging'])(
    'should require explicit public URL in %s',
    (appEnv) => {
      expect(() =>
        validateEnvironment({
          ...validInput,
          NODE_ENV: 'production',
          APP_ENV: appEnv,
          CORS_ORIGINS: 'https://example.com',
        }),
      ).toThrow('PUBLIC_APP_URL');
    },
  );

  it.each(['production', 'staging'])(
    'should require explicit CORS origins in %s',
    (appEnv) => {
      expect(() =>
        validateEnvironment({
          ...validInput,
          NODE_ENV: 'production',
          APP_ENV: appEnv,
          PUBLIC_APP_URL: 'https://example.com',
        }),
      ).toThrow('CORS_ORIGINS');
    },
  );

  it('should reject insecure staging configuration', () => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        NODE_ENV: 'production',
        APP_ENV: 'staging',
        PUBLIC_APP_URL: 'http://example.com',
        CORS_ORIGINS: 'https://example.com',
      }),
    ).toThrow('PUBLIC_APP_URL');
  });

  it('should accept valid staging configuration', () => {
    const env = validateEnvironment({
      ...validInput,
      NODE_ENV: 'production',
      APP_ENV: 'staging',
      PUBLIC_APP_URL: 'https://staging.example.com',
      CORS_ORIGINS: 'https://staging.example.com',
    });

    expect(env.APP_ENV).toBe('staging');
  });

  it('should preserve explicit Docker development mode', () => {
    const env = validateEnvironment({
      ...validInput,
      NODE_ENV: 'production',
      APP_ENV: 'development',
      HOST: '0.0.0.0',
    });

    expect(env.APP_ENV).toBe('development');
    expect(env.NODE_ENV).toBe('production');
  });
});
