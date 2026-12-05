import { it, expect, describe } from 'vitest';

import { isProxyTarget } from '../../config/url.validation';
import { validateFrontendEnvironment } from '../../config/env.schema';

describe('Frontend URL validation', () => {
  describe('Development proxy target', () => {
    it.each(['http://127.0.0.1:5056', 'http://localhost:5056', 'https://api.example.com'])(
      'accepts a valid proxy target: %s',
      (value) => {
        expect(isProxyTarget(value)).toBe(true);
      }
    );

    it.each([
      'ftp://api.example.com',
      'http://user:password@localhost:5056',
      'http://localhost:5056?debug=true',
      'http://localhost:5056#fragment',
      'http://localhost:5056/api/v1',
    ])('rejects an unsafe or unsupported proxy target: %s', (value) => {
      expect(isProxyTarget(value)).toBe(false);
    });
  });

  describe('Public API configuration', () => {
    it.each(['/api/v1', 'https://api.example.com/api/v1'])(
      'accepts a valid API base URL: %s',
      (value) => {
        expect(
          validateFrontendEnvironment({
            VITE_API_BASE_URL: value,
          }).VITE_API_BASE_URL
        ).toBe(value);
      }
    );

    it.each([
      '/api/v1?debug=true',
      '/api/v1#fragment',
      '/api/%2e/v1',
      'https://user:password@api.example.com/api/v1',
    ])('rejects an invalid API base URL: %s', (value) => {
      expect(() =>
        validateFrontendEnvironment({
          VITE_API_BASE_URL: value,
        })
      ).toThrow(/VITE_API_BASE_URL/);
    });
  });
});
