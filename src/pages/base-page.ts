import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected cardTitle(name: string): Locator {
    return this.page.locator('#tbodyid .card-title a', { hasText: name });
  }

  async navigate(path = ''): Promise<void> {
    await this.page.goto(path);
  }
}
