import type { INestApplicationContext } from '@nestjs/common';

import { NestFactory } from '@nestjs/core';
import { vi } from 'vitest';

import { BootstrapService } from './bootstrap.service.js';

import { BootstrapModule, initializeBootstrap } from './bootstrap.module.js';

function createFixture() {
  const result = {
    userId: '550e8400-e29b-41d4-a716-446655440001',
    assignmentId: '550e8400-e29b-41d4-a716-446655440002',
    requestId: '550e8400-e29b-41d4-a716-446655440003',
    role: 'SUPER_ADMIN',
    scope: 'GLOBAL',
  };

  const initialize = vi.fn().mockResolvedValue(result);

  const get = vi.fn().mockReturnValue({
    initialize,
  });

  const close = vi.fn().mockResolvedValue(undefined);

  const app = {
    get,
    close,
  } as unknown as INestApplicationContext;

  const factory = vi.spyOn(NestFactory, 'createApplicationContext').mockResolvedValue(app);

  return {
    result,
    initialize,
    get,
    close,
    factory,
  };
}

describe('HU-011 private bootstrap application context', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens and closes a private application context', async () => {
    const fixture = createFixture();

    const input = { fixture: true };

    await expect(initializeBootstrap(input)).resolves.toEqual(fixture.result);

    expect(fixture.factory).toHaveBeenCalledWith(BootstrapModule, {
      logger: false,
      abortOnError: false,
    });

    expect(fixture.get).toHaveBeenCalledWith(BootstrapService);

    expect(fixture.initialize).toHaveBeenCalledWith(input);

    expect(fixture.close).toHaveBeenCalledTimes(1);
  });

  it('closes the application after initialization failure', async () => {
    const fixture = createFixture();

    fixture.initialize.mockRejectedValueOnce(new Error('Fixture initialization failure'));

    await expect(initializeBootstrap({})).rejects.toThrow('Fixture initialization failure');

    expect(fixture.close).toHaveBeenCalledTimes(1);
  });

  it('propagates context startup failures without initialization', async () => {
    const fixture = createFixture();

    fixture.factory.mockRejectedValueOnce(new Error('Fixture startup failure'));

    await expect(initializeBootstrap({})).rejects.toThrow('Fixture startup failure');

    expect(fixture.initialize).not.toHaveBeenCalled();
  });

  it('propagates context shutdown failure', async () => {
    const fixture = createFixture();

    fixture.close.mockRejectedValueOnce(new Error('Fixture shutdown failure'));

    await expect(initializeBootstrap({})).rejects.toThrow('Fixture shutdown failure');

    expect(fixture.close).toHaveBeenCalledTimes(1);
  });
});
