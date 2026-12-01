import type { Insets } from 'react-native';

/**
 * Hit slop that grows a visual box of `width` x `height` to at least `minTarget` on each axis.
 * Components lay out at the minimum target instead where they can; this is for compact visuals
 * placed inline (for example a link-style button inside text).
 */
export function hitSlopFor(width: number, height: number, minTarget: number): Insets {
  const x = Math.max(0, (minTarget - width) / 2);
  const y = Math.max(0, (minTarget - height) / 2);
  return { top: y, bottom: y, left: x, right: x };
}
