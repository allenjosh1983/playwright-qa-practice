import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly cartBadge: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sort = page.getByTestId('product-sort-container');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.page.locator('.title')).toHaveText('Products');
  }

  async addBackpack() {
    await this.page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  }

  async expectBackpackAdded() {
    await expect(this.cartBadge).toHaveText('1');
    await expect(this.page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async sortByPriceLowToHigh() {
    await this.sort.selectOption('lohi');
  }

  async prices(): Promise<number[]> {
    const priceLabels = this.page.locator('.inventory_item_price');
    await expect(priceLabels).not.toHaveCount(0);
    const texts = await priceLabels.allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }
}
