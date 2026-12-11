import { test, expect } from '@playwright/test';
import { addToCart, expectAlert, fillOrderForm, goToCart, orderData, setupPage } from './helpers';

test.describe('Place order', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
    await addToCart(page);
    await goToCart(page);
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);
    await page.getByRole('button', { name: 'Place Order' }).click();
  });

  const purchase = (page: import('@playwright/test').Page) =>
    page.locator('#orderModal').getByRole('button', { name: 'Purchase' }).click();

  test('TC-OR-01: Purchase with all valid fields', async ({ page }) => {
    await fillOrderForm(page);
    await purchase(page);
    const confirmation = page.locator('.sweet-alert');
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toContainText('Thank you for your purchase!');
    await expect(confirmation).toContainText(/Amount:\s*790\s*USD/i);
    await expect(confirmation).toContainText(orderData.name);
    await expect(confirmation).toContainText(orderData.card);
    await confirmation.getByRole('button', { name: 'OK' }).click();
    await expect(page.locator('.sweet-alert')).toBeHidden();
  });

  test('TC-OR-02: Purchase with all fields empty shows validation alert', async ({ page }) => {
    await expect(page.locator('#orderModal')).toBeVisible();
    await expectAlert(page, () => purchase(page), /Please fill out Name and Creditcard/i);
  });

  test('TC-OR-03: Purchase with name only (no credit card) is rejected', async ({ page }) => {
    await fillOrderForm(page, { name: orderData.name });
    await expectAlert(page, () => purchase(page), /Please fill out Name and Creditcard/i);
  });

  test('TC-OR-04: Purchase with credit card only (no name) is rejected', async ({ page }) => {
    await fillOrderForm(page, { card: orderData.card });
    await expectAlert(page, () => purchase(page), /Please fill out Name and Creditcard/i);
  });

  test('TC-OR-05: Purchase with only required fields (name + card) succeeds', async ({ page }) => {
    await fillOrderForm(page, { name: orderData.name, card: orderData.card });
    await purchase(page);
    await expect(page.locator('.sweet-alert')).toContainText('Thank you for your purchase!');
  });

  test('TC-OR-06: Closing the order modal keeps the item in the cart', async ({ page }) => {
    await page.locator('#orderModal').getByRole('button', { name: 'Close' }).first().click();
    await expect(page.locator('#orderModal')).toBeHidden();
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);
  });

  test('TC-OR-07: Cart is emptied after a successful purchase', async ({ page }) => {
    await fillOrderForm(page);
    await purchase(page);
    await page.locator('.sweet-alert').getByRole('button', { name: 'OK' }).click();
    await goToCart(page);
    await expect(page.locator('#tbodyid tr')).toHaveCount(0);
  });
});
