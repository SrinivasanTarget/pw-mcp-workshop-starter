// spec: ../../specs/copilot/checkout.md

import { test, expect } from '../fixtures';
import { login } from '../../src/actions/login';
import { addToCart, goToCart } from '../../src/actions/cart';
import { startCheckout, fillCheckoutForm, placeOrder, verifyOrderComplete } from '../../src/actions/checkout';

test.describe('Guest Checkout Flow', () => {
  test('Happy Path - Multiple Items Checkout', async ({ app }) => {
    const { page } = app;

    // 1-2. Navigate and login
    await login(app, 'standard_user', 'workshop123');

    // 3. On /inventory page, click "Add to cart" for "Workshop Backpack"
    await addToCart(app, 'p-001');

    // 4. Verify cart badge shows "1"
    await expect(page.getByTestId('cart-badge')).toHaveText('1');

    // 5. Click "Add to cart" for "Mechanical Keyboard"
    await addToCart(app, 'p-002');

    // 6. Verify cart badge shows "2"
    await expect(page.getByTestId('cart-badge')).toHaveText('2');

    // 7. Click Cart link in header
    await goToCart(app);

    // 8. Verify both products are listed
    await expect(page.getByRole('listitem')).toContainText(['Workshop Backpack', 'Mechanical Keyboard']);

    // 9. Click "Checkout" button
    await startCheckout(app);

    // 10. Fill shipping form
    await fillCheckoutForm(app, 'Grace', 'Hopper', '12345');

    // 11. Verify order summary lists products and prices
    await expect(page.getByRole('listitem')).toContainText(['Workshop Backpack', 'Mechanical Keyboard']);

    // 12. Verify subtotal shows $119.49
    await expect(page.getByText('Subtotal').locator('..')).toContainText('$119.49');

    // 13. Click "Place order"
    await placeOrder(app);

    // 14-15. Verify redirect and complete heading
    await verifyOrderComplete(app);
  });
});
