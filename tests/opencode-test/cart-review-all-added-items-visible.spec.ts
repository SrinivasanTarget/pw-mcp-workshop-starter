// spec: ../../specs/copilot/checkout.md

import { test, expect } from '../fixtures';
import { login } from '../../src/actions/login';
import { addToCart, goToCart } from '../../src/actions/cart';

test.describe('Guest Checkout Flow', () => {
  test('Cart Review - All Added Items Visible', async ({ app }) => {
    const { page } = app;

    // Preconditions: Logged in as standard_user
    await login(app, 'standard_user', 'workshop123');

    // 1-2. On /inventory, add at least 4 different products to cart
    await addToCart(app, 'p-001'); // Workshop Backpack
    await addToCart(app, 'p-002'); // Mechanical Keyboard
    await addToCart(app, 'p-003'); // Lab Notebook
    await addToCart(app, 'p-005'); // Desk Lamp

    // 4-5. Click Cart link and verify redirect to /cart
    await goToCart(app);

    // 6. For each added product, verify it appears in the cart list by name
    await expect(page.getByRole('listitem')).toContainText([
      'Workshop Backpack',
      'Mechanical Keyboard',
      'Lab Notebook',
      'Desk Lamp'
    ]);
  });
});
