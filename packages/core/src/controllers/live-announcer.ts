/**
 * Live announcer: one shared pair of visually hidden live regions (polite and
 * assertive) in the document's light DOM, so every screen reader picks the
 * messages up regardless of shadow DOM. Used for loading states, toasts and
 * "{n} results" messages. Inline styles are set through the CSSOM, which
 * strict CSP (`style-src` without `'unsafe-inline'`) allows.
 */
import type { ReactiveControllerHost } from 'lit';
import { getDocument, isServer } from '../utils/ssr-safe.js';

export type Politeness = 'polite' | 'assertive';

export interface AnnounceOptions {
  politeness?: Politeness;
  /** Clear the region after this many ms (default 7000; 0 keeps it). */
  clearAfter?: number;
}

const regions = new Map<Politeness, HTMLElement>();
const clearTimers = new Map<Politeness, ReturnType<typeof setTimeout>>();

function ensureRegion(politeness: Politeness): HTMLElement | undefined {
  const doc = getDocument();
  if (!doc?.body) return undefined;
  const existing = regions.get(politeness);
  if (existing?.isConnected) return existing;
  const region = doc.createElement('div');
  region.setAttribute('data-und-live-region', politeness);
  region.setAttribute('aria-live', politeness);
  region.setAttribute('aria-atomic', 'true');
  region.setAttribute('role', politeness === 'assertive' ? 'alert' : 'status');
  Object.assign(region.style, {
    position: 'absolute',
    width: '1px',
    height: '1px',
    margin: '-1px',
    padding: '0',
    border: '0',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  });
  doc.body.append(region);
  regions.set(politeness, region);
  return region;
}

/**
 * Announces `message`. Resolves once the text is in the live region. The
 * region is emptied first so repeating the same message is announced again.
 */
export function announce(message: string, options: AnnounceOptions = {}): Promise<void> {
  if (isServer) return Promise.resolve();
  const politeness = options.politeness ?? 'polite';
  const region = ensureRegion(politeness);
  if (!region) return Promise.resolve();
  region.textContent = '';
  const timer = clearTimers.get(politeness);
  if (timer !== undefined) clearTimeout(timer);
  return new Promise((resolve) => {
    // A short delay lets assistive technology notice the emptied region.
    setTimeout(() => {
      region.textContent = message;
      const clearAfter = options.clearAfter ?? 7000;
      if (clearAfter > 0) {
        clearTimers.set(
          politeness,
          setTimeout(() => {
            region.textContent = '';
          }, clearAfter),
        );
      }
      resolve();
    }, 50);
  });
}

/** Removes the shared live regions (tests, micro-frontend teardown). */
export function destroyLiveRegions(): void {
  for (const region of regions.values()) region.remove();
  regions.clear();
  for (const timer of clearTimers.values()) clearTimeout(timer);
  clearTimers.clear();
}

/**
 * Controller-style helper for components that announce on their own behalf.
 * The live regions are shared and outlive any one host, so it needs no
 * lifecycle hooks.
 */
export class LiveAnnouncerController {
  constructor(readonly host: ReactiveControllerHost) {}

  announce(message: string, options?: AnnounceOptions): Promise<void> {
    return announce(message, options);
  }
}
