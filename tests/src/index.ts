/**
 * Browser-side test utilities shared by every UND UI package.
 * Node-side Vitest commands live in `@und-ui/test-utils/commands`.
 */
import type { UndMediaOptions } from './commands.js';

export * from './axe.js';
export * from './cross-root.js';
export * from './fixture.js';
export * from './media.js';

declare module 'vitest/browser' {
  interface BrowserCommands {
    undAriaSnapshot: (selector: string) => Promise<string>;
    undAccessibleDescription: (selector: string) => Promise<string>;
    undEmulateMedia: (options: UndMediaOptions) => Promise<void>;
  }
}
