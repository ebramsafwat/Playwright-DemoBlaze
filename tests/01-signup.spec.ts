import { test, expect } from '@playwright/test';
import { expectAlert, newUser, openHome, openSignUpModal, setupPage, signUp } from './helpers';

test.describe('Sign up', () => {
  test.beforeEach(async ({ page }) => {
    await setupPage(page);
    await openHome(page);
    await openSignUpModal(page);
  });

  test('TC-SU-01: Sign up with valid new username & password', async ({ page }) => {
    const u = newUser();
    await page.locator('#sign-username').fill(u.username);
    await page.locator('#sign-password').fill(u.password);
    await expectAlert(
      page,
      () => page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /Sign up successful/i,
    );
    await expect(page.locator('#signInModal')).toBeHidden();
  });

  test('TC-SU-02: Sign up with empty username and password', async ({ page }) => {
    await expectAlert(
      page,
      () => page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /Please fill out Username and Password/i,
    );
  });

  test('TC-SU-03: Sign up with username only (empty password)', async ({ page }) => {
    await page.locator('#sign-username').fill(newUser().username);
    await expectAlert(
      page,
      () => page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /Please fill out Username and Password/i,
    );
  });

  test('TC-SU-04: Sign up with password only (empty username)', async ({ page }) => {
    await page.locator('#sign-password').fill('Pass@123');
    await expectAlert(
      page,
      () => page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /Please fill out Username and Password/i,
    );
  });

  test('TC-SU-05: Sign up with an already existing username', async ({ page, browser }) => {
    // نسجل يوزر الأول من صفحة تانية
    const ctx = await browser.newContext();
    const other = await ctx.newPage();
    await setupPage(other);
    const u = newUser();
    await signUp(other, u);
    await ctx.close();

    await page.locator('#sign-username').fill(u.username);
    await page.locator('#sign-password').fill(u.password);
    await expectAlert(
      page,
      () => page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /This user already exist/i,
    );
  });

  test('TC-SU-06: Close the Sign up modal', async ({ page }) => {
    await page.locator('#signInModal').getByRole('button', { name: 'Close' }).first().click();
    await expect(page.locator('#signInModal')).toBeHidden();
  });
});
