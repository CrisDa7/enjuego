import { test, expect } from './fixtures';

test('CP-E2E-03 restores championship filters from the URL', async ({ page }) => {
  await page.goto(
    '/campeonatos?buscar=Copa&deporte=futbol&estado=en-curso&ubicacion=Loja&temporada=2026'
  );

  await expect(page.getByRole('textbox', { name: 'Buscar campeonato' })).toHaveValue('Copa');

  await expect(page.getByRole('combobox', { name: 'Deporte' })).toHaveText('Fútbol');

  await expect(page.getByRole('combobox', { name: 'Estado' })).toHaveText('En curso');

  await expect(page.getByRole('textbox', { name: 'Ubicación' })).toHaveValue('Loja');

  await expect(page.getByRole('textbox', { name: 'Temporada' })).toHaveValue('2026');
});

test('CP-E2E-04 updates and clears championship filters', async ({ page }) => {
  await page.goto('/campeonatos?pagina=3&ref=test');

  await page
    .getByRole('textbox', {
      name: 'Buscar campeonato',
    })
    .fill('Copa');

  await page
    .getByRole('combobox', {
      name: 'Deporte',
    })
    .click();

  await page
    .getByRole('option', {
      name: 'Fútbol',
      exact: true,
    })
    .click();

  await expect
    .poll(() => {
      const params = new URL(page.url()).searchParams;

      return Object.fromEntries(params);
    })
    .toEqual({
      ref: 'test',
      buscar: 'Copa',
      deporte: 'futbol',
    });

  await page
    .getByRole('button', {
      name: 'Limpiar filtros',
    })
    .click();

  await expect
    .poll(() => Object.fromEntries(new URL(page.url()).searchParams))
    .toEqual({ ref: 'test' });

  await expect(page.getByRole('button', { name: 'Limpiar filtros' })).toBeDisabled();
});

test('CP-E2E-05 ignores an unsupported championship status', async ({ page }) => {
  await page.goto('/campeonatos?estado=invalid-status');

  await expect(page.getByRole('button', { name: 'Limpiar filtros' })).toBeDisabled();

  await page
    .getByRole('combobox', {
      name: 'Estado',
    })
    .click();

  await expect(
    page.getByRole('option', {
      name: 'Todos los estados',
    })
  ).toHaveAttribute('aria-selected', 'true');

  await page
    .getByRole('option', {
      name: 'En curso',
    })
    .click();

  await expect(page).toHaveURL(/estado=en-curso/);
});
