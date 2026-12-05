import { it, expect, describe } from 'vitest';

import { env } from '../../src/config/env';
import { validateFrontendEnvironment } from '../../config/env.schema';

describe('Frontend environment', () => {
  it('provides default configuration', () => {
    expect(validateFrontendEnvironment({})).toEqual({
      VITE_APP_NAME: 'EnJuego',
      VITE_APP_ENV: 'development',
      VITE_API_BASE_URL: '/api/v1',
    });
  });

  it('trims the application name', () => {
    const result = validateFrontendEnvironment({
      VITE_APP_NAME: '  EnJuego  ',
    });

    expect(result.VITE_APP_NAME).toBe('EnJuego');
  });

  it('excludes private variables from the public configuration', () => {
    const result = validateFrontendEnvironment({
      DATABASE_URL: 'private-test-value',
      PRIVATE_TOKEN: 'private-test-token',
    });

    expect(result).not.toHaveProperty('DATABASE_URL');
    expect(result).not.toHaveProperty('PRIVATE_TOKEN');
  });

  it('supports the test environment', () => {
    const result = validateFrontendEnvironment({
      VITE_APP_ENV: 'test',
    });

    expect(result.VITE_APP_ENV).toBe('test');
  });

  it('accepts secure production configuration', () => {
    const result = validateFrontendEnvironment({
      VITE_APP_ENV: 'production',
      VITE_PUBLIC_APP_URL: 'https://enjuego.example.com',
      VITE_API_BASE_URL: 'https://api.example.com/api/v1',
    });

    expect(result.VITE_APP_ENV).toBe('production');
  });

  it('accepts a relative API URL in staging', () => {
    const result = validateFrontendEnvironment({
      VITE_APP_ENV: 'staging',
      VITE_PUBLIC_APP_URL: 'https://staging.example.com',
      VITE_API_BASE_URL: '/api/v1',
    });

    expect(result.VITE_API_BASE_URL).toBe('/api/v1');
  });

  it('rejects insecure production configuration', () => {
    expect(() =>
      validateFrontendEnvironment({
        VITE_APP_ENV: 'production',
        VITE_PUBLIC_APP_URL: 'http://enjuego.example.com',
        VITE_API_BASE_URL: 'http://api.example.com/api/v1',
      })
    ).toThrow(/VITE_PUBLIC_APP_URL.*VITE_API_BASE_URL/);
  });

  it('exposes an immutable runtime configuration', () => {
    expect(Object.isFrozen(env)).toBe(true);
    expect(env.VITE_APP_ENV).toBe('test');

    expect(Reflect.set(env, 'VITE_APP_NAME', 'Modified')).toBe(false);

    expect(env.VITE_APP_NAME).toBe('EnJuego');
  });
});
