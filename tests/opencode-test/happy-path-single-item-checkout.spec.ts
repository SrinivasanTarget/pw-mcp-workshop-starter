// spec: ../../specs/copilot/checkout.md

import { test, expect } from '../fixtures';
import { login } from '../../src/actions/login';
import { addToCart, goToCart } from '../../src/actions/cart';
import { startCheckout, fillCheckoutForm, placeOrder, verifyOrderComplete } from '../../src/actions/checkout';

test.describe('Guest Checkout Flow', () => {
  test('Happy Path - Single Item Checkout', async ({ app }) => {
    const { page } = app;

    // 1-5. Navigate, login, and verify redirect
    await login(app, 'standard_user', 'workshop123');

    // 6-7. Locate and add product
    await addToCart(app, 'p-001');

    // 8. Verify cart badge shows "1"
    await expect(page.getByTestId('cart-badge')).toHaveText('1');

    // 9-10. Click the Cart link and verify redirect
    await goToCart(app);

    // 11. Verify "Workshop Backpack" is listed in cart
    await expect(page.getByRole('listitem')).toContainText(['Workshop Backpack']);

    // 12-13. Click "Checkout" button and verify redirect
    await startCheckout(app);

    // 14-16. Enter checkout form details
    await fillCheckoutForm(app, 'Ada', 'Lovelace', '00001');

    // 17. Verify order summary displays product and price
    await expect(page.getByRole('listitem')).toContainText(['Workshop Backpack']);

    // 18. Verify subtotal shows $29.99
    await expect(page.getByText('Subtotal').locator('..')).toContainText('$29.99');

    // 19. Click "Place order" button
    await placeOrder(app);

    // 20-21. Verify redirect to complete and heading
    await verifyOrderComplete(app);
  });
});
