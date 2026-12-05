import { test, expect } from './fixtures';

test('CP-E2E-06 persists the selected appearance after reload', async ({ page }) => {
  await page.goto('/campeonatos');

  await page
    .getByRole('button', {
      name: 'Activar modo claro',
    })
    .click();

  await expect(page.getByRole('button', { name: 'Activar modo oscuro' })).toBeVisible();

  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('enjuego-appearance')))
    .toBe('light');

  await page.reload();

  await expect(page.getByRole('button', { name: 'Activar modo oscuro' })).toBeVisible();

  await page
    .getByRole('button', {
      name: 'Activar modo oscuro',
    })
    .click();

  await expect(page.getByRole('button', { name: 'Activar modo claro' })).toBeVisible();

  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('enjuego-appearance')))
    .toBe('dark');
});
