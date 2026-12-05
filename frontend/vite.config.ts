import path from 'path';
import checker from 'vite-plugin-checker';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { z } from 'zod';

import { validateFrontendEnvironment } from './config/env.schema';
import { isProxyTarget } from './config/url.validation';

// ----------------------------------------------------------------------

const devServerSchema = z.object({
  DEV_SERVER_HOST: z.enum(['127.0.0.1', 'localhost', '0.0.0.0']).default('127.0.0.1'),

  DEV_SERVER_PORT: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(1).max(65535))
    .default(3039),

  DEV_API_PROXY_TARGET: z
    .string()
    .refine(isProxyTarget, 'Invalid API proxy target')
    .default('http://127.0.0.1:5056'),
});

export default defineConfig(({ mode }) => {
  const rawEnv = loadEnv(mode, process.cwd(), ['VITE_', 'DEV_']);

  const publicEnv = validateFrontendEnvironment(rawEnv);

  const devResult = devServerSchema.safeParse(rawEnv);

  if (!devResult.success) {
    const fields = devResult.error.issues.map((issue) => issue.path.join('.')).join(', ');

    throw new Error(`Invalid Vite configuration: ${fields}`);
  }

  const devEnv = devResult.data;

  const proxy = {
    '/api': {
      target: devEnv.DEV_API_PROXY_TARGET,
      changeOrigin: true,
    },
  };

  return {
    define: {
      __ENJUEGO_ENV__: JSON.stringify(publicEnv),
    },
    plugins: [
      react(),
      checker({
        enableBuild: false,
        typescript: true,
        eslint: {
          useFlatConfig: true,
          lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
          dev: { logLevel: ['error'] },
        },
        overlay: {
          position: 'tl',
          initialIsOpen: false,
        },
      }),
    ],
    resolve: {
      alias: [
        {
          find: /^src(.+)/,
          replacement: path.resolve(process.cwd(), 'src/$1'),
        },
      ],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('/node_modules/')) {
              return undefined;
            }

            if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
              return 'vendor-react';
            }

            if (id.includes('/node_modules/@mui/') || id.includes('/node_modules/@emotion/')) {
              return 'vendor-mui';
            }

            return undefined;
          },
        },
      },
    },
    server: {
      port: devEnv.DEV_SERVER_PORT,
      host: devEnv.DEV_SERVER_HOST,
      strictPort: true,
      proxy,
    },
    preview: {
      port: devEnv.DEV_SERVER_PORT,
      host: devEnv.DEV_SERVER_HOST,
      strictPort: true,
      proxy,
    },
  };
});
