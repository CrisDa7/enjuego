import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConfigService } from '@nestjs/config';
import type { Environment } from '../../config/env.schema.js';
import { validateEnvironment } from '../../config/env.validation.js';
import { PrismaService } from './prisma.service.js';

describe('PrismaService', () => {
  let service: PrismaService;

  let config: ConfigService<Environment, true>;

  beforeEach(() => {
    vi.stubEnv('DATABASE_URL', undefined);
    vi.stubEnv('DATABASE_CONNECTION_TIMEOUT_MS', undefined);

    config = new ConfigService<Environment, true>(
      validateEnvironment({
        NODE_ENV: 'test',
        APP_ENV: 'test',
        DATABASE_URL:
          'postgresql://test:test@127.0.0.1:5438/enjuego_test',
      }),
    );

    service = new PrismaService(config);
  });

  afterEach(async () => {
    try {
      vi.restoreAllMocks();
      await service.$disconnect();
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('should create the database service', () => {
    expect(typeof service.$connect).toBe('function');
    expect(typeof service.$disconnect).toBe('function');
    expect(typeof service.$queryRaw).toBe('function');
    expect(typeof service.onModuleInit).toBe('function');
    expect(typeof service.onModuleDestroy).toBe('function');
  });

  it('should reject missing database configuration', () => {
    vi.spyOn(config, 'getOrThrow').mockImplementation(() => {
      throw new Error('DATABASE_URL is required');
    });

    expect(() => new PrismaService(config)).toThrow(
      'DATABASE_URL is required',
    );
  });

  it('should connect during module initialization', async () => {
    const connect = vi.spyOn(service, '$connect').mockResolvedValue(undefined);

    await service.onModuleInit();

    expect(connect).toHaveBeenCalledTimes(1);
  });

  it('should disconnect during module destruction', async () => {
    const disconnect = vi
      .spyOn(service, '$disconnect')
      .mockResolvedValue(undefined);

    await service.onModuleDestroy();

    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('should propagate database connection failures', async () => {
    vi.spyOn(service, '$connect').mockRejectedValue(
      new Error('Database unavailable'),
    );

    await expect(service.onModuleInit()).rejects.toThrow(
      'Database unavailable',
    );
  });

  it('should isolate external database environment variables', () => {
    expect(process.env.DATABASE_URL).toBeUndefined();

    expect(
      process.env.DATABASE_CONNECTION_TIMEOUT_MS,
    ).toBeUndefined();

    expect(
      config.getOrThrow('DATABASE_URL', { infer: true }),
    ).toBe(
      'postgresql://test:test@127.0.0.1:5438/enjuego_test',
    );

    expect(
      config.getOrThrow(
        'DATABASE_CONNECTION_TIMEOUT_MS',
        { infer: true },
      ),
    ).toBe(5000);
  });

  it('should consume explicit validated database configuration', async () => {
    const databaseUrl =
      'postgresql://test:test@127.0.0.1:5438/enjuego_test';

    const customConfig = new ConfigService<Environment, true>(
      validateEnvironment({
        NODE_ENV: 'test',
        APP_ENV: 'test',
        DATABASE_URL: databaseUrl,
        DATABASE_CONNECTION_TIMEOUT_MS: '12000',
      }),
    );

    const getOrThrow = vi.spyOn(
      customConfig,
      'getOrThrow',
    );

    const customService = new PrismaService(customConfig);

    try {
      expect(getOrThrow).toHaveBeenCalledWith(
        'DATABASE_URL',
        { infer: true },
      );

      expect(getOrThrow).toHaveBeenCalledWith(
        'DATABASE_CONNECTION_TIMEOUT_MS',
        { infer: true },
      );

      expect(
        customConfig.getOrThrow(
          'DATABASE_CONNECTION_TIMEOUT_MS',
          { infer: true },
        ),
      ).toBe(12000);
    } finally {
      await customService.$disconnect();
    }
  });

  it('should reject missing timeout configuration', () => {
    vi.spyOn(config, 'getOrThrow')
      .mockReturnValueOnce(
        'postgresql://test:test@127.0.0.1:5438/enjuego_test',
      )
      .mockImplementationOnce(() => {
        throw new Error(
          'DATABASE_CONNECTION_TIMEOUT_MS is required',
        );
      });

    expect(() => new PrismaService(config)).toThrow(
      'DATABASE_CONNECTION_TIMEOUT_MS is required',
    );
  });

});
