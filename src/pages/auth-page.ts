import { expect, Page } from '@playwright/test';
import { Credentials } from '../data/test-data';
import { expectAlert } from '../support/dialog';
import { BasePage } from './base-page';

export class AuthPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async signUp(user: Credentials): Promise<void> {
    await this.page.locator('#sign-username').fill(user.username);
    await this.page.locator('#sign-password').fill(user.password);
    await expectAlert(
      this.page,
      () => this.page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click(),
      /Sign up successful/i,
    );
    await expect(this.page.locator('#signInModal')).toBeHidden();
  }

  async login(user: Credentials): Promise<void> {
    await this.page.locator('#loginusername').fill(user.username);
    await this.page.locator('#loginpassword').fill(user.password);
    await this.page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
    await expect(this.page.locator('#nameofuser')).toHaveText(`Welcome ${user.username}`);
  }

  async logout(): Promise<void> {
    await this.page.locator('#logout2').click();
  }

  async submitLogin(): Promise<void> {
    await this.page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
  }
}
