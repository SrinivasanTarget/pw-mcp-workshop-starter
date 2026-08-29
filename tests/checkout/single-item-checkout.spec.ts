import { test } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('Successful checkout - single item', async ({ shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-001');
    await shop.goToCart();
    await shop.startCheckout();
    await shop.fillCheckoutForm('Ada', 'Lovelace', '00001');
    await shop.placeOrder();
    await verify.orderComplete();
  });
});
