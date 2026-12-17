import { users } from '../../data/users';
import { expect, test } from '../../fixtures/test';

test.describe('login', () => {
  test('standard user reaches the product inventory', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('rejects a wrong password and stays on the login page', async ({
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, 'not-the-password');
    await loginPage.expectError('Username and password do not match');
  });

  test('blocks a locked-out account', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out');
  });
});
