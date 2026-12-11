import { test, expect } from '@playwright/test';
import { addToCart, goToCart, openHome, PRODUCT, setupPage } from './helpers';

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
  });

  test('TC-CT-01: Added product appears in cart with title and price', async ({ page }) => {
    await addToCart(page);
    await goToCart(page);
    const row = page.locator('#tbodyid tr', { hasText: PRODUCT });
    await expect(row).toHaveCount(1);
    await expect(row.locator('td').nth(1)).toHaveText(PRODUCT);
    await expect(row.locator('td').nth(2)).toHaveText('790');
    await expect(row.getByRole('link', { name: 'Delete' })).toBeVisible();
  });

  test('TC-CT-02: Total equals the product price (single item)', async ({ page }) => {
    await addToCart(page);
    await goToCart(page);
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);
    await expect(page.locator('#totalp')).toHaveText('790');
  });

  test('TC-CT-03: Total is the sum of two different products', async ({ page }) => {
    await addToCart(page, 'Sony vaio i7');
    await addToCart(page, 'Sony vaio i5');
    await goToCart(page);
    await expect(page.locator('#tbodyid tr')).toHaveCount(2);
    await expect(page.locator('#totalp')).toHaveText('1580');
  });

  test('TC-CT-04: Delete an item removes it from the cart', async ({ page }) => {
    await addToCart(page);
    await goToCart(page);
    const row = page.locator('#tbodyid tr', { hasText: PRODUCT });
    await expect(row).toBeVisible();
    await row.getByRole('link', { name: 'Delete' }).click();
    await expect(page.locator('#tbodyid tr', { hasText: PRODUCT })).toHaveCount(0);
  });

  test('TC-CT-05: Delete one of two items updates the total', async ({ page }) => {
    await addToCart(page, 'Sony vaio i7');
    await addToCart(page, 'Sony vaio i5');
    await goToCart(page);
    await expect(page.locator('#totalp')).toHaveText('1580');
    await page.locator('#tbodyid tr', { hasText: 'Sony vaio i5' }).getByRole('link', { name: 'Delete' }).click();
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);
    await expect(page.locator('#totalp')).toHaveText('790');
  });

  test('TC-CT-06: Empty cart has no rows and "Place Order" is visible', async ({ page }) => {
    await openHome(page); // الموقع بيجهّز الـ cookie من الصفحة الرئيسية
    await goToCart(page);
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
    await expect(page.locator('#tbodyid tr')).toHaveCount(0);
  });
});
