import { expect, Page } from '@playwright/test';
import { createUser, ORDER_DATA, PRODUCTS } from '../src/data/test-data';
import { AuthPage } from '../src/pages/auth-page';
import { CartPage } from '../src/pages/cart-page';
import { HomePage } from '../src/pages/home-page';
import { ProductPage } from '../src/pages/product-page';
import { expectAlert, setupPage } from '../src/support/dialog';

export const BASE_URL = 'https://www.demoblaze.com/';
export const PRODUCT = PRODUCTS.sonyVaioI7;
export const orderData = ORDER_DATA;
export { expectAlert, setupPage };

export function newUser() {
  return createUser();
}

export async function openHome(page: Page) {
  await new HomePage(page).open();
}

export async function openSignUpModal(page: Page) {
  await new HomePage(page).openSignupModal();
}

export async function openLoginModal(page: Page) {
  await new HomePage(page).openLoginModal();
}

export async function signUp(page: Page, user: { username: string; password: string }) {
  await openHome(page);
  await openSignUpModal(page);
  await new AuthPage(page).signUp(user);
}

export async function login(page: Page, user: { username: string; password: string }) {
  await openHome(page);
  await openLoginModal(page);
  await new AuthPage(page).login(user);
}

export async function openLaptops(page: Page) {
  const home = new HomePage(page);
  await home.open();
  await home.selectCategory('Laptops');
  await expect(page.locator('#tbodyid .card')).toHaveCount(6, { timeout: 20_000 });
}

export async function openProduct(page: Page, name: string = PRODUCT) {
  await new ProductPage(page).open(name);
}

export async function addToCart(page: Page, name: string = PRODUCT) {
  await openLaptops(page);
  await openProduct(page, name);
  await new ProductPage(page).addToCart();
}

export async function goToCart(page: Page) {
  await new CartPage(page).open();
}

export async function fillOrderForm(page: Page, data: Partial<typeof orderData> = orderData) {
  await new CartPage(page).fillOrderForm(data);
}
