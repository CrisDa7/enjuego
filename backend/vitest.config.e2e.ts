import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    env: {
      NODE_ENV: 'test',
      APP_ENV: 'test',
      DATABASE_URL: 'postgresql://test:test@127.0.0.1:1/enjuego_test',
      HOST: '127.0.0.1',
      PORT: '3000',
      DATABASE_CONNECTION_TIMEOUT_MS: '5000',
      CORS_ORIGINS: 'http://localhost:3039',
      PUBLIC_APP_URL: 'http://localhost:3039',
      LOG_LEVEL: 'error',
    },
    root: './',
    include: ['**/*.e2e-spec.ts'],
    coverage: {
      thresholds: {
        statements: 64.51,
        branches: 64.93,
        functions: 73.91,
        lines: 64.83,
        '**/configure-application.ts': { lines: 100 },
        '**/health.controller.ts': { lines: 100 },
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

        // HU-011: private administrative bootstrap.
        // Covered by unit, PostgreSQL and terminal tests.
        // Reinclude shared services when used by HTTP.
        'src/modules/identity/bootstrap/bootstrap-command.ts',
        'src/modules/identity/bootstrap/bootstrap-input.ts',
        'src/modules/identity/bootstrap/bootstrap-terminal.ts',
        'src/modules/identity/bootstrap/bootstrap.cli.ts',
        'src/modules/identity/bootstrap/bootstrap.module.ts',
        'src/modules/identity/bootstrap/bootstrap.service.ts',
        'src/modules/identity/password/password-policy.ts',
        'src/modules/identity/password/password.service.ts',
        'src/modules/identity/roles/initial-role-assignment.ts',
        'src/modules/identity/roles/initial-roles.ts',
      ],
      reporter: ['text', 'html', 'json-summary', 'json', 'lcov'],
      reportsDirectory: 'coverage/http',
    },
  },
});
