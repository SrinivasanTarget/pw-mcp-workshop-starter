import type { Page } from '@playwright/test';

/** Thin facade that decouples actions from raw Playwright globals. */
export type App = { readonly page: Page };

export const createApp = (page: Page): App => ({ page });
