import { test } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('Empty First name shows validation error', async ({ shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-001');
    await shop.goToCart();
    await shop.startCheckout();
    await shop.fillCheckoutForm('', 'Lovelace', '00001');
    await shop.placeOrder();
    await verify.fieldError('firstName', 'First name is required');
    await verify.stillOnCheckout();
  });
});
