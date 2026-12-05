import { describe, expect, it } from 'vitest';
import { validateEnvironment } from './env.validation.js';

const validInput = {
  DATABASE_URL:
    'postgresql://test:test@127.0.0.1:5438/enjuego_test',
};

describe('Strict public application URL validation', () => {
  it.each([
    'http://localhost:3039',
    'http://127.0.0.1:3045',
    'https://enjuego.example.com',
    'https://example.com/enjuego/',
    'http://[::1]:3039',
  ])('should accept public URL %s', (url) => {
    const env = validateEnvironment({
      ...validInput,
      PUBLIC_APP_URL: url,
    });

    expect(env.PUBLIC_APP_URL).toBe(url);
  });

  it.each([
    'https:example.com',
    'https:///example.com',
    'https://example.com?',
    'https://example.com#',
    'https://example.com/a/../b',
    'https://example.com/%2e',
    'https://example.com/%2f',
    'https://example.com/%252e',
    'https://example.com//path',
    'https://user:password@example.com',
    ' https://example.com',
    'https://example.com ',
    'https://example.com\\path',
    'javascript:alert(1)',
    'ftp://example.com',
    'https://example.com:65536',
  ])('should reject invalid public URL %s', (url) => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        PUBLIC_APP_URL: url,
      }),
    ).toThrow(
      /^Invalid environment configuration: PUBLIC_APP_URL$/,
    );
  });
});

describe('Strict CORS origin validation', () => {
  it.each([
    'http://localhost:3039',
    'http://127.0.0.1:3045',
    'https://enjuego.example.com',
    'http://[::1]:3039',
  ])('should accept CORS origin %s', (origin) => {
    const env = validateEnvironment({
      ...validInput,
      CORS_ORIGINS: origin,
    });

    expect(env.CORS_ORIGINS).toEqual([origin]);
  });

  it.each([
    '*',
    'null',
    'https:example.com',
    'https:///example.com',
    'https://example.com/',
    'https://example.com/path',
    'https://example.com?',
    'https://example.com#',
    'https://example.com/../',
    'https://example.com/%2e',
    'https://user:password@example.com',
    'https://example.com:65536',
    'https://example.com,',
    'https://example.com,*',
    'https://example.com,,https://other.example.com',
  ])('should reject invalid CORS origin %s', (origin) => {
    expect(() =>
      validateEnvironment({
        ...validInput,
        CORS_ORIGINS: origin,
      }),
    ).toThrow(
      /^Invalid environment configuration: CORS_ORIGINS$/,
    );
  });

  it('should preserve CORS normalization and deduplication', () => {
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
});

describe('URL configuration confidentiality', () => {
  it('should not expose invalid URL credentials', () => {
    const sentinel = 'PRIVATE_URL_TEST_SENTINEL';

    expect(() =>
      validateEnvironment({
        ...validInput,
        PUBLIC_APP_URL:
          `https://user:${sentinel}@example.com`,
      }),
    ).toThrow(
      /^Invalid environment configuration: PUBLIC_APP_URL$/,
    );
  });
});


describe('Control character URL validation', () => {
  it.each([
    0,
    1,
    9,
    10,
    13,
    27,
    31,
    127,
  ])('should reject control character code %i', (code) => {
    const character = String.fromCharCode(code);

    expect(() =>
      validateEnvironment({
        ...validInput,
        PUBLIC_APP_URL:
          `https://example.com/${character}path`,
      }),
    ).toThrow(
      /^Invalid environment configuration: PUBLIC_APP_URL$/,
    );
  });
});
