/**
 * Overlay tests run with every motion token at 0ms, so no assertion waits on
 * an animation timeline (which stalls in a loaded browser). Tests about
 * motion call `defaultMotion()` to get the components' own durations back.
 * Tokens are set on the root element and inherit into every shadow root.
 */
const MOTION_TOKENS = [
  '--und-motion-dialog-enter',
  '--und-motion-dialog-exit',
  '--und-motion-scrim',
  '--und-spring-gentle-duration',
  '--und-motion-sheet-exit',
  '--und-motion-menu-enter',
  '--und-motion-menu-exit',
  '--und-motion-tooltip-enter',
  '--und-motion-toast-enter',
  '--und-motion-toast-exit',
];

export function instantMotion(): void {
  for (const token of MOTION_TOKENS) document.documentElement.style.setProperty(token, '0ms');
}

export function defaultMotion(): void {
  for (const token of MOTION_TOKENS) document.documentElement.style.removeProperty(token);
}
