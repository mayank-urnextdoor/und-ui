/**
 * Unique, deterministic ids for light-DOM relationships (`for`,
 * `aria-describedby`, ...). Ids inside a shadow root never need this.
 *
 * Server and client must produce the same ids for hydration to line up: call
 * `resetIdCounter()` at the start of every server render, and render the same
 * component order on the client.
 */
import type { ReactiveControllerHost } from 'lit';

let counter = 0;

/** Returns `<prefix>-<n>`, unique for this page or render. */
export function createId(prefix = 'und'): string {
  counter += 1;
  return `${prefix}-${counter}`;
}

/** Resets the counter (per SSR request, or between tests). */
export function resetIdCounter(seed = 0): void {
  counter = seed;
}

/**
 * Gives a host one stable id for its lifetime. It needs no lifecycle hooks, so
 * it does not register itself with the host; the host argument keeps the
 * controller-style call site.
 */
export class IdController {
  readonly id: string;

  constructor(_host: ReactiveControllerHost, prefix = 'und') {
    this.id = createId(prefix);
  }

  /** Builds a derived id such as `und-3-label`. */
  part(suffix: string): string {
    return `${this.id}-${suffix}`;
  }
}
