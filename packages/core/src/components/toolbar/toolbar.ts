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
      box-sizing: border-box;
      display: flex;
      flex-flow: row wrap;
      gap: var(--und-toolbar-gap, var(--und-space-1, 0.25rem));
      align-items: center;
      padding: var(--und-toolbar-padding, 0);
      border: var(--und-toolbar-border-width, 0) solid var(--und-border-subtle, #d6d8dd);
      border-radius: var(--und-toolbar-radius, var(--und-radius-element, 0.5rem));
      background: var(--und-toolbar-bg, transparent);
      color: var(--und-fg-default, #23252c);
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
 *
 * @cssprop [--und-toolbar-gap] - Gap between controls.
 * @cssprop [--und-toolbar-padding] - Inner padding.
 * @cssprop [--und-toolbar-radius] - Corner radius.
 * @cssprop [--und-toolbar-border-width] - Border width (default `0`).
 * @cssprop [--und-toolbar-bg] - Background (default transparent).
 */
export class UndToolbar extends UndElement {
  static override tagName = 'und-toolbar';
  static override styles = toolbarStyles;

  static override properties = {
    label: {},
    orientation: { reflect: true },
  };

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
    return html`<slot @slotchange=${(): void => this.#roving.sync()}></slot>`;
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
