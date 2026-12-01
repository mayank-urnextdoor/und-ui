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

export const undCommands = { undAriaSnapshot };
