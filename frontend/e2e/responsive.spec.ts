import { test, expect } from './fixtures';

test('CP-E2E-09 navigates using the mobile menu', async ({ page }) => {
  await page.goto('/');

  const menu = page.getByRole('button', {
    name: 'Abrir menú',
  });

  await expect(menu).toBeVisible();

  await menu.click();

  await expect(page.getByRole('button', { name: 'Cerrar menú' })).toBeVisible();

  await page
    .getByRole('link', {
      name: 'Campeonatos',
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(/\/campeonatos$/);

  await expect(
    page.getByRole('heading', {
      name: 'Campeonatos',
      level: 1,
    })
  ).toBeVisible();

  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('CP-E2E-10 renders the mobile directory without horizontal overflow', async ({ page }) => {
  await page.goto('/campeonatos');

  await expect(
    page.getByRole('heading', {
      name: 'Campeonatos',
      level: 1,
    })
  ).toBeVisible();

  await expect(page.getByRole('textbox', { name: 'Buscar campeonato' })).toBeVisible();

  await expect(
    page.getByRole('heading', {
      name: 'Campeonatos próximamente',
    })
  ).toBeVisible();

  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1))
    .toBe(true);
});
