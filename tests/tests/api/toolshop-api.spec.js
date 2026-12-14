
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.practicesoftwaretesting.com';

test.describe('Toolshop - API Testing', () => {

  // TS-API-01: Consultar productos
  test('Consultar lista de productos', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/products`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toBeTruthy();
  });

  // TS-API-02: Consultar categorías
  test('Consultar categorías', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/categories`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toBeTruthy();
  });

  // TS-API-03: Consultar marcas
  test('Consultar marcas', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/brands`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toBeTruthy();
  });

  // TS-API-04: Consultar un producto específico

test('Consultar producto por ID', async ({ request }) => {
  const productId = '01M9SERPM1AQY2W4607AFVYA1X';

  const response = await request.get(
    `${BASE_URL}/products/${productId}`
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toBeTruthy();
});


  // TS-API-05: Validar autenticación con credenciales incorrectas
  test('Intentar iniciar sesión con credenciales incorrectas', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/users/login`, {
      data: {
        email: 'usuario_inexistente@example.com',
        password: 'ClaveIncorrecta123'
      }
    });

    expect([401, 422]).toContain(response.status());
  });

});
