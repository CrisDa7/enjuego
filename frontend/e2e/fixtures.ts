import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';

export const test = base.extend<{ isolatedNetwork: void }>({
  isolatedNetwork: [
    async ({ context, baseURL }, use) => {
      if (!baseURL) {
        throw new Error('E2E base URL is required');
      }

      const allowedOrigin = new URL(baseURL).origin;

      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());

        if (
          url.origin !== allowedOrigin ||
          url.pathname === '/api' ||
          url.pathname.startsWith('/api/')
        ) {
          await route.abort();
          return;
        }

        await route.continue();
      });

      await use();
    },
    { auto: true },
  ],
});
