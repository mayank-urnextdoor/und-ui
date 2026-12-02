/**
 * The Floating UI half of `PositionerController`, imported lazily (with
 * `@floating-ui/dom`) only when CSS anchor positioning is unavailable or
 * leaves the box overflowing, so the shared runtime carries none of it.
 */
import { autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
import type { PositionerOptions } from './positioner.js';

/**
 * Positions `floating` next to `anchor` until the returned cleanup runs.
 * `isCurrent()` turns false once the controller stopped or restarted.
 */
export function startFloating(
  anchor: Element,
  floating: HTMLElement,
  options: PositionerOptions,
  isCurrent: () => boolean,
): () => void {
  const placement = options.placement ?? 'bottom';
  floating.style.setProperty('position', 'fixed');
  const gap = (options.offset ?? 8) + 8;
  const compute = () =>
    computePosition(anchor, floating, {
      placement,
      strategy: 'fixed',
      middleware: [offset(options.offset ?? 8), flip(), shift({ padding: 8 })],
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
    if (!isCurrent()) return;
    floating.style.setProperty('left', `${x}px`);
    floating.style.setProperty('top', `${y}px`);
  };
  const stopAutoUpdate = autoUpdate(anchor, floating, () => void update());
  return () => {
    stopAutoUpdate();
    for (const property of ['position', 'left', 'top', 'max-block-size'])
      floating.style.removeProperty(property);
  };
}
