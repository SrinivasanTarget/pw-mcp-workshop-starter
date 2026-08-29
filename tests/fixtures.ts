import { test as base, expect } from '@playwright/test';
import { createApp, type App } from '../src/app';
import type { Shop, Verify } from '../src/types';
import { login } from '../src/actions/login';
import { addToCart, goToCart } from '../src/actions/cart';
import {
  startCheckout,
  fillCheckoutForm,
  placeOrder,
  verifyOrderComplete,
  verifyStillOnCheckout,
  verifyFieldError,
} from '../src/actions/checkout';

/** Hard cap so a redirect loop or a hammering retry can't grow the log unbounded. */
const MAX_ENTRIES = 100;

export const test = base.extend<{ _networkEvidence: void; app: App; shop: Shop; verify: Verify }>({
  _networkEvidence: [
    async ({ page, baseURL }, use, testInfo) => {
      const entries: string[] = [];
      const firstParty = baseURL ? new URL(baseURL).origin : undefined;

      const originLabel = (url: string): string => {
        if (!firstParty) return '';
        try {
          return new URL(url).origin === firstParty ? ' [first-party]' : ' [third-party]';
        } catch {
          return '';
        }
      };

      page.on('requestfailed', (request) => {
        if (entries.length >= MAX_ENTRIES) return;
        const reason = request.failure()?.errorText ?? 'request failed';
        entries.push(`${request.method()} ${request.url()} - ${reason}${originLabel(request.url())}`);
      });

      page.on('response', (response) => {
        if (entries.length >= MAX_ENTRIES) return;
        if (response.status() >= 400) {
          entries.push(
            `${response.request().method()} ${response.url()} - HTTP ${response.status()}${originLabel(response.url())}`
          );
        }
      });

      await use();

      if (testInfo.status !== testInfo.expectedStatus && entries.length > 0) {
        await testInfo.attach('network-failures.txt', {
          body: entries.join('\n'),
          contentType: 'text/plain',
        });
      }
    },
    { auto: true },
  ],

  app: async ({ page }, use) => {
    await use(createApp(page));
  },

  shop: async ({ app }, use) => {
    await use({
      login:            (u, p) => login(app, u, p),
      addToCart:        (id)   => addToCart(app, id),
      goToCart:         ()     => goToCart(app),
      startCheckout:    ()     => startCheckout(app),
      fillCheckoutForm: (fn, ln, z) => fillCheckoutForm(app, fn, ln, z),
      placeOrder:       ()     => placeOrder(app),
    });
  },

  verify: async ({ app }, use) => {
    await use({
      orderComplete:    ()     => verifyOrderComplete(app),
      stillOnCheckout:  ()     => verifyStillOnCheckout(app),
      fieldError:       (f, m) => verifyFieldError(app, f, m),
    });
  },
});

export { expect };
