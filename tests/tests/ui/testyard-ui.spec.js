
import { test, expect } from '@playwright/test';

test.describe('TestYard - UI Testing', () => {

  // TY-UI-01: Abrir página principal
  test('La página principal carga correctamente', async ({ page }) => {

    await page.goto('https://testyard.onrender.com/');

    await expect(page).toHaveTitle(/TestYard/i);

  });

});


test('Completar formulario correctamente', async ({ page }) => {

  await page.goto('https://testyard.onrender.com/');

  // Navegar a la sección del formulario
 await page.getByTestId('nav-inputs').click();

  // Esperar a que aparezca el formulario
  await expect(page.locator('#firstName')).toBeVisible();

  // Completar los campos
  await page.locator('#firstName').fill('Maria');
  await page.locator('#lastName').fill('QA Tester');
  await page.locator('#email').fill('maria.qa@example.com');
  await page.locator('#phone').fill('8888777766');
  await page.locator('#age').fill('27');

});


  // TY-UI-03: Validar formulario vacío
  test('Validar mensajes de formulario vacío', async ({ page }) => {

    await page.goto('https://testyard.onrender.com/');

    await page.getByTestId('nav-inputs').click();

    await expect(page.locator('#firstName')).toBeVisible();

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#err-firstName')).toBeVisible();
    await expect(page.locator('#err-email')).toBeVisible();
    await expect(page.locator('#err-phone')).toBeVisible();
    await expect(page.locator('#err-password')).toBeVisible();
    await expect(page.locator('#err-age')).toBeVisible();

  });


  // TY-UI-04: Seleccionar una opción del dropdown
  test('Seleccionar un país en el formulario', async ({ page }) => {

    await page.goto('https://testyard.onrender.com/');

    await page.getByTestId('nav-inputs').click();

    const countryDropdown = page.locator('#country');

    await expect(countryDropdown).toBeVisible();

    await countryDropdown.selectOption('Brazil');

    await expect(countryDropdown).toHaveValue('Brazil');

  });


  // TY-UI-05: Validar contenido dinámico
  test('Validar que un elemento oculto aparezca después de cargar', async ({ page }) => {

    await page.goto('https://testyard.onrender.com/');

    await page.getByTestId('path-step-dynamic-loading').click();    

    const hiddenButton = page.getByTestId('start-hidden');
    const hiddenMessage = page.getByTestId('finish-hidden');

    await expect(hiddenMessage).toBeHidden();

    await hiddenButton.click();

    await expect(hiddenMessage).toBeVisible();

    await expect(hiddenMessage).toHaveText('Hello World!');

  });
