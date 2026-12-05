import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    env: {
      NODE_ENV: 'test',
      APP_ENV: 'test',
      DATABASE_URL:
        'postgresql://test:test@127.0.0.1:5438/enjuego_test',
      HOST: '127.0.0.1',
      PORT: '3000',
      DATABASE_CONNECTION_TIMEOUT_MS: '5000',
      CORS_ORIGINS: 'http://localhost:3039',
      PUBLIC_APP_URL: 'http://localhost:3039',
      LOG_LEVEL: 'error',
    },
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
