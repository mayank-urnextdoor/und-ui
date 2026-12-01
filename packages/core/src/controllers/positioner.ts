/**
 * Positions a floating element (popover, menu, tooltip) next to an anchor.
 *
 * - Native CSS anchor positioning when the browser supports it *and* both
 *   elements share a tree scope (anchor names do not cross shadow roots).
 * - Otherwise `@floating-ui/dom`, imported lazily so browsers with native
 *   support never download it.
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { isServer, supportsCss } from '../utils/ssr-safe.js';

export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Placement = Side | `${Side}-start` | `${Side}-end`;
export type PositionStrategy = 'auto' | 'css' | 'js';

export interface PositionerOptions {
  getAnchor: () => Element | null;
  getFloating: () => HTMLElement | null;
  placement?: Placement;
  /** Gap between anchor and floating element in px (default 8). */
  offset?: number;
  /** `auto` (default) picks CSS anchor positioning when possible. */
  strategy?: PositionStrategy;
  /**
   * Text direction. In `auto` mode, right-to-left contexts use Floating UI:
   * it aligns `-start`/`-end` with the inline direction, and Firefox places
   * spanning `position-area` boxes wrongly inside RTL containers.
   */
  getDirection?: () => 'ltr' | 'rtl';
}

let anchorCounter = 0;

/** True when CSS anchor positioning with fallbacks is available. */
export function supportsAnchorPositioning(): boolean {
  return supportsCss('anchor-name: --und-a') && supportsCss('position-try-fallbacks: flip-block');
}

const SPAN: Record<'start' | 'end', Record<Side, string>> = {
  start: { top: 'span-right', bottom: 'span-right', left: 'span-bottom', right: 'span-bottom' },
  end: { top: 'span-left', bottom: 'span-left', left: 'span-top', right: 'span-top' },
};

/** Maps a placement to a `position-area` value. */
export function toPositionArea(placement: Placement): string {
  const [side, align] = placement.split('-') as [Side, 'start' | 'end' | undefined];
  return align ? `${side} ${SPAN[align][side]}` : side;
}

const MARGIN_PROPERTY: Record<Side, string> = {
  top: 'margin-bottom',
  bottom: 'margin-top',
  left: 'margin-right',
  right: 'margin-left',
};

type Host = ReactiveControllerHost & HTMLElement;

export class PositionerController implements ReactiveController {
  readonly #options: PositionerOptions;
  #mode: 'css' | 'js' | undefined;
  #cleanup: (() => void) | undefined;
  /** Bumped by every start/stop, so a stale lazy import cannot start positioning. */
  #generation = 0;

  constructor(host: Host, options: PositionerOptions) {
    this.#options = options;
    host.addController(this);
  }

  /** The mechanism in use while started: `css`, `js` or `undefined`. */
  get mode(): 'css' | 'js' | undefined {
    return this.#mode;
  }

  /** Starts positioning (call when the floating element opens). */
  async start(): Promise<void> {
    if (isServer) return;
    this.stop();
    const anchor = this.#options.getAnchor();
    const floating = this.#options.getFloating();
    if (!anchor || !floating) return;
    const strategy = this.#options.strategy ?? 'auto';
    const sameScope = anchor.getRootNode() === floating.getRootNode();
    const useCss =
      strategy === 'css' ||
      (strategy === 'auto' &&
        sameScope &&
        this.#options.getDirection?.() !== 'rtl' &&
        supportsAnchorPositioning());
    if (useCss && anchor instanceof HTMLElement) this.#startCss(anchor, floating);
    else await this.#startJs(anchor, floating);
  }

  /** Stops positioning and removes inline styles it added. */
  stop(): void {
    this.#generation += 1;
    this.#cleanup?.();
    this.#cleanup = undefined;
    this.#mode = undefined;
  }

  hostDisconnected(): void {
    this.stop();
  }

  #startCss(anchor: HTMLElement, floating: HTMLElement): void {
    const placement = this.#options.placement ?? 'bottom';
    const side = placement.split('-')[0] as Side;
    anchorCounter += 1;
    const name = `--und-anchor-${anchorCounter}`;
    anchor.style.setProperty('anchor-name', name);
    floating.style.setProperty('position', 'fixed');
    floating.style.setProperty('inset', 'auto');
    floating.style.setProperty('position-anchor', name);
    floating.style.setProperty('position-area', toPositionArea(placement));
    floating.style.setProperty('position-try-fallbacks', 'flip-block, flip-inline');
    // Take the side with the most room: when the box fits on neither side,
    // the default order keeps the first (possibly off-screen) position. The
    // components cap their own block size to the viewport and scroll inside.
    floating.style.setProperty('position-try-order', 'most-block-size');
    floating.style.setProperty(MARGIN_PROPERTY[side], `${this.#options.offset ?? 8}px`);
    this.#mode = 'css';
    void this.#verifyCss(anchor, floating);
    this.#cleanup = () => {
      anchor.style.removeProperty('anchor-name');
      for (const property of [
        'position',
        'inset',
        'position-anchor',
        'position-area',
        'position-try-fallbacks',
        'position-try-order',
        MARGIN_PROPERTY[side],
      ]) {
        floating.style.removeProperty(property);
      }
    };
  }

  /**
   * When the box fits on neither side, CSS anchor positioning keeps an
   * overflowing position. Detect that once laid out and hand over to Floating
   * UI, which also shrinks the box into the free space (loaded only then).
   */
  async #verifyCss(anchor: HTMLElement, floating: HTMLElement): Promise<void> {
    const generation = this.#generation;
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    if (generation !== this.#generation) return;
    const rect = floating.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    const { clientWidth, clientHeight } = document.documentElement;
    if (
      rect.top >= -1 &&
      rect.left >= -1 &&
      rect.bottom <= clientHeight + 1 &&
      rect.right <= clientWidth + 1
    )
      return;
    this.stop();
    await this.#startJs(anchor, floating);
  }

  async #startJs(anchor: Element, floating: HTMLElement): Promise<void> {
    const generation = this.#generation;
    const { autoUpdate, computePosition, flip, offset, shift, size } =
      await import('@floating-ui/dom');
    // stop() (or a newer start()) ran while the module loaded.
    if (generation !== this.#generation) return;
    const placement = this.#options.placement ?? 'bottom';
    floating.style.setProperty('position', 'fixed');
    const update = (): void => {
      void computePosition(anchor, floating, {
        placement,
        strategy: 'fixed',
        middleware: [
          offset(this.#options.offset ?? 8),
          flip(),
          size({
            padding: 8,
            apply: ({ availableHeight }) =>
              floating.style.setProperty('max-block-size', `${Math.max(0, availableHeight)}px`),
          }),
          shift({ padding: 8 }),
        ],
      }).then(({ x, y }) => {
        floating.style.setProperty('left', `${x}px`);
        floating.style.setProperty('top', `${y}px`);
      });
    };
    const stopAutoUpdate = autoUpdate(anchor, floating, update);
    this.#mode = 'js';
    this.#cleanup = () => {
      stopAutoUpdate();
      for (const property of ['position', 'left', 'top', 'max-block-size'])
        floating.style.removeProperty(property);
    };
  }
}
