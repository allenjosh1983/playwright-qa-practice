/**
 * Sauce Demo publishes these accounts for testing.
 * https://www.saucedemo.com/
 */
export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
} as const;

export const customer = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  postalCode: '10001',
} as const;
