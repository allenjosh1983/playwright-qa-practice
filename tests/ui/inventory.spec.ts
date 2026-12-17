import { expect, test } from '../../fixtures/test';

test.describe('inventory', () => {
  test('sorts products by price from low to high', async ({
    loggedInAsStandardUser,
  }) => {
    await loggedInAsStandardUser.sortByPriceLowToHigh();

    await expect
      .poll(async () => {
        const prices = await loggedInAsStandardUser.prices();
        const sorted = [...prices].sort((a, b) => a - b);
        return (
          prices.length > 1 &&
          prices.every((price, index) => price === sorted[index])
        );
      })
      .toBe(true);
  });

  test('adds a backpack and shows it in the cart', async ({
    loggedInAsStandardUser,
    cartPage,
  }) => {
    await loggedInAsStandardUser.addBackpack();
    await loggedInAsStandardUser.expectBackpackAdded();
    await loggedInAsStandardUser.openCart();
    await cartPage.expectItem('Sauce Labs Backpack');
  });
});
