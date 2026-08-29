import { test } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('Empty ZIP shows validation error', async ({ shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-001');
    await shop.goToCart();
    await shop.startCheckout();
    await shop.fillCheckoutForm('Ada', 'Lovelace', '');
    await shop.placeOrder();
    await verify.fieldError('zip', 'ZIP / postal code is required');
    await verify.stillOnCheckout();
  });
});
