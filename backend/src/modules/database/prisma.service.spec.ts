import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PrismaService } from './prisma.service.js';

describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(() => {
    vi.stubEnv(
      'DATABASE_URL',
      'postgresql://test:test@127.0.0.1:5438/enjuego_test',
    );

    service = new PrismaService();
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    try {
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
    vi.stubEnv('DATABASE_URL', '');

    expect(() => new PrismaService()).toThrow('DATABASE_URL is required');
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
});
