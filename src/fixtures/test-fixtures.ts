import { test as base } from '@playwright/test';
import { AuthPage } from '../pages/auth-page';
import { CartPage } from '../pages/cart-page';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/product-page';
import { setupPage } from '../support/dialog';

type Fixtures = {
  autoSetup: void;
  homePage: HomePage;
  authPage: AuthPage;
  productPage: ProductPage;
  cartPage: CartPage;
};

export const test = base.extend<Fixtures>({
  autoSetup: [
    async ({ page }, use) => {
      await setupPage(page);
      await use();
    },
    { auto: true },
  ],
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
