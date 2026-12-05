import { test, expect } from './fixtures';

test('CP-E2E-01 navigates between the public home and directory', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBe(true);

  await expect(page).toHaveTitle('EnJuego | Donde comienza la competición');

  const navigation = page.getByRole('navigation', {
    name: 'Navegación principal',
  });

  await navigation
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

  await navigation
    .getByRole('link', {
      name: 'Inicio',
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(/\/$/);
});

test('CP-E2E-02 renders the not found page for unknown routes', async ({ page }) => {
  await page.goto('/ruta-inexistente-hu008');

  await expect(page).toHaveTitle(/404 page not found!/);
});
