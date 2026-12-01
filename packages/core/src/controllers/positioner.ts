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
   * Text direction. In RTL, `-start`/`-end` alignments on the top and bottom
   * sides follow the inline direction (default `ltr`). Floating UI reads the
   * direction itself, so this only affects CSS anchor positioning.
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

/**
 * Maps a placement to a `position-area` value. In RTL, `start`/`end` on the
 * top and bottom sides swap, so `bottom-start` aligns with the inline start.
 */
export function toPositionArea(placement: Placement, dir: 'ltr' | 'rtl' = 'ltr'): string {
  const [side, align] = placement.split('-') as [Side, 'start' | 'end' | undefined];
  if (!align) return side;
  const flip = dir === 'rtl' && (side === 'top' || side === 'bottom');
  return `${side} ${SPAN[flip ? (align === 'start' ? 'end' : 'start') : align][side]}`;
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
      strategy === 'css' || (strategy === 'auto' && sameScope && supportsAnchorPositioning());
    if (useCss && anchor instanceof HTMLElement) {
      this.#startCss(anchor, floating);
      if (strategy === 'auto') await this.#verifyCss(anchor, floating);
    } else {
      await this.#startJs(anchor, floating);
    }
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

  /**
   * Engines still disagree on parts of anchor positioning (Firefox places
   * spanning `position-area` boxes wrongly inside right-to-left containers).
   * After one frame, a floating box that does not line up with its anchor
   * on the cross axis switches to the Floating UI fallback.
   */
  async #verifyCss(anchor: HTMLElement, floating: HTMLElement): Promise<void> {
    const generation = this.#generation;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (generation !== this.#generation || !floating.isConnected) return;
    const a = anchor.getBoundingClientRect();
    const f = floating.getBoundingClientRect();
    const vertical = /^(top|bottom)/.test(this.#options.placement ?? 'bottom');
    const aligned = vertical
      ? f.left < a.right && f.right > a.left
      : f.top < a.bottom && f.bottom > a.top;
    if (aligned) return;
    this.stop();
    await this.#startJs(anchor, floating);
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
    floating.style.setProperty(
      'position-area',
      toPositionArea(placement, this.#options.getDirection?.()),
    );
    floating.style.setProperty('position-try-fallbacks', 'flip-block, flip-inline');
    floating.style.setProperty(MARGIN_PROPERTY[side], `${this.#options.offset ?? 8}px`);
    this.#mode = 'css';
    this.#cleanup = () => {
      anchor.style.removeProperty('anchor-name');
      for (const property of [
        'position',
        'inset',
        'position-anchor',
        'position-area',
        'position-try-fallbacks',
        MARGIN_PROPERTY[side],
      ]) {
        floating.style.removeProperty(property);
      }
    };
  }

  async #startJs(anchor: Element, floating: HTMLElement): Promise<void> {
    const generation = this.#generation;
    const { autoUpdate, computePosition, flip, offset, shift } = await import('@floating-ui/dom');
    // stop() (or a newer start()) ran while the module loaded.
    if (generation !== this.#generation) return;
    const placement = this.#options.placement ?? 'bottom';
    floating.style.setProperty('position', 'fixed');
    const update = (): void => {
      void computePosition(anchor, floating, {
        placement,
        strategy: 'fixed',
        middleware: [offset(this.#options.offset ?? 8), flip(), shift({ padding: 8 })],
      }).then(({ x, y }) => {
        floating.style.setProperty('left', `${x}px`);
        floating.style.setProperty('top', `${y}px`);
      });
    };
    const stopAutoUpdate = autoUpdate(anchor, floating, update);
    this.#mode = 'js';
    this.#cleanup = () => {
      stopAutoUpdate();
      for (const property of ['position', 'left', 'top']) floating.style.removeProperty(property);
    };
  }
}
