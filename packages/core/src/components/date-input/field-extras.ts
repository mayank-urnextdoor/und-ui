/**
 * The trailing parts of a date or time field: a clear button and a status icon
 * inside the box (the status message sits in the attached tab under the box).
 * Shared by `und-date-input`, `und-date-range-input` and `und-time-input`.
 */
import {
  createPart,
  createStatusGlyph,
  getFieldStrings,
  syncStatusGlyph,
} from '../form-field/field-helpers.js';

type StatusType = 'error' | 'warning' | 'success';

export interface FieldExtras {
  clear: HTMLButtonElement;
  status: HTMLElement;
  /** Appends both parts to the end of `box`. */
  attach(box: HTMLElement): void;
  /** Shows the clear button when `canClear` and the status icon for `status`. */
  sync(box: HTMLElement | undefined, canClear: boolean, status: StatusType | undefined): void;
}

function clearGlyph(): SVGSVGElement {
  const svg = createStatusGlyph('error');
  svg.replaceChildren();
  for (const d of ['M18 6 6 18', 'm6 6 12 12']) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  svg.dataset['glyph'] = 'clear';
  return svg;
}

export function createFieldExtras(onClear: () => void): FieldExtras {
  const clear = createPart('button', 'und-text-field__clear', 'clear');
  clear.type = 'button';
  clear.hidden = true;
  clear.append(clearGlyph());
  clear.addEventListener('click', onClear);
  const status = createPart('span', 'und-text-field__status-icon', 'status-icon');
  status.hidden = true;
  status.setAttribute('aria-hidden', 'true');
  return {
    clear,
    status,
    attach(box) {
      box.append(clear, status);
    },
    sync(box, canClear, type) {
      for (const name of ['error', 'warning', 'success'] as const) {
        box?.classList.toggle(`und-text-field--${name}`, type === name);
      }
      syncStatusGlyph(status, type);
      const label = getFieldStrings().clear;
      if (clear.getAttribute('aria-label') !== label) clear.setAttribute('aria-label', label);
      clear.hidden = !canClear;
    },
  };
}
