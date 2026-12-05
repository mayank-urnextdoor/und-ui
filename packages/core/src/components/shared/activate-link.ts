import { linkRel, safeHref } from '../../utils/safe-url.js';

/**
 * Follows `href` the way a click on an anchor would, for rows that carry a
 * widget role (menu item, option) and therefore cannot contain a real link.
 * The URL goes through the allowlist; a modified click keeps its meaning
 * (new tab, new window) because its modifier keys are forwarded.
 */
export function activateLink(
  href: string | undefined,
  target: string | undefined,
  rel: string | undefined,
  source?: MouseEvent | KeyboardEvent,
): boolean {
  const safe = safeHref(href);
  if (safe === undefined) return false;
  const anchor = document.createElement('a');
  anchor.href = safe;
  if (target) anchor.target = target;
  const relation = linkRel(target, rel);
  if (relation) anchor.rel = relation;
  anchor.dispatchEvent(
    new MouseEvent('click', {
      bubbles: false,
      cancelable: true,
      ctrlKey: source?.ctrlKey ?? false,
      metaKey: source?.metaKey ?? false,
      shiftKey: source?.shiftKey ?? false,
      altKey: source?.altKey ?? false,
    }),
  );
  return true;
}
