/**
 * Invoker commands (`command` / `commandfor` on buttons) are Baseline since
 * Dec 2025 but not yet "widely available". UND UI auto-loads the
 * `invokers-polyfill` package, lazily and only when the browser lacks support,
 * so supporting browsers never download it.
 */
import { isServer } from './ssr-safe.js';

let pending: Promise<void> | undefined;

/** Feature detection for native invoker commands. */
export function supportsInvokerCommands(): boolean {
  if (isServer) return false;
  const proto = globalThis.HTMLButtonElement?.prototype;
  return proto !== undefined && 'command' in proto && 'commandForElement' in proto;
}

/**
 * Ensures invoker commands work. Resolves immediately when supported (or on the
 * server); otherwise imports and applies the polyfill once.
 */
export function ensureInvokerCommands(): Promise<void> {
  if (isServer || supportsInvokerCommands()) return Promise.resolve();
  pending ??= import('invokers-polyfill/fn')
    .then((mod) => {
      if (!supportsInvokerCommands()) mod.apply();
    })
    .catch((error: unknown) => {
      pending = undefined;
      console.warn('[und-ui] invoker commands polyfill failed to load', error);
    });
  return pending;
}
