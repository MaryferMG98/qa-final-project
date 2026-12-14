
import { test, expect } from '@playwright/test';

// Configuración de TestYard
const BASE_URL = 'https://testyard.onrender.com';
const SANDBOX_ID = process.env.TESTYARD_SANDBOX_ID;

// Variable para almacenar el ID del usuario creado
let userId;

// Ejecutar los escenarios en orden
test.describe.serial('TestYard - API Testing', () => {

    test.beforeAll(() => {
        expect(
            SANDBOX_ID,
            'Debe configurar TESTYARD_SANDBOX_ID'
        ).toBeTruthy();
    });

    // TY-API-01: Consultar usuarios
    test('TY-API-01 Consultar usuarios', async ({ request }) => {

        const response = await request.get(
            `${BASE_URL}/api/users`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toBeTruthy();
        expect(body).toHaveProperty('data');

        console.log('Usuarios consultados correctamente');
    });

    // TY-API-02: Crear usuario
    test('TY-API-02 Crear usuario', async ({ request }) => {

        const response = await request.post(
            `${BASE_URL}/api/users`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                },
                data: {
                    name: `QA Student ${Date.now()}`,
                    job: 'Automation Tester'
                }
            }
        );

        expect(response.status()).toBe(201);

        const body = await response.json();

        expect(body.success).toBe(true);
        expect(body.data).toHaveProperty('id');

        // Guardar el ID generado
        userId = body.data.id;

        console.log('Usuario creado. ID:', userId);
    });

    // TY-API-03: Consultar usuario específico
    test('TY-API-03 Consultar usuario creado', async ({ request }) => {

        expect(userId).toBeTruthy();

        const response = await request.get(
            `${BASE_URL}/api/users/${userId}`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.data.id).toBe(userId);

        console.log('Usuario consultado:', userId);
    });

    // TY-API-04: Actualizar usuario
    test('TY-API-04 Actualizar usuario', async ({ request }) => {

        expect(userId).toBeTruthy();

        const response = await request.patch(
            `${BASE_URL}/api/users/${userId}`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                },
                data: {
                    job: 'Senior QA Automation Tester'
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.data.job).toBe(
            'Senior QA Automation Tester'
        );

        console.log('Usuario actualizado:', userId);
    });

    // TY-API-05: Validar usuario inexistente
    test('TY-API-05 Consultar usuario inexistente', async ({ request }) => {

        const response = await request.get(
            `${BASE_URL}/api/users/999999999`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(404);

        console.log('Se validó correctamente el error 404');
    });

});
