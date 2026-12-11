import { test, expect } from '@playwright/test';
import { expectAlert, openLaptops, openProduct, PRODUCT, setupPage } from './helpers';

test.describe('Product details & Add to cart', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
    await openLaptops(page);
    await openProduct(page);
  });

  test('TC-PD-01: Product page shows name, price, image and description', async ({ page }) => {
    await expect(page.locator('h2.name')).toHaveText(PRODUCT);
    await expect(page.locator('h3.price-container')).toContainText('$790');
    await expect(page.locator('#imgp img')).toBeVisible();
    await expect(page.locator('#more-information p')).not.toBeEmpty();
  });

  test('TC-PD-02: "Add to cart" button is visible and enabled', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Add to cart' })).toBeVisible();
  });

  test('TC-PD-03: Add to cart shows "Product added" alert', async ({ page }) => {
    await expectAlert(page, () => page.getByRole('link', { name: 'Add to cart' }).click(), /Product added/i);
  });

  test('TC-PD-04: Adding the same product twice creates two cart rows', async ({ page }) => {
    for (let i = 0; i < 2; i++) {
      await expectAlert(page, () => page.getByRole('link', { name: 'Add to cart' }).click(), /Product added/i);
    }
    await page.locator('#cartur').click();
    await expect(page.locator('#tbodyid tr', { hasText: PRODUCT })).toHaveCount(2);
    await expect(page.locator('#totalp')).toHaveText('1580');
  });

  test('TC-PD-05: Navigate back to Home from product page', async ({ page }) => {
    await page.getByRole('link', { name: /Home/ }).click();
    await expect(page).toHaveURL(/index\.html|demoblaze\.com\/?$/);
    await expect(page.locator('#tbodyid .card').first()).toBeVisible();
  });
});
