// spec: ../../specs/copilot/checkout.md

import { test, expect } from '../fixtures';
import { login } from '../../src/actions/login';
import { addToCart, goToCart } from '../../src/actions/cart';

test.describe('Guest Checkout Flow', () => {
  test('Cart Badge Updates - Multiple Additions', async ({ app }) => {
    const { page } = app;

    // Preconditions: Logged in as standard_user
    await login(app, 'standard_user', 'workshop1231111');

    // 1. Verify cart badge is not visible or shows "0"
    await expect(page.getByTestId('cart-badge')).toBeHidden();

    // 2. Add "Workshop Backpack" to cart
    await addToCart(app, 'p-001');

    // 3. Verify cart badge shows "1"
    await expect(page.getByTestId('cart-badge')).toHaveText('1');

    // 4. Add "Mechanical Keyboard" to cart
    await addToCart(app, 'p-002');

    // 5. Verify cart badge shows "2"
    await expect(page.getByTestId('cart-badge')).toHaveText('2');

    // 6. Navigate to /cart
    await goToCart(app);

    // 7. Verify badge still shows "2"
    await expect(page.getByTestId('cart-badge')).toHaveText('2');

    // 8. Navigate back to /inventory
    await page.goto('/inventory');

    // 9. Verify badge still shows "2"
    await expect(page.getByTestId('cart-badge')).toHaveText('2');
  });
});
