
import { test, expect } from '@playwright/test';
import { ToolshopHomePage } from '../../../pages/ToolshopHomePage.js';

test('Verificar importación de ToolshopHomePage', async ({ page }) => {
  const home = new ToolshopHomePage(page);

  await home.open();

  await expect(
  page.locator('[data-testid="product-name"]').first()
).toBeVisible({ timeout: 15000 });
});
