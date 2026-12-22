/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { setAria } from '../../internal/overlay.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';
import { SlotPresenceController } from '../shared/slot-presence.js';

export type ItemAlign = 'center' | 'start' | 'first-line';
export type ItemDensity = 'compact' | 'balanced' | 'spacious';
export type ItemLayout = 'stacked' | 'inline';

/** Roles on which `aria-selected` is valid; anything else gets `aria-current`. */
const SELECTED_ROLES = new Set([
  'option',
  'tab',
  'row',
  'gridcell',
  'columnheader',
  'rowheader',
  'treeitem',
]);

/**
 * The universal row: an optional marker, start content, a label with an
 * optional description, and end content. Use it as the building block of
 * lists, menus, contact rows and notification rows.
 *
 * It is static by default. Set `interactive` and it becomes one button for
 * the whole row (the click event reaches the host); set `href` and it becomes
 * one link. Either way the label and description are the accessible name and
 * the row adds exactly one tab stop. Controls placed in the `start` or `end`
 * slots stay separately clickable. For a row that must carry a widget role
 * (`role="option"`) set the role on the host and leave `interactive` off:
 * the parent widget owns keyboard access.
 *
 * `selected` always draws the selected look; it is exposed as `aria-selected`
 * when the host role allows it and as `aria-current` otherwise.
 *
 * @summary A row of marker, start content, label, description and end content.
 * @tag und-item
 *
 * @slot - The label.
 * @slot description - Secondary text under (or beside) the label.
 * @slot start - Content before the label: an icon, avatar or checkbox.
 * @slot end - Content after the label: a badge, timestamp or action.
 * @slot marker - A list bullet or counter before the start content.
 *
 * @csspart base - The row.
 * @csspart action - The invisible button or link that makes the row clickable.
 * @csspart label - Wraps the label.
 * @csspart description - Wraps the description.
 *
 * @cssprop [--und-item-inset-inline] - Inline padding (8px, 12px when spacious).
 * @cssprop [--und-item-gap] - Gap between the parts.
 * @cssprop [--und-item-label-color] - Label color.
 * @cssprop [--und-item-description-color] - Description color.
 * @cssprop [--und-item-radius] - Corner radius of the row.
 *
 * @cssstate selected - The row is selected.
 * @cssstate interactive - The row is a button or link.
 */
export class UndItem extends UndElement {
  static override tagName = 'und-item';

  static override properties = {
    align: { reflect: true },
    density: { reflect: true },
    layout: { reflect: true },
    labelLines: { type: Number, attribute: 'label-lines' },
    descriptionLines: { type: Number, attribute: 'description-lines' },
    interactive: { type: Boolean, reflect: true },
    href: {},
    target: {},
    rel: {},
    highlighted: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_inset: var(--und-item-inset-inline, var(--und-space-2, 0.5rem));
        --_gap: var(--und-item-gap, var(--und-space-2, 0.5rem));

        display: block;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      :host([density='spacious']) {
        --_inset: var(--und-item-inset-inline, var(--und-space-3, 0.75rem));
      }

      .base {
        position: relative;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: var(--_gap);
        padding-inline: var(--_inset);
        padding-block: var(--und-space-2, 0.5rem);
        border-radius: var(--und-item-radius, var(--und-radius-control, 6px));
        text-align: start;
        transition: background-color var(--und-motion-hover, 95ms)
          var(--und-motion-ease-enter, cubic-bezier(0.24, 1, 0.4, 1));
        color: var(--und-fg-default, #1c2024);
      }

      :host([density='compact']) .base {
        padding-block: var(--und-space-1, 0.25rem);
      }

      :host([density='spacious']) .base {
        padding-block: var(--und-space-3, 0.75rem);
      }

      :host([align='start']) .base {
        align-items: flex-start;
      }

      :host([align='first-line']) .base {
        align-items: baseline;
      }

      .base.interactive {
        cursor: pointer;
      }

      .base.interactive:has(.action:focus-visible) {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: calc(-1 * var(--und-focus-ring-width, 2px));
      }

      @media (hover: hover) {
        .base.interactive:hover:not(.disabled) {
          background-color: var(--und-bg-hover, #0000000d);
        }
      }

      :host([highlighted]) .base {
        background-color: var(--und-bg-hover, #0000000d);
      }

      :host([selected]) .base,
      :host([selected]) .base.interactive:hover:not(.disabled) {
        background-color: var(--und-bg-hover, #0000000d);
      }

      .base.disabled {
        cursor: default;
      }

      .base.disabled .content,
      .base.disabled .start,
      .base.disabled .end,
      .base.disabled .marker {
        opacity: var(--und-disabled-opacity, 0.5);
      }

      .marker,
      .start,
      .end {
        display: flex;
        flex: none;
      }

      .end {
        margin-inline-start: auto;
      }

      .marker[hidden],
      .start[hidden],
      .end[hidden],
      .description[hidden] {
        display: none;
      }

      /* Interactive rows: start and end content stay above the action overlay. */
      .interactive .marker,
      .interactive .start,
      .interactive .end {
        position: relative;
        z-index: 1;
      }

      /* first-line: each slot gets the label's first baseline from a strut. */
      :host([align='first-line']) .start,
      :host([align='first-line']) .end,
      :host([align='first-line']) .marker {
        align-items: center;
      }

      :host([align='first-line']) .start::before,
      :host([align='first-line']) .end::before,
      :host([align='first-line']) .marker::before {
        content: '\\200B';
        inline-size: 0;
        overflow: hidden;
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
      }

      .action {
        all: unset;
        display: contents;
      }

      .content {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-inline-size: 0;
        text-align: start;
        color: inherit;
        text-decoration: none;
        font: inherit;
      }

      .interactive .content {
        cursor: inherit;
      }

      .interactive .content::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }

      :host([layout='inline']) .content {
        flex-direction: row;
        align-items: center;
        column-gap: var(--und-space-1, 0.25rem);
      }

      .label {
        color: var(--und-item-label-color, var(--und-fg-default, #1c2024));
        font-size: var(--und-text-body-md-size, 1rem);
        line-height: var(--und-text-body-md-lh, 1.5);
      }

      :host([layout='inline']) .label {
        flex-shrink: 0;
      }

      .description {
        color: var(--und-item-description-color, var(--und-fg-muted, #60646c));
        font-size: var(--und-text-caption-size, 0.75rem);
        line-height: var(--und-text-caption-lh, 1.6667);
      }

      :host([layout='inline']) .description {
        flex-shrink: 1;
        min-inline-size: 0;
      }

      .single {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .multi {
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
      }

      .label.multi {
        -webkit-line-clamp: var(--und-item-label-lines, 2);
      }

      .description.multi {
        -webkit-line-clamp: var(--und-item-description-lines, 2);
      }

      @media (prefers-reduced-motion: reduce) {
        .base {
          transition-duration: 0s;
        }
      }

      @media (forced-colors: active) {
        :host([selected]) .base,
        :host([selected]) .base.interactive:hover:not(.disabled) {
          background-color: Highlight;
          color: HighlightText;
          forced-color-adjust: none;
        }

        .base.interactive:has(.action:focus-visible) {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Vertical alignment of the start and end slots: `center` on the whole
   * text block, `start` on its top, `first-line` on the label's first line.
   * @attr align
   */
  declare align: ItemAlign;

  /**
   * Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px,
   * and 12px inline).
   * @attr density
   */
  declare density: ItemDensity;

  /**
   * `stacked` puts the description under the label; `inline` keeps both on
   * one line, with the description ellipsizing first.
   * @attr layout
   */
  declare layout: ItemLayout;

  /**
   * Lines before the label truncates with an ellipsis.
   * @attr label-lines
   */
  declare labelLines: number | undefined;

  /**
   * Lines before the description truncates with an ellipsis.
   * @attr description-lines
   */
  declare descriptionLines: number | undefined;

  /**
   * Makes the whole row one button. Listen for `click` on the element.
   * Ignored with `href`.
   * @attr interactive
   */
  declare interactive: boolean;

  /**
   * Makes the whole row one link. Only http(s), mailto, tel and relative URLs
   * are linked.
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target. Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship.
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Draws the hover or keyboard-focus look (for a parent that drives
   * highlight, such as a listbox).
   * @attr highlighted
   */
  declare highlighted: boolean;

  /**
   * Draws the selected look and exposes the state to assistive technology.
   * @attr selected
   */
  declare selected: boolean;

  /**
   * Disabled. An interactive row stays focusable but cannot activate.
   * @attr disabled
   */
  declare disabled: boolean;

  readonly #presence = new SlotPresenceController(this);
  #ownsCurrent = false;

  constructor() {
    super();
    this.align = 'center';
    this.density = 'balanced';
    this.layout = 'stacked';
    this.interactive = false;
    this.highlighted = false;
    this.selected = false;
    this.disabled = false;
    if (!isServer) this.addEventListener('click', this.#guardDisabled, true);
  }

  #guardDisabled = (event: Event): void => {
    if (this.disabled && this.#isAction) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  get #isAction(): boolean {
    return this.interactive || this.href !== undefined;
  }

  protected override updated(): void {
    // Without an action element the state sits on the host; with one, on the
    // element that takes focus (see render).
    const role = this.getAttribute('role') ?? '';
    if (SELECTED_ROLES.has(role)) {
      setAria(this, 'aria-selected', this.selected ? 'true' : 'false');
      if (this.#ownsCurrent) setAria(this, 'aria-current', null);
      this.#ownsCurrent = false;
    } else {
      setAria(this, 'aria-selected', null);
      const wanted = !this.#isAction && this.selected;
      // An author-set aria-current always wins.
      if (!this.hasAttribute('aria-current') || this.#ownsCurrent) {
        setAria(this, 'aria-current', wanted ? 'true' : null);
        this.#ownsCurrent = wanted;
      }
    }
    setAria(this, 'aria-disabled', this.disabled && !this.#isAction ? 'true' : null);
    if (this.labelLines) this.style.setProperty('--und-item-label-lines', String(this.labelLines));
    else this.style.removeProperty('--und-item-label-lines');
    if (this.descriptionLines) {
      this.style.setProperty('--und-item-description-lines', String(this.descriptionLines));
    } else this.style.removeProperty('--und-item-description-lines');
    this.setCustomState('selected', this.selected);
    this.setCustomState('interactive', this.#isAction);
  }

  #clamp(lines: number | undefined): string {
    if (!lines) return '';
    return lines === 1 ? 'single' : 'multi';
  }

  #renderContent(): TemplateResult {
    const label = html`<span part="label" class="label ${this.#clamp(this.labelLines)}"
      ><slot></slot
    ></span>`;
    const description = html`<span
      part="description"
      class="description ${this.#clamp(this.descriptionLines)}"
      ?hidden=${!this.#presence.has('description')}
      ><slot name="description" @slotchange=${this.#presence.onSlotChange}></slot
    ></span>`;
    const body = html`<span class="content">${label}${description}</span>`;
    const current =
      this.selected && !SELECTED_ROLES.has(this.getAttribute('role') ?? '') ? 'true' : nothing;
    if (this.href !== undefined) {
      const safe = this.disabled ? undefined : safeHref(this.href);
      const linked = safe !== undefined;
      return html`<a
        part="action"
        class="action"
        href=${linked ? safe : nothing}
        role=${linked ? nothing : 'link'}
        target=${linked && this.target ? this.target : nothing}
        rel=${(linked && linkRel(this.target, this.rel)) || nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        aria-current=${current}
        >${body}</a
      >`;
    }
    if (this.interactive) {
      return html`<button
        part="action"
        class="action"
        type="button"
        aria-disabled=${this.disabled ? 'true' : nothing}
        aria-current=${current}
      >
        ${body}
      </button>`;
    }
    return body;
  }

  protected override render(): TemplateResult {
    const action = this.#isAction;
    return html`<div
      part="base"
      class="base ${action ? 'interactive' : ''} ${this.disabled ? 'disabled' : ''}"
    >
      <span class="marker" ?hidden=${!this.#presence.has('marker')}
        ><slot name="marker" @slotchange=${this.#presence.onSlotChange}></slot
      ></span>
      <span class="start" ?hidden=${!this.#presence.has('start')}
        ><slot name="start" @slotchange=${this.#presence.onSlotChange}></slot
      ></span>
      ${this.#renderContent()}
      <span class="end" ?hidden=${!this.#presence.has('end')}
        ><slot name="end" @slotchange=${this.#presence.onSlotChange}></slot
      ></span>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-item': UndItem;
  }
}
