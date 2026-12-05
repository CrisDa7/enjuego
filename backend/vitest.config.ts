import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.spec.ts'],
    environment: 'node',
    coverage: {
      thresholds: {
        statements: 73.11,
        branches: 92.2,
        functions: 82.6,
        lines: 72.52,
        'src/config/env.schema.ts': { branches: 80, lines: 80 },
        'src/config/env.validation.ts': { branches: 80, lines: 80 },
        'src/config/url.validation.ts': { branches: 80, lines: 80 },
        '**/prisma.service.ts': { lines: 100 },
        '**/health.service.ts': { lines: 100 },
      },
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: [
        'src/generated/**',
        '**/*.spec.ts',
        '**/*.e2e-spec.ts',
        '**/*.integration-spec.ts',
        '**/*.d.ts',
      ],
      reporter: ['text', 'html', 'json-summary', 'json', 'lcov'],
      reportsDirectory: 'coverage/unit',
    },
  },
});
