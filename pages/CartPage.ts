import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectItem(name: string) {
    const item = this.page.locator('.cart_item').filter({ hasText: name });
    await expect(item).toBeVisible();
  }
}
