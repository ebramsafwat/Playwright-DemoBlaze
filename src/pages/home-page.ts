import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
  readonly cards: Locator;

  constructor(page: Page) {
    super(page);
    this.cards = page.locator('#tbodyid .card');
  }

  async open(): Promise<void> {
    await this.navigate('/');
    await expect(this.cards.first()).toBeVisible({ timeout: 20_000 });
  }

  async selectCategory(name: 'Phones' | 'Laptops' | 'Monitors'): Promise<void> {
    await this.page.getByRole('link', { name }).click();
  }

  async openSignupModal(): Promise<void> {
    await this.page.locator('#signin2').click();
    await expect(this.page.locator('#signInModal')).toBeVisible();
  }

  async openLoginModal(): Promise<void> {
    await this.page.locator('#login2').click();
    await expect(this.page.locator('#logInModal')).toBeVisible();
  }
}
