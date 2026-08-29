import { expect } from '@playwright/test';
import type { App } from '../app';

export async function startCheckout(app: App): Promise<void> {
  await app.page.getByRole('button', { name: 'Checkout' }).click();
  await expect(app.page).toHaveURL(/\/checkout$/);
}

export async function fillCheckoutForm(
  app: App,
  firstName: string,
  lastName: string,
  zip: string
): Promise<void> {
  await app.page.getByLabel('First name').fill(firstName);
  await app.page.getByLabel('Last name').fill(lastName);
  await app.page.getByLabel('ZIP / postal code').fill(zip);
}

export async function placeOrder(app: App): Promise<void> {
  await app.page.getByRole('button', { name: 'Place order' }).click();
}

export async function verifyOrderComplete(app: App): Promise<void> {
  await expect(app.page).toHaveURL(/\/checkout\/complete$/);
  await expect(app.page.getByRole('heading', { name: 'Thanks for your order' })).toBeVisible();
  await expect(app.page.getByRole('link', { name: 'Continue shopping' })).toBeVisible();
}

export async function verifyStillOnCheckout(app: App): Promise<void> {
  await expect(app.page).toHaveURL(/\/checkout$/);
  await expect(app.page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
}

export async function verifyFieldError(app: App, field: string, message: string): Promise<void> {
  await expect(app.page.getByTestId(`error-${field}`)).toHaveText(message);
}
