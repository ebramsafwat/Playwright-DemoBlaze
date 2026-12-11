import { expect, Locator, Page } from '@playwright/test';
import { OrderData } from '../data/test-data';
import { BasePage } from './base-page';

export class CartPage extends BasePage {
  readonly rows: Locator;
  readonly total: Locator;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('#tbodyid tr');
    this.total = page.locator('#totalp');
  }

  async open(): Promise<void> {
    const orderModal = this.page.locator('#orderModal');
    if (await orderModal.isVisible()) {
      await orderModal.getByRole('button', { name: 'Close' }).first().click();
    }
    await this.page.goto('/cart.html');
    await expect(this.page).toHaveURL(/cart\.html/, { timeout: 20_000 });
  }

  rowFor(name: string): Locator {
    return this.rows.filter({ hasText: name });
  }

  async openOrderModal(): Promise<void> {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
    await expect(this.page.locator('#orderModal')).toBeVisible();
  }

  async fillOrderForm(data: Partial<OrderData>): Promise<void> {
    const fields: Record<keyof OrderData, string> = {
      name: '#name',
      country: '#country',
      city: '#city',
      card: '#card',
      month: '#month',
      year: '#year',
    };

    for (const key of Object.keys(fields) as (keyof OrderData)[]) {
      const value = data[key];
      if (value !== undefined) await this.page.locator(fields[key]).fill(value);
    }
  }

  async purchase(): Promise<void> {
    await this.page.locator('#orderModal').getByRole('button', { name: 'Purchase' }).click();
  }

  async confirmPurchase(): Promise<void> {
    await this.page.locator('.sweet-alert').getByRole('button', { name: 'OK' }).click();
  }
}
