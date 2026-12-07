import { test, expect } from './fixtures';

test('CP-E2E-11 recovers from a failed page module', async ({ page, baseURL }, testInfo) => {
  if (!baseURL) {
    throw new Error('Missing test base URL');
  }

  await page.goto('/');

  await expect(page).toHaveTitle('EnJuego | Donde comienza la competición');

  const link = page
    .getByRole('navigation', {
      name: 'Navegación principal',
    })
    .getByRole('link', {
      name: 'Campeonatos',
      exact: true,
    });

  await expect(link).toBeVisible();

  const origin = new URL(baseURL).origin;

  const blockedRequests: string[] = [];

  const blockScripts = (url: URL) => url.origin === origin && url.pathname.endsWith('.js');

  await page.route(blockScripts, async (route) => {
    blockedRequests.push(route.request().url());
    await route.abort('failed');
  });

  await link.click();

  await expect(
    page.getByRole('heading', {
      name: 'Algo salió mal',
    })
  ).toBeVisible();

  expect(blockedRequests.length).toBeGreaterThan(0);

  await expect(page.getByRole('alert')).toContainText('No pudimos completar tu solicitud.');

  await expect(page.locator('body')).not.toContainText(
    'Failed to fetch dynamically imported module'
  );

  await expect(page.locator('body')).not.toContainText('TypeError');

  await expect(
    page.getByRole('link', {
      name: 'Volver al inicio',
    })
  ).toHaveAttribute('href', '/');

  await testInfo.attach('secure-error-boundary', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });

  await page.unroute(blockScripts);

  await page
    .getByRole('button', {
      name: 'Recargar página',
    })
    .click();

  await expect(page).toHaveURL(/\/campeonatos$/);

  await expect(
    page.getByRole('heading', {
      name: 'Campeonatos',
      level: 1,
    })
  ).toBeVisible();
});
