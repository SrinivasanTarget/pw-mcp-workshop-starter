import { test, expect } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('login, add Lab Notebook, and checkout', async ({ page, shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-003');
    await shop.goToCart();
    await expect(page.getByRole('heading', { name: 'Lab Notebook' })).toBeVisible();
    await shop.startCheckout();
    await shop.fillCheckoutForm('Ada', 'Lovelace', '02139');
    await shop.placeOrder();
    await verify.orderComplete();
  });
});
