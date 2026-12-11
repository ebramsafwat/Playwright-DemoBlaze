import { test, expect } from '@playwright/test';
import { expectAlert, login, newUser, openHome, openLoginModal, setupPage, signUp } from './helpers';

test.describe('Login', () => {
  const user = newUser();

  test.beforeAll(async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await setupPage(page);
    await signUp(page, user);
    await ctx.close();
  });

  test.beforeEach(async ({ page }) => {
    await setupPage(page);
    await openHome(page);
    await openLoginModal(page);
  });

  const submit = (page: import('@playwright/test').Page) =>
    page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();

  test('TC-LG-01: Login with valid credentials', async ({ page }) => {
    await page.locator('#loginusername').fill(user.username);
    await page.locator('#loginpassword').fill(user.password);
    await submit(page);
    await expect(page.locator('#nameofuser')).toHaveText(`Welcome ${user.username}`);
    await expect(page.locator('#logout2')).toBeVisible();
    await expect(page.locator('#login2')).toBeHidden();
  });

  test('TC-LG-02: Login with wrong password', async ({ page }) => {
    await page.locator('#loginusername').fill(user.username);
    await page.locator('#loginpassword').fill('WrongPass#1');
    await expectAlert(page, () => submit(page), /Wrong password/i);
    await expect(page.locator('#nameofuser')).toBeHidden();
  });

  test('TC-LG-03: Login with non-existent username', async ({ page }) => {
    await page.locator('#loginusername').fill(`ghost_${Date.now()}`);
    await page.locator('#loginpassword').fill('Pass@123');
    await expectAlert(page, () => submit(page), /User does not exist/i);
  });

  test('TC-LG-04: Login with empty username and password', async ({ page }) => {
    await expectAlert(page, () => submit(page), /Please fill out Username and Password/i);
  });

  test('TC-LG-05: Logout after login', async ({ page }) => {
    await page.locator('#loginusername').fill(user.username);
    await page.locator('#loginpassword').fill(user.password);
    await submit(page);
    await expect(page.locator('#nameofuser')).toBeVisible();
    await page.locator('#logout2').click();
    await expect(page.locator('#login2')).toBeVisible();
    await expect(page.locator('#nameofuser')).toBeHidden();
  });

  test('TC-LG-06: Session persists after page reload', async ({ page }) => {
    await page.locator('#loginusername').fill(user.username);
    await page.locator('#loginpassword').fill(user.password);
    await submit(page);
    await expect(page.locator('#nameofuser')).toBeVisible();
    await page.reload();
    await expect(page.locator('#nameofuser')).toHaveText(`Welcome ${user.username}`);
  });
});
