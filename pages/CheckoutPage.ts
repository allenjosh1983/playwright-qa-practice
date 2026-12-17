import { expect, type Page } from '@playwright/test';

type Customer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async start() {
    await this.page.getByTestId('checkout').click();
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }

  async fillInformation(customer: Customer) {
    await this.page.getByRole('textbox', { name: 'First Name' }).fill(customer.firstName);
    await this.page.getByRole('textbox', { name: 'Last Name' }).fill(customer.lastName);
    await this.page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill(customer.postalCode);
  }

  async continue() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectOverview() {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async expectStillOnInformation() {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async expectOrderComplete() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.page.getByTestId('complete-header')).toHaveText(
      'Thank you for your order!',
    );
  }

  async expectError(message: string | RegExp) {
    await expect(this.page.getByTestId('error')).toContainText(message);
  }
}
