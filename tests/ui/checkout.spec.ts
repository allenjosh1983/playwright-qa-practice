import { customer } from '../../data/users';
import { test } from '../../fixtures/test';

test.describe('checkout', () => {
  test('completes an order for a backpack', async ({
    loggedInAsStandardUser,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('add a backpack and open the cart', async () => {
      await loggedInAsStandardUser.addBackpack();
      await loggedInAsStandardUser.openCart();
      await cartPage.expectItem('Sauce Labs Backpack');
    });

    await test.step('enter shipping details', async () => {
      await checkoutPage.start();
      await checkoutPage.fillInformation(customer);
      await checkoutPage.continue();
      await checkoutPage.expectOverview();
    });

    await test.step('finish and confirm the order', async () => {
      await checkoutPage.finish();
      await checkoutPage.expectOrderComplete();
    });
  });

  test('requires a last name before continuing', async ({
    loggedInAsStandardUser,
    checkoutPage,
  }) => {
    await loggedInAsStandardUser.addBackpack();
    await loggedInAsStandardUser.openCart();
    await checkoutPage.start();
    await checkoutPage.fillInformation({ ...customer, lastName: '' });
    await checkoutPage.continue();

    await checkoutPage.expectError('Error: Last Name is required');
    await checkoutPage.expectStillOnInformation();
  });
});
