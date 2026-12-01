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

  #startCss(anchor: HTMLElement, floating: HTMLElement, verify = true): void {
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
    floating.style.setProperty(MARGIN_PROPERTY[side], `${this.#options.offset ?? 8}px`);
    this.#mode = 'css';
    const stopVerify = verify ? this.#verifyCss(anchor, floating) : undefined;
    this.#cleanup = () => {
      stopVerify?.();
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

  /**
   * When the box fits on neither side, CSS anchor positioning keeps an
   * overflowing position. Detect that once laid out and hand over to Floating
   * UI, which also shrinks the box into the free space (loaded only then).
   */
  #verifyCss(anchor: HTMLElement, floating: HTMLElement): () => void {
    const generation = this.#generation;
    // Observe instead of checking once: the box may only get a size after
    // start() (the popover opens next), and WebKit lays anchored boxes out late.
    let done = false;
    const observer = new ResizeObserver(() => {
      const { top, bottom, height } = floating.getBoundingClientRect();
      if (done || generation !== this.#generation || !height) return;
      if (top >= -1 && bottom <= document.documentElement.clientHeight + 1) return;
      done = true;
      this.stop();
      this.#startJs(anchor, floating).catch(() => {
        // Floating UI failed to load: keep CSS anchoring, as it was.
        if (this.#mode === undefined) this.#startCss(anchor, floating, false);
      });
    });
    observer.observe(floating);
    return () => observer.disconnect();
  }

  async #startJs(anchor: Element, floating: HTMLElement): Promise<void> {
    const generation = this.#generation;
    const { autoUpdate, computePosition, flip, offset, shift } = await import('@floating-ui/dom');
    // stop() (or a newer start()) ran while the module loaded.
    if (generation !== this.#generation) return;
    const placement = this.#options.placement ?? 'bottom';
    floating.style.setProperty('position', 'fixed');
    const gap = (this.#options.offset ?? 8) + 8;
    const compute = () =>
      computePosition(anchor, floating, {
        placement,
        strategy: 'fixed',
        middleware: [offset(this.#options.offset ?? 8), flip(), shift({ padding: 8 })],
      });
    const update = async (): Promise<void> => {
      // Pick the side, shrink the box into its free space, then place the
      // final size (a box placed above is offset by its height).
      const side = (await compute()).placement;
      const { top, bottom } = anchor.getBoundingClientRect();
      const height = document.documentElement.clientHeight;
      const room = side.startsWith('top')
        ? top - gap
        : side.startsWith('b')
          ? height - bottom - gap
          : height - 16;
      floating.style.setProperty('max-block-size', `${Math.max(0, room)}px`);
      const { x, y } = await compute();
      if (generation !== this.#generation) return;
      floating.style.setProperty('left', `${x}px`);
      floating.style.setProperty('top', `${y}px`);
    };
    const stopAutoUpdate = autoUpdate(anchor, floating, () => void update());
    this.#mode = 'js';
    this.#cleanup = () => {
      stopAutoUpdate();
      for (const property of ['position', 'left', 'top', 'max-block-size'])
        floating.style.removeProperty(property);
    };
  }
}
