/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { RovingTabindexController } from '../../controllers/roving-tabindex.js';
import { isServer } from '../../utils/ssr-safe.js';

export type ToolbarOrientation = 'horizontal' | 'vertical';

/** Controls the toolbar manages: buttons, links, and form controls. */
const ITEMS = [
  'und-button',
  'und-icon-button',
  'button',
  'a[href]',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  '[role="button"]:not(und-button, und-icon-button, button)',
  '[data-und-toolbar-item]',
].join(',');

/** Controls that use the arrow keys themselves: the toolbar leaves their keys alone. */
const EDITABLE =
  'textarea, select, input:not([type="button"], [type="checkbox"], [type="radio"], [type="submit"], [type="reset"], [type="image"], [type="file"], [type="range"], [type="color"]), [contenteditable]:not([contenteditable="false"])';

export const toolbarStyles = css`
  @layer und.components {
    :host {
      --_h: 2rem;

      box-sizing: border-box;
      display: flex;
      flex-flow: row wrap;
      gap: var(--und-toolbar-gap, var(--und-space-1, 0.25rem));
      align-items: center;
      min-block-size: calc(var(--_h) + 2 * var(--und-space-2, 0.5rem));
      padding: var(--und-toolbar-padding, var(--und-space-2, 0.5rem) var(--und-space-3, 0.75rem));
      border: var(--und-toolbar-border-width, 0) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-toolbar-radius, 0);
      background: var(--und-toolbar-bg, transparent);
      color: var(--und-fg-default, #23252c);
    }

    :host([size='sm']) {
      --_h: 1.75rem;
    }

    :host([size='lg']) {
      --_h: 2.25rem;
    }

    :host([variant='muted']) {
      background: var(--und-toolbar-bg, var(--und-bg-canvas, #f1f1f1));
    }

    :host([dividers~='top']) {
      border-block-start: 1px solid color-mix(in srgb, var(--und-fg-default, #000) 8%, transparent);
    }

    :host([dividers~='bottom']) {
      border-block-end: 1px solid color-mix(in srgb, var(--und-fg-default, #000) 8%, transparent);
    }

    .start,
    .center,
    .end {
      display: flex;
      gap: var(--und-toolbar-gap, var(--und-space-1, 0.25rem));
      align-items: center;
      min-inline-size: 0;
    }

    .end {
      margin-inline-start: auto;
    }

    :host([has-center]) .start,
    :host([has-center]) .end {
      flex: 1 1 0;
    }

    :host([has-center]) .end {
      justify-content: flex-end;
    }

    :host([has-center]) .center {
      flex: none;
      justify-content: center;
    }

    .start:not(:has(::slotted(*))),
    .center:not(:has(::slotted(*))),
    .end:not(:has(::slotted(*))) {
      display: none;
    }

    :host([orientation='vertical']) {
      flex-direction: column;
      align-items: stretch;
      inline-size: max-content;
    }

    :host([hidden]) {
      display: none;
    }

    ::slotted(und-divider) {
      align-self: stretch;
      margin: 0;
    }

    @media (forced-colors: active) {
      :host {
        border-color: CanvasText;
      }
    }
  }
`;

/**
 * A toolbar following the APG toolbar pattern: a container of controls
 * (buttons, toggle button groups, links, selects, inputs) that is one tab
 * stop. Arrow keys move between the controls (mirrored in RTL for the
 * horizontal layout), Home and End jump to the ends, and Tab leaves the
 * toolbar and returns to the control that was focused last. Controls inside
 * `und-toggle-button-group` and `und-button-group` take part, and arrow keys
 * pressed inside text inputs, selects and textareas are left to them.
 *
 * @summary A single tab stop with arrow-key navigation across its controls.
 * @tag und-toolbar
 *
 * @slot - The controls and `und-divider` separators.
 * @slot start - Content at the start edge (a heading, a back button).
 * @slot center - Content in the middle.
 * @slot end - Content at the end edge (actions).
 *
 * @cssprop [--und-toolbar-gap] - Gap between controls.
 * @cssprop [--und-toolbar-padding] - Inner padding.
 * @cssprop [--und-toolbar-radius] - Corner radius (square by default).
 * @cssprop [--und-toolbar-border-width] - Border width (default `0`).
 * @cssprop [--und-toolbar-bg] - Background (default transparent).
 */
export class UndToolbar extends UndElement {
  static override tagName = 'und-toolbar';
  static override styles = toolbarStyles;

  static override properties = {
    label: {},
    orientation: { reflect: true },
    size: { reflect: true },
    variant: { reflect: true },
    dividers: { reflect: true },
  };

  /**
   * Height of the bar and of its controls: `sm`, `md` (default) or `lg`.
   * Give the controls the same `size`.
   * @attr size
   */
  declare size: 'sm' | 'md' | 'lg';

  /**
   * `muted` fills the bar with the canvas colour.
   * @attr variant
   */
  declare variant: 'default' | 'muted';

  /**
   * Space-separated edges that get a divider line: `top`, `bottom`.
   * @attr dividers
   */
  declare dividers: string | undefined;

  /**
   * Accessible name of the toolbar (`aria-label`). Required when a page has
   * more than one toolbar.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Layout and arrow-key axis.
   * @attr orientation
   */
  declare orientation: ToolbarOrientation;

  readonly #dir = new LocaleDirController(this);
  /** True while the current keydown comes from a control that uses the arrow keys. */
  #foreignKey = false;
  #observer: MutationObserver | undefined;
  #roving: RovingTabindexController;

  constructor() {
    super();
    this.orientation = 'horizontal';
    this.size = 'md';
    this.variant = 'default';
    // Registered before the roving controller's listener, so it runs first.
    this.addEventListener('keydown', this.#onKeydown);
    this.#roving = new RovingTabindexController(this, {
      getItems: () => (this.#foreignKey ? [] : this.items),
      orientation: 'both',
      getDirection: () => this.#dir.dir,
    });
  }

  /** The controls the toolbar manages, in DOM order. */
  get items(): HTMLElement[] {
    if (isServer) return [];
    return [...this.querySelectorAll<HTMLElement>(ITEMS)].filter(
      (item) => !item.closest('[hidden], [inert]') && item.getAttribute('aria-hidden') !== 'true',
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    if (!this.hasAttribute('role')) this.setAttribute('role', 'toolbar');
    this.#observer ??= new MutationObserver(() => this.#roving.sync());
    this.#observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['disabled', 'hidden', 'aria-disabled'],
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (this.label) this.setAttribute('aria-label', this.label);
    else if (changed.has('label') && changed.get('label') !== undefined) {
      this.removeAttribute('aria-label');
    }
    if (this.orientation === 'vertical') this.setAttribute('aria-orientation', 'vertical');
    else this.removeAttribute('aria-orientation');
  }

  protected override render(): TemplateResult {
    const sync = (): void => this.#roving.sync();
    return html`<div class="start"><slot name="start" @slotchange=${sync}></slot></div>
      <div class="center">
        <slot
          name="center"
          @slotchange=${(event: Event): void => {
            this.toggleAttribute(
              'has-center',
              (event.target as HTMLSlotElement).assignedNodes().length > 0,
            );
            sync();
          }}
        ></slot>
      </div>
      <slot @slotchange=${sync}></slot>
      <div class="end"><slot name="end" @slotchange=${sync}></slot></div>`;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    const keys =
      this.orientation === 'vertical' ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
    const ours = keys.includes(event.key) || event.key === 'Home' || event.key === 'End';
    const editable = event.target instanceof Element && event.target.matches(EDITABLE);
    // Keys on the other axis, and any of these keys inside an editable control, are not ours.
    this.#foreignKey = !ours || editable;
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-toolbar': UndToolbar;
  }
}
