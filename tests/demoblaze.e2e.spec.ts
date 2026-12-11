import { test, expect } from '../src/fixtures/test-fixtures';
import { createUser, ORDER_DATA, PRODUCTS } from '../src/data/test-data';

const user = createUser();

test.describe('Demoblaze - End to End', () => {
  test('Sign up -> Login -> Laptops -> Sony vaio i7 -> Cart -> Place order', async ({
    page,
    homePage,
    authPage,
    productPage,
    cartPage,
  }) => {
    // ---------- 1) Sign up ----------
    await test.step('Sign up with a new user', async () => {
      await homePage.open();
      await homePage.openSignupModal();
      await authPage.signUp(user);
    });

    // ---------- 2) Login ----------
    await test.step('Login with the same credentials', async () => {
      await page.reload();
      await homePage.openLoginModal();
      await authPage.login(user);
    });

    // ---------- 3) Laptops ----------
    await test.step('Open Laptops category', async () => {
      await homePage.selectCategory('Laptops');
      await expect(page.locator('#tbodyid .card-title a').first()).toBeVisible();
      await expect(page.locator('#tbodyid .card-title a', { hasText: PRODUCTS.sonyVaioI7 })).toBeVisible();
    });

    // ---------- 4) View product ----------
    await test.step(`View product "${PRODUCTS.sonyVaioI7}"`, async () => {
      await productPage.open(PRODUCTS.sonyVaioI7);
      await expect(page.locator('h3.price-container')).toContainText('$790');
    });

    // ---------- 5) Add to cart ----------
    await test.step('Add product to cart', async () => {
      await productPage.addToCart();
    });

    // ---------- 6) Cart ----------
    await test.step('Go to cart and verify product', async () => {
      await cartPage.open();
      const row = cartPage.rowFor(PRODUCTS.sonyVaioI7);
      await expect(row).toBeVisible();
      await expect(row).toHaveCount(1);
      await expect(page.locator('#totalp')).toHaveText('790');
    });

    // ---------- 7) Place order ----------
    await test.step('Place order', async () => {
      await cartPage.openOrderModal();
      await cartPage.fillOrderForm(ORDER_DATA);
      await cartPage.purchase();

      const confirmation = page.locator('.sweet-alert');
      await expect(confirmation).toBeVisible();
      await expect(confirmation).toContainText('Thank you for your purchase!');
      await expect(confirmation).toContainText(/Amount:\s*790\s*USD/i);
      await expect(confirmation).toContainText(ORDER_DATA.name);
      await expect(confirmation).toContainText(ORDER_DATA.card);

      await confirmation.getByRole('button', { name: 'OK' }).click();
      await expect(page.locator('.sweet-alert')).toBeHidden();
    });
  });
});