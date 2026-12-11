import { expect, Page } from '@playwright/test';

const handlingDialogs = new WeakMap<Page, number>();

export async function setupPage(page: Page): Promise<void> {
  await page.route(/(google-analytics|googletagmanager|doubleclick|googlesyndication)/, (route) =>
    route.abort(),
  );

  page.on('dialog', (dialog) => {
    if ((handlingDialogs.get(page) ?? 0) > 0) return;
    console.warn(`[Unexpected dialog] ${dialog.message()}`);
    void dialog.accept();
  });
}

export async function expectAlert(
  page: Page,
  action: () => Promise<void>,
  expected: string | RegExp,
): Promise<string> {
  handlingDialogs.set(page, (handlingDialogs.get(page) ?? 0) + 1);

  try {
    const dialogPromise = page.waitForEvent('dialog', { timeout: 20_000 });
    await action();
    const dialog = await dialogPromise;
    const message = dialog.message();
    expect(message).toMatch(expected);
    await dialog.accept();
    return message;
  } finally {
    handlingDialogs.set(page, (handlingDialogs.get(page) ?? 1) - 1);
  }
}
