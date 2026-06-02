import { test, expect } from '@playwright/test';

test('Debería iniciar sesión con credenciales válidas', async ({ page }) => {
  // 1. Ir a la página de login de práctica
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // 2. Ingresar el usuario
  await page.locator('#username').fill('student');

  // 3. Ingresar la contraseña
  await page.locator('#password').fill('Password123');

  // 4. Hacer clic en el botón de Submit
  await page.locator('#submit').click();

  // 5. VALIDACIÓN: Verificar que el usuario ingresó con éxito
  await expect(page).toHaveURL(/logged-in-successfully/);

  const mensajeExito = page.locator('.post-title');
  await expect(mensajeExito).toBeVisible();
  await expect(mensajeExito).toHaveText('Logged In Successfully');
});