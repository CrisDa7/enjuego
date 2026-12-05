import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

import { validateFrontendEnvironment } from './config/env.schema';

const environment = validateFrontendEnvironment({
  VITE_APP_NAME: 'EnJuego',
  VITE_APP_ENV: 'test',
  VITE_API_BASE_URL: '/api/v1',
});

export default defineConfig({
  define: {
    __ENJUEGO_ENV__: JSON.stringify(environment),
  },
  resolve: {
    alias: {
      src: fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: false,
    environment: 'node',
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    clearMocks: true,
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
    coverage: {
      thresholds: {
        statements: 35.28,
        branches: 44.5,
        functions: 27.8,
        lines: 36.6,
        'config/env.schema.ts': { branches: 80, lines: 80 },
        'config/url.validation.ts': { branches: 80, lines: 80 },
        '**/data-table.tsx': { branches: 80, lines: 80 },
        '**/data-table-head.tsx': { branches: 80, lines: 80 },
        '**/data-table-toolbar.tsx': { branches: 80, lines: 80 },
        '**/championship-directory.tsx': { branches: 80, lines: 80 },
        '**/championship-filters.tsx': { branches: 80, lines: 80 },
        '**/theme-mode-button.tsx': { branches: 80, lines: 80 },
        '**/format-number.ts': { branches: 80, lines: 80 },
        '**/format-time.ts': { branches: 80, lines: 80 },
        '**/public-empty-state.tsx': { lines: 100 },
      },
      provider: 'v8',
      include: ['src/**/*.{js,jsx,ts,tsx}', 'config/**/*.{js,ts}'],
      exclude: ['**/*.d.ts', 'config/env.contract.ts'],
      reporter: ['text', 'html', 'json-summary', 'json', 'lcov'],
      reportsDirectory: 'coverage',
    },
  },
});
