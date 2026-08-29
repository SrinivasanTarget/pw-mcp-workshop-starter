import { test } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('Empty Last name shows validation error', async ({ shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-001');
    await shop.goToCart();
    await shop.startCheckout();
    await shop.fillCheckoutForm('Ada', '', '00001');
    await shop.placeOrder();
    await verify.fieldError('lastName', 'Last name is required');
    await verify.stillOnCheckout();
  });
});
