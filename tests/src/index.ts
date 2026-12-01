/**
 * Browser-side test utilities shared by every UND UI package.
 * Node-side Vitest commands live in `@und-ui/test-utils/commands`.
 */
export * from './axe.js';
export * from './cross-root.js';
export * from './fixture.js';

declare module 'vitest/browser' {
  interface BrowserCommands {
    undAriaSnapshot: (selector: string) => Promise<string>;
    undEmulateMedia: (options: {
      reducedMotion?: 'reduce' | 'no-preference' | null;
    }) => Promise<void>;
  }
}
