/* Touch press model after Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */

/**
 * One document-level controller for the touch press state. Elements opt in
 * with `data-und-pressable` on the part that paints the press; while a touch
 * is down the controller sets `data-und-press="on"` on it, and
 * `data-und-press="fading"` for the release. A scroll that takes the touch
 * fires `pointercancel`, which clears the press with no fade. CSS paints the
 * overlay (`:active` still serves a mouse on a fine pointer). Installed by the
 * first pressable to connect, removed by the last to disconnect.
 */
const ATTR = 'data-und-press';
const MARK = 'data-und-pressable';
const FADE_MS = 160;

let users = 0;
let current: Element | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

function clear(): void {
  clearTimeout(timer);
  current?.removeAttribute(ATTR);
  current = undefined;
}

function down(event: PointerEvent): void {
  if (event.pointerType !== 'touch') return;
  clear();
  const target = event
    .composedPath()
    .find((node): node is Element => node instanceof Element && node.hasAttribute(MARK));
  if (!target || target.matches(':disabled, [aria-disabled="true"]')) return;
  current = target;
  target.setAttribute(ATTR, 'on');
}

function up(): void {
  const target = current;
  if (!target) return;
  target.setAttribute(ATTR, 'fading');
  timer = setTimeout(() => {
    if (current === target) clear();
  }, FADE_MS);
}

/** Registers a pressable. Returns the function that unregisters it. */
export function installPressFeedback(): () => void {
  if (users++ === 0) {
    document.addEventListener('pointerdown', down, { capture: true, passive: true });
    document.addEventListener('pointerup', up, { capture: true, passive: true });
    document.addEventListener('pointercancel', clear, { capture: true, passive: true });
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--users === 0) {
      document.removeEventListener('pointerdown', down, { capture: true });
      document.removeEventListener('pointerup', up, { capture: true });
      document.removeEventListener('pointercancel', clear, { capture: true });
      clear();
    }
  };
}
