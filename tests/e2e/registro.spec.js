const { test, expect } = require('@playwright/test');

// El mismo test que en la diapositiva «Un test con Playwright».
test('me registro como usuario', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Nuevo usuario' }).click();

  await page.getByLabel('Nombre').fill('Alice');
  await page.getByLabel('Email').fill('alice@example.com');
  await page.getByRole('button', { name: 'Crear usuario' }).click();

  await expect(page.getByText('Usuario creado')).toBeVisible();
});

// Extra: el caso de error, visto desde el navegador.
test('con un email no válido se muestra el error', async ({ page }) => {
  await page.goto('/usuarios/nuevo');

  await page.getByLabel('Nombre').fill('Bob');
  await page.getByLabel('Email').fill('bob-sin-arroba');
  await page.getByRole('button', { name: 'Crear usuario' }).click();

  await expect(page.getByRole('alert')).toHaveText('Invalid email');
  await expect(page.getByLabel('Nombre')).toHaveValue('Bob');
});
