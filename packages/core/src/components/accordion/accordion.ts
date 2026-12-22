import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { isServer } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { accordionLightStyles, accordionStyles } from './accordion.styles.js';

export type AccordionType = 'single' | 'multiple';
export type AccordionVariant = 'divided' | 'card';

const NAVIGATION_KEYS = new Set(['ArrowDown', 'ArrowUp', 'Home', 'End']);

/**
 * An accordion built on native `<details>` and `<summary>` children, so it
 * works before JavaScript loads, is found by find-in-page, and keeps native
 * disclosure semantics. `type="single"` gives every item the same `name`
 * (the native exclusive accordion) and closes siblings in engines without
 * it. Up and Down move between headers, Home and End jump to the ends.
 *
 * @summary Stacked headers that show and hide sections of content.
 * @tag und-accordion
 *
 * @slot - `<details>` elements, each starting with a `<summary>`.
 *
 * @cssprop [--und-accordion-trigger-height] - Minimum block size of a header.
 * @cssprop [--und-accordion-font-weight] - Font weight of headers.
 * @cssprop [--und-accordion-font-size] - Font size of headers (17px by default).
 * @cssprop [--und-accordion-line-height] - Line height of headers (unitless).
 * @cssprop [--und-accordion-panel-padding] - Space below open content (divided rows).
 */
export class UndAccordion extends UndElement {
  static override tagName = 'und-accordion';
  static override styles = accordionStyles;

  static override properties = {
    type: { reflect: true },
    variant: { reflect: true },
    density: { reflect: true },
  };

  /**
   * `single` keeps at most one item open; `multiple` lets items open
   * independently.
   * @attr type
   */
  declare type: AccordionType;

  /**
   * `divided` separates items with hairlines; `card` draws every item as its
   * own card, 8px apart.
   * @attr variant
   */
  declare variant: AccordionVariant;

  /**
   * Header spacing of divided rows: `compact` (4px), `balanced` (8px, the
   * default) or `spacious` (12px), as Astryx CollapsibleGroup density.
   * @attr density
   */
  declare density: 'compact' | 'balanced' | 'spacious' | undefined;

  readonly #name = createId('und-accordion');

  constructor() {
    super();
    this.type = 'multiple';
    this.variant = 'divided';
    // Fallback for engines without `<details name>` exclusivity. `toggle`
    // does not bubble, so listen in the capture phase.
    if (!isServer && !('name' in HTMLDetailsElement.prototype)) {
      this.addEventListener('toggle', this.#onToggle, true);
    }
    this.addEventListener('keydown', this.#onKeydown);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, accordionLightStyles);
  }

  #items(): HTMLDetailsElement[] {
    return [...this.children].filter((el): el is HTMLDetailsElement => el.localName === 'details');
  }

  #sync = (): void => {
    let seenOpen = false;
    for (const details of this.#items()) {
      const name = details.getAttribute('name');
      if (this.type === 'single') {
        if (!name) details.setAttribute('name', this.#name);
        if (details.open && seenOpen) details.open = false;
        seenOpen ||= details.open;
      } else if (name === this.#name) {
        details.removeAttribute('name');
      }
    }
  };

  #onToggle = (event: Event): void => {
    const target = event.target as HTMLDetailsElement;
    if (this.type !== 'single' || target.parentElement !== this || !target.open) return;
    for (const details of this.#items()) if (details !== target) details.open = false;
  };

  #onKeydown = (event: KeyboardEvent): void => {
    if (!NAVIGATION_KEYS.has(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    const summaries = this.#items()
      .map((details) => details.querySelector<HTMLElement>(':scope > summary'))
      .filter((summary): summary is HTMLElement => summary !== null);
    const index = summaries.indexOf(event.target as HTMLElement);
    if (index === -1) return;
    const last = summaries.length - 1;
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? last
          : event.key === 'ArrowDown'
            ? (index + 1) % summaries.length
            : (index - 1 + summaries.length) % summaries.length;
    event.preventDefault();
    summaries[next]?.focus();
  };

  protected override updated(): void {
    this.#sync();
  }

  protected override render(): TemplateResult {
    return html`<slot @slotchange=${this.#sync}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-accordion': UndAccordion;
  }
}
