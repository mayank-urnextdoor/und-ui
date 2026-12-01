/**
 * Node-side Vitest browser commands. Register them in a Vitest config:
 *
 *   import { undCommands } from '@und-ui/test-utils/commands';
 *   test: { browser: { commands: undCommands } }
 */
import type { BrowserCommand } from 'vitest/node';
import type {} from '@vitest/browser-playwright';

/** Playwright ARIA snapshot of the element matching `selector` in the test iframe. */
export const undAriaSnapshot: BrowserCommand<[selector: string]> = async (context, selector) => {
  if (context.provider.name !== 'playwright') {
    throw new Error('undAriaSnapshot requires the Playwright browser provider');
  }
  return context.iframe.locator(selector).ariaSnapshot();
};

/** Media features that `undEmulateMedia` can switch (Playwright `page.emulateMedia`). */
export interface UndMediaOptions {
  reducedMotion?: 'reduce' | 'no-preference' | null;
  forcedColors?: 'active' | 'none' | null;
  colorScheme?: 'light' | 'dark' | 'no-preference' | null;
}

/** Emulates media features for the test page; pass `null` to reset one. */
export const undEmulateMedia: BrowserCommand<[options: UndMediaOptions]> = async (
  context,
  options,
) => {
  if (context.provider.name !== 'playwright') {
    throw new Error('undEmulateMedia requires the Playwright browser provider');
  }
  await context.page.emulateMedia(options);
};

export const undCommands = { undAriaSnapshot, undEmulateMedia };
