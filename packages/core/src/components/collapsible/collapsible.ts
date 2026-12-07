import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { collapsibleLightStyles, collapsibleStyles } from './collapsible.styles.js';

export interface CollapsibleToggleDetail {
  open: boolean;
}

/**
 * A single disclosure on a native `<details>` and `<summary>`, so it works
 * before JavaScript loads and is found by find-in-page. It is the one-item
 * sibling of `und-accordion` and shares its styles and custom properties.
 * `open` stays in sync with the `details` in both directions.
 *
 * @summary One show/hide section built on details and summary.
 * @tag und-collapsible
 *
 * @slot - One `<details>` element that starts with a `<summary>`.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-toggle - The section opened or closed.
 *
 * @cssprop [--und-accordion-trigger-height] - Minimum block size of the header.
 * @cssprop [--und-accordion-font-weight] - Font weight of the header.
 * @cssprop [--und-accordion-font-size] - Font size of the header (17px by default).
 * @cssprop [--und-accordion-line-height] - Line height of the header (unitless).
 */
export class UndCollapsible extends UndElement {
  static override tagName = 'und-collapsible';
  static override styles = collapsibleStyles;

  static override properties = {
    open: { type: Boolean, reflect: true },
  };

  /**
   * Whether the content is shown.
   * @attr open
   */
  declare open: boolean;

  constructor() {
    super();
    this.open = false;
    // `toggle` does not bubble: capture it from the light DOM child.
    this.addEventListener('toggle', this.#onToggle, true);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, collapsibleLightStyles);
  }

  /** The `<details>` child. */
  get details(): HTMLDetailsElement | null {
    if (isServer) return null;
    return this.querySelector<HTMLDetailsElement>(':scope > details');
  }

  /** Opens the section. */
  show(): void {
    this.open = true;
  }

  /** Closes the section. */
  hide(): void {
    this.open = false;
  }

  /** Toggles the section. */
  toggle(): void {
    this.open = !this.open;
  }

  #synced = false;
  #announced = false;

  #onToggle = (event: Event): void => {
    const details = this.details;
    if (event.target !== details || !details) return;
    this.open = details.open;
    if (details.open === this.#announced) return;
    this.#announced = details.open;
    this.emit<CollapsibleToggleDetail>('und-toggle', { open: details.open });
  };

  /** The first details found: an initial `open` on it wins when the host has none. */
  #adopt = (): void => {
    const details = this.details;
    if (!details || this.#synced) return;
    this.#synced = true;
    if (details.open && !this.open) this.open = true;
    this.#announced = this.open;
  };

  #sync = (): void => {
    this.#adopt();
    const details = this.details;
    if (details && details.open !== this.open) details.open = this.open;
  };

  protected override willUpdate(): void {
    this.#adopt();
  }

  protected override updated(): void {
    this.#sync();
  }

  protected override render(): TemplateResult {
    return html`<slot @slotchange=${this.#sync}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-collapsible': UndCollapsible;
  }
}
