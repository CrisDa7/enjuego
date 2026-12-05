import { test, expect } from './fixtures';

test('CP-E2E-07 displays the administrative table unavailable state', async ({ page }) => {
  await page.goto('/admin/campeonatos');

  await expect(
    page.getByRole('heading', {
      name: 'Campeonatos',
      exact: true,
    })
  ).toBeVisible();

  for (const name of ['Nombre', 'Deporte', 'Formato', 'Estado']) {
    await expect(page.getByRole('columnheader', { name, exact: true })).toBeVisible();
  }

  await expect(page.getByText('Información no disponible', { exact: true })).toBeVisible();

  await expect(page.getByText('Pendiente de conexión con el backend.')).toBeVisible();

  await expect(page.getByRole('textbox', { name: 'Buscar campeonato...' })).toBeDisabled();

  await expect(page.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
});

test('CP-E2E-08 keeps authentication disabled until its implementation', async ({ page }) => {
  await page.goto('/sign-in');

  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();

  await expect(page.getByLabel('Correo electrónico', { exact: true })).toBeDisabled();

  await expect(page.getByLabel('Contraseña', { exact: true })).toBeDisabled();

  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeDisabled();

  await expect(
    page.getByText('El servicio de autenticación estará disponible próximamente.')
  ).toBeVisible();
});
