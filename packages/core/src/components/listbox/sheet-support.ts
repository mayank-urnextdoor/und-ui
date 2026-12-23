/**
 * The bottom-sheet presentation shared by the select-like fields and the
 * menus. Kept apart from the field extras so a menu loads only this.
 */

/**
 * Where the choices open: `popover` (anchored to the trigger), `bottom-sheet`
 * (always a sheet from the bottom edge) or `adaptive` (a sheet on a narrow
 * screen with a coarse pointer, a popover elsewhere).
 */
export type SelectPresentation = 'popover' | 'bottom-sheet' | 'adaptive';

/**
 * Loads `und-bottom-sheet` for the sheet presentation. The element entries
 * (`select.js`, `multi-select.js`, `complex-select.js`, `menu.js`) set it to
 * a dynamic import, so the sheet loads only when a sheet first opens.
 */
export const sheetSupport: { load: (() => Promise<unknown>) | undefined } = { load: undefined };

/** The media query of the `adaptive` presentation. */
export const SHEET_QUERY = '(pointer: coarse) and (max-width: 40rem)';

/** True when `presentation` resolves to a bottom sheet right now. */
export function usesSheet(presentation: SelectPresentation | undefined): boolean {
  if (presentation === 'bottom-sheet') return true;
  if (presentation !== 'adaptive' || typeof matchMedia !== 'function') return false;
  return matchMedia(SHEET_QUERY).matches;
}

/** Makes sure `und-bottom-sheet` is defined before a sheet renders. */
export async function ensureSheet(): Promise<void> {
  if (typeof customElements === 'undefined' || customElements.get('und-bottom-sheet')) return;
  await sheetSupport.load?.();
}
