import { test, expect } from '../fixtures';

test.describe('Guest Checkout', () => {
  test('Successful checkout - two items', async ({ page, shop, verify }) => {
    await shop.login();
    await shop.addToCart('p-001');
    await shop.addToCart('p-002');
    await expect(page.getByTestId('cart-badge')).toHaveText('2');
    await shop.goToCart();
    await shop.startCheckout();
    await shop.fillCheckoutForm('Ada', 'Lovelace', '00001');
    await expect(page.getByRole('listitem')).toContainText(['Workshop Backpack', 'Mechanical Keyboard']);
    await expect(page.getByText('Subtotal').locator('..')).toContainText('$119.49');
    await shop.placeOrder();
    await verify.orderComplete();
  });
});
