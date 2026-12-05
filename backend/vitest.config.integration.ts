import { defineConfig } from 'vitest/config';

const password = process.env.ENJUEGO_TEST_DB_PASSWORD;

if (!password || !/^[a-f0-9]{64}$/.test(password)) {
  throw new Error('Isolated database test credentials are required');
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: false,
    environment: 'node',
    include: ['test/integration/**/*.integration-spec.ts'],
    fileParallelism: false,
    testTimeout: 15000,
    hookTimeout: 30000,
    env: {
      NODE_ENV: 'test',
      APP_ENV: 'test',
      DATABASE_URL: `postgresql://enjuego_test:${password}@postgres-test:5432/enjuego_test`,
      HOST: '127.0.0.1',
      PORT: '3000',
      DATABASE_CONNECTION_TIMEOUT_MS: '5000',
      CORS_ORIGINS: 'http://localhost:3039',
      PUBLIC_APP_URL: 'http://localhost:3039',
      LOG_LEVEL: 'error',
    },
  },
});
