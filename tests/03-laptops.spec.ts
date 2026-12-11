import { test, expect } from '@playwright/test';
import { openHome, openLaptops, PRODUCT, setupPage } from './helpers';

test.describe('Category - Laptops', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
  });

  test('TC-LP-01: Laptops category shows 6 products', async ({ page }) => {
    await openLaptops(page);
    await expect(page.locator('#tbodyid .card')).toHaveCount(6);
  });

  test('TC-LP-02: Each laptop card has image, name and price', async ({ page }) => {
    await openLaptops(page);
    const cards = page.locator('#tbodyid .card');
    for (let i = 0; i < (await cards.count()); i++) {
      const card = cards.nth(i);
      await expect(card.locator('.card-img-top')).toBeVisible();
      await expect(card.locator('.card-title a')).not.toHaveText('');
      await expect(card.locator('h5')).toHaveText(/^\$\d+/);
    }
  });

  test('TC-LP-03: "Sony vaio i7" is listed with price $790', async ({ page }) => {
    await openLaptops(page);
    const card = page.locator('#tbodyid .card', { hasText: PRODUCT });
    await expect(card).toHaveCount(1);
    await expect(card.locator('h5')).toHaveText('$790');
  });

  test('TC-LP-04: Clicking a laptop opens its product page', async ({ page }) => {
    await openLaptops(page);
    await page.locator('#tbodyid .card-title a', { hasText: PRODUCT }).click();
    await expect(page).toHaveURL(/prod\.html\?idp_=/);
    await expect(page.locator('h2.name')).toHaveText(PRODUCT);
  });

  test('TC-LP-05: Switching Phones -> Laptops updates the list', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Phones' }).click();
    await expect(page.locator('#tbodyid .card-title a', { hasText: 'Samsung galaxy s6' })).toBeVisible();
    await page.getByRole('link', { name: 'Laptops' }).click();
    await expect(page.locator('#tbodyid .card')).toHaveCount(6);
    await expect(page.locator('#tbodyid .card-title a', { hasText: 'Samsung galaxy s6' })).toHaveCount(0);
  });
});
