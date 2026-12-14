import { test, expect } from '@playwright/test';
import { ToolshopHomePage } from '../../../pages/ToolshopHomePage.js';

test('Verificar que el catálogo de productos carga correctamente', async ({ page }) => {
  const home = new ToolshopHomePage(page);

  await home.open();

  await expect(
    page.locator('[data-test="product-name"]').first()
  ).toBeVisible({ timeout: 15000 });
});


test('Buscar un producto en el catálogo', async ({ page }) => {

  await page.goto('https://practicesoftwaretesting.com/');

  const searchInput = page.locator('[data-test="search-query"]');
  const searchButton = page.locator('[data-test="search-submit"]');

  await searchInput.fill('pliers');
  await searchButton.click();

  await expect(
    page.locator('[data-test="product-name"]').first()
  ).toBeVisible({ timeout: 15000 });

});


test('Filtrar productos por categoría', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  const categoriaPliers = page.getByLabel('Pliers');

  await expect(categoriaPliers).toBeVisible();
  await categoriaPliers.check();

  await expect(categoriaPliers).toBeChecked();

  await expect(
    page.locator('[data-test="product-name"]').first()
  ).toBeVisible({ timeout: 15000 });
});


test('Iniciar sesión correctamente', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/auth/login');

  await page.locator('[data-test="email"]')
    .fill('customer@practicesoftwaretesting.com');

  await page.locator('[data-test="password"]')
    .fill('welcome01');

  await page.locator('[data-test="login-submit"]').click();

  await expect(
    page.getByRole('heading', { name: /my account|mi cuenta/i })
  ).toBeVisible({ timeout: 15000 });
});



test('Login con credenciales incorrectas', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/auth/login');

  await page.locator('[data-test="email"]')
    .fill('customer@practicesoftwaretesting.com');

  await page.locator('[data-test="password"]')
    .fill('ClaveIncorrecta123');

  await page.locator('[data-test="login-submit"]').click();

  // Validar el mensaje de error
  const mensajeError = page.locator('[data-test="login-error"]');

  await expect(mensajeError).toBeVisible({ timeout: 15000 });

  await expect(mensajeError)
    .toContainText('Invalid email or password');

  // Validar que permanezca en login
  await expect(page).toHaveURL(/\/auth\/login/);
});
