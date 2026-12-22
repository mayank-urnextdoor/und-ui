/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * Field extras shared by the select-like triggers (`und-select`,
 * `und-multi-select`): the `ghost` variant, a hidden label, the optional
 * marker, a non-blocking status (`warning` / `success`) with its icon and
 * message, and the clear button.
 */
import { css, html, nothing, svg, type TemplateResult } from 'lit';
import {
  renderError,
  type FieldStatusType,
  type FieldStatusVariant,
} from '../form-field/field-helpers.js';
import { syncHostParts, type HostFieldParts, type HostFieldState } from '../shared/field-parts.js';
import { CLOSE_GLYPH, strokeIcon } from '../shared/status-icons.js';

export type SelectVariant = 'default' | 'ghost';
/**
 * Where the choices open: `popover` (anchored to the trigger), `bottom-sheet`
 * (always a sheet from the bottom edge) or `adaptive` (a sheet on a narrow
 * screen with a coarse pointer, a popover elsewhere).
 */
export type SelectPresentation = 'popover' | 'bottom-sheet' | 'adaptive';

/**
 * Loads `und-bottom-sheet` for the sheet presentation. The element entries
 * (`select.js`, `multi-select.js`, `complex-select.js`) set it to a dynamic
 * import, so the sheet loads only when a sheet first opens.
 */
export const sheetSupport: { load: (() => Promise<unknown>) | undefined } = { load: undefined };

/** True when `presentation` resolves to a bottom sheet right now. */
export function usesSheet(presentation: SelectPresentation | undefined): boolean {
  if (presentation === 'bottom-sheet') return true;
  if (presentation !== 'adaptive' || typeof matchMedia !== 'function') return false;
  return matchMedia('(pointer: coarse) and (max-width: 40rem)').matches;
}

/** Makes sure `und-bottom-sheet` is defined before a sheet renders. */
export async function ensureSheet(): Promise<void> {
  if (typeof customElements === 'undefined' || customElements.get('und-bottom-sheet')) return;
  await sheetSupport.load?.();
}
/** `tooltip` shows only the status icon; its message is the icon's tooltip and the description. */
export type SelectStatusVariant = FieldStatusVariant | 'tooltip';

/** Lit property declarations for the extras. */
export const fieldExtraProperties = {
  variant: { reflect: true },
  labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
  optional: { type: Boolean, reflect: true },
  status: { reflect: true },
  statusMessage: { attribute: 'status-message' },
  statusVariant: { attribute: 'status-variant', reflect: true },
} as const;

const STATUS_GLYPHS: Record<FieldStatusType, ReturnType<typeof svg>> = {
  error: svg`<circle cx="12" cy="12" r="9.5"/><path d="m15 9-6 6M9 9l6 6"/>`,
  warning: svg`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>`,
  success: svg`<circle cx="12" cy="12" r="9.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
};

/** The status shown: an error wins, then a valid `status` value. */
export function shownStatus(
  error: string,
  status: string | undefined,
): FieldStatusType | undefined {
  if (error) return 'error';
  return status === 'warning' || status === 'success' || status === 'error' ? status : undefined;
}

/** The status icon drawn at the end of the trigger (decorative). */
export function renderStatusIcon(
  type: FieldStatusType | undefined,
  tooltip: string,
): TemplateResult | typeof nothing {
  if (!type) return nothing;
  return html`<span
    part="status-icon"
    class="status-icon"
    data-status=${type}
    title=${tooltip || nothing}
    aria-hidden="true"
    >${strokeIcon(STATUS_GLYPHS[type])}</span
  >`;
}

/** The clear button (a real button, outside the combobox's tab order). */
export function renderClearButton(label: string, onClick: (event: Event) => void): TemplateResult {
  return html`<button
    part="clear"
    class="clear"
    type="button"
    tabindex="-1"
    aria-label=${label}
    @click=${onClick}
    @mousedown=${(event: Event) => event.preventDefault()}
  >
    ${strokeIcon(CLOSE_GLYPH)}
  </button>`;
}

let scratch: HTMLElement | undefined;

/**
 * `syncHostParts` for the label and description only: the error part is
 * written by `syncStatusMessage` (which knows the status type), so the two
 * never fight over its text.
 */
export function syncLabelParts(parts: HostFieldParts, state: Omit<HostFieldState, 'error'>): void {
  scratch ??= document.createElement('p');
  syncHostParts({ ...parts, error: scratch }, { ...state, error: '' });
}

/**
 * Writes the status message into the error part: an error message, else the
 * status message (not shown for the `tooltip` variant).
 */
export function syncStatusMessage(
  parts: HostFieldParts,
  error: string,
  type: FieldStatusType | undefined,
  message: string,
  variant: SelectStatusVariant,
): void {
  const shown = error || (variant === 'tooltip' ? '' : message);
  renderError(
    parts.error,
    shown,
    error ? 'error' : (type ?? 'error'),
    variant === 'detached' ? 'detached' : 'attached',
  );
}

/** Shadow styles for the extras; `.trigger` is the bordered control box. */
export const fieldExtraStyles = css`
  @layer und.components {
    :host {
      isolation: isolate;
    }

    .trigger {
      z-index: 1;
    }

    .trigger[data-status='error'] {
      border-color: var(--und-status-danger-fg, #b81e27);
    }

    .trigger[data-status='warning'] {
      border-color: var(--und-status-warning-fg, #a35200);
    }

    .trigger[data-status='success'] {
      border-color: var(--und-status-success-fg, #18794e);
    }

    .trigger[data-status] .chevron {
      display: none;
    }

    .end {
      position: absolute;
      inset-block-start: 50%;
      inset-inline-end: var(--_pad);
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: center;
      translate: 0 -50%;
    }

    .sheet-list {
      padding-inline: var(--und-space-2, 0.5rem);
      outline: none;
    }

    .sheet-list:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      outline-offset: -2px;
    }

    .end .chevron {
      position: static;
      translate: none;
    }

    .status-icon {
      display: inline-flex;
      color: var(--und-status-danger-fg, #b81e27);
    }

    .status-icon[data-status='warning'] {
      color: var(--und-status-warning-fg, #a35200);
    }

    .status-icon[data-status='success'] {
      color: var(--und-status-success-fg, #18794e);
    }

    .status-icon svg,
    .clear svg {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .clear {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.375rem);
      background: transparent;
      color: var(--und-icon-muted, var(--und-fg-muted, #60646c));
      cursor: pointer;
    }

    .clear:hover {
      color: var(--und-fg-default, #1c2024);
    }

    /* Ghost: a borderless trigger sized to its text, as a ghost button. */
    :host([variant='ghost']) {
      display: inline-flex;
    }

    :host([variant='ghost']) .trigger {
      min-inline-size: 0;
      padding-inline: var(--_pad);
      border-color: transparent;
      background: transparent;
      font-weight: var(--und-text-label-md-weight, 500);
    }

    :host([variant='ghost']) .trigger:hover {
      background: var(--und-bg-hover, #0000000d);
      box-shadow: none;
    }

    :host([variant='ghost']) .value {
      flex: 0 1 auto;
    }

    :host([variant='ghost']) .end {
      position: static;
      translate: none;
      margin-inline-start: var(--und-space-2, 0.5rem);
    }

    :host([variant='ghost']) .chevron {
      position: static;
      translate: none;
    }

    @media (forced-colors: active) {
      .status-icon,
      .clear {
        forced-color-adjust: none;
        color: ButtonText;
      }
    }
  }
`;
