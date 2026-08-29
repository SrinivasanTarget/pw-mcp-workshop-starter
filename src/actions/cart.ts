import { expect } from '@playwright/test';
import type { App } from '../app';

export async function addToCart(app: App, productId: string): Promise<void> {
  await app.page.getByTestId(`add-${productId}`).click();
}

export async function goToCart(app: App): Promise<void> {
  await app.page.getByRole('link', { name: /^Cart/ }).click();
  await expect(app.page).toHaveURL(/\/cart$/);
}
