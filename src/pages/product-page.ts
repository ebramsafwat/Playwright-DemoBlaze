import { expect, Page } from '@playwright/test';
import { expectAlert } from '../support/dialog';
import { BasePage } from './base-page';

export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(name: string): Promise<void> {
    await this.cardTitle(name).click();
    await this.page.waitForURL(/prod\.html\?idp_=/, { timeout: 30_000 });
    await expect(this.page.locator('h2.name')).toHaveText(name, { timeout: 20_000 });
  }

  async addToCart(): Promise<void> {
    await expectAlert(
      this.page,
      () => this.page.getByRole('link', { name: 'Add to cart' }).click(),
      /Product added/i,
    );
  }

  async goHome(): Promise<void> {
    await this.page.getByRole('link', { name: /Home/ }).click();
  }
}
