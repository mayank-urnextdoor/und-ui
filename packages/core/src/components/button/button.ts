import { html, nothing, type CSSResultGroup, type PropertyValues, type TemplateResult } from 'lit';
import { installInvokerCommands, setCommandForElement } from '../../utils/invoker-commands.js';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';
import { installPressFeedback } from '../../utils/press-feedback.js';
import { isServer } from '../../utils/ssr-safe.js';
import { buttonStyles } from './button.styles.js';

/** `secondary` is the default (Astryx); `primary` is an alias of `solid`. */
export type ButtonVariant =
  'solid' | 'primary' | 'secondary' | 'destructive' | 'soft' | 'outline' | 'ghost' | 'link';
export type ButtonTone = 'neutral' | 'primary' | 'danger' | 'success' | 'warning';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';
/** Resting shadow depth, for floating buttons. */
export type ButtonElevation = 'none' | 'low' | 'med' | 'high';

/** Detail of `und-pressed-change`. */
export interface PressedChangeDetail {
  pressed: boolean;
}

/**
 * A button with native `<button>` semantics. The real `<button>` lives in the
 * shadow root (focus is delegated to it); the host is form-associated, so
 * `type="submit"` and `type="reset"` act on the owning form through
 * `ElementInternals`. With `href` it renders a native `<a>` instead and has
 * link semantics.
 *
 * @summary Triggers an action, submits a form, or navigates (with `href`).
 * @tag und-button
 *
 * @slot - The button label.
 * @slot start - Content before the label, such as an icon.
 * @slot end - Content after the label, such as an icon.
 *
 * @csspart base - The native `<button>` (or `<a>` in link mode).
 * @csspart spinner - The loading indicator.
 *
 * @fires {CustomEvent<{ pressed: boolean }>} und-pressed-change - A toggle button is about to change its pressed state. Cancelable: `preventDefault()` keeps the current state (controlled mode).
 *
 * @cssprop [--und-button-tone] - Fill color of the tone (solid variant, pressed toggles).
 * @cssprop [--und-button-tone-hover] - Fill color on hover.
 * @cssprop [--und-button-on-tone] - Text color on the fill.
 * @cssprop [--und-button-tone-text] - Text color of the soft, outline, ghost and link variants.
 * @cssprop [--und-button-tone-subtle] - Background of the soft variant and hover of outline/ghost.
 * @cssprop [--und-button-tone-subtle-hover] - Hover background of the soft variant.
 * @cssprop [--und-button-tone-border] - Border color of the outline variant.
 * @cssprop [--und-button-height] - Minimum block size (md).
 * @cssprop [--und-button-padding-inline] - Inline padding (md).
 * @cssprop [--und-button-radius] - Corner radius.
 * @cssprop [--und-button-gap] - Gap between icon slots and label.
 * @cssprop [--und-button-font-size] - Font size (md).
 * @cssprop [--und-button-font-weight] - Font weight.
 * @cssprop [--und-button-icon-size] - Size of slotted icons (sm and md; 1rem).
 * @cssprop [--und-button-icon-size-lg] - Size of slotted icons (lg; 1.25rem).
 */
export class UndButton extends UndElement {
  static override tagName = 'und-button';

  /** Registers the element and the invoker commands fallback where it is needed. */
  static override define(this: typeof UndElement, tagName?: string): void {
    super.define(tagName);
    void installInvokerCommands();
  }
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'control';
  static override styles: CSSResultGroup = buttonStyles;

  static override properties = {
    variant: { reflect: true },
    tone: { reflect: true },
    size: { reflect: true },
    type: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    disabledFocusable: { type: Boolean, reflect: true, attribute: 'disabled-focusable' },
    loading: { type: Boolean, reflect: true },
    loadingLabel: { attribute: 'loading-label' },
    label: {},
    name: { reflect: true },
    value: { reflect: true },
    fullWidth: { type: Boolean, reflect: true, attribute: 'full-width' },
    elevation: { reflect: true },
    iconOnly: { type: Boolean, reflect: true, attribute: 'icon-only' },
    toggle: { type: Boolean, reflect: true },
    pressed: { type: Boolean, reflect: true },
    href: {},
    target: {},
    rel: {},
    download: {},
    command: {},
    commandFor: { attribute: 'commandfor' },
  };

  /**
   * Visual style.
   * @attr variant
   */
  declare variant: ButtonVariant;

  /**
   * Color intent.
   * @attr tone
   */
  declare tone: ButtonTone;

  /**
   * Size of the button.
   * @attr size
   */
  declare size: ButtonSize;

  /**
   * Behaviour inside a form, as on a native button. Ignored in link mode.
   * @attr type
   */
  declare type: ButtonType;

  /**
   * Disables the button. It is removed from the tab order, as natively.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * Blocks activation but keeps the button in the tab order
   * (`aria-disabled="true"`), so it can be found and explain why it is
   * unavailable.
   * @attr disabled-focusable
   */
  declare disabledFocusable: boolean;

  /**
   * Shows a spinner, sets `aria-busy` and blocks activation while keeping
   * focus on the button.
   * @attr loading
   */
  declare loading: boolean;

  /**
   * Text announced through a polite live region when `loading` turns on.
   * @attr loading-label
   */
  declare loadingLabel: string | undefined;

  /**
   * Accessible name for icon-only buttons (forwarded as `aria-label` to the
   * inner control). Prefer visible text when you can.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Name submitted with the form data when this button submits the form.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Value submitted with `name` when this button submits the form.
   * @attr value
   */
  declare value: string | undefined;

  /**
   * Stretches the button to the inline size of its container.
   * @attr full-width
   */
  declare fullWidth: boolean;

  /**
   * Resting elevation for a floating button (such as a floating action
   * button): `low`, `med` or `high` take the matching shadow token. For a
   * floating group, set `elevation` on `und-button-group` instead.
   * @attr elevation
   */
  declare elevation: ButtonElevation | undefined;

  /**
   * Draws an icon-only button: square, no inline padding, the icon at the
   * icon size of the button size. Name it with `label`. (`und-icon-button`
   * is always icon-only.)
   * @attr icon-only
   */
  declare iconOnly: boolean;

  /**
   * Makes it a toggle button: it exposes `aria-pressed` and flips `pressed`
   * on activation, after a cancelable `und-pressed-change`.
   * @attr toggle
   */
  declare toggle: boolean;

  /**
   * Pressed state of a toggle button. Setting it also exposes `aria-pressed`.
   * @attr pressed
   */
  declare pressed: boolean;

  /**
   * Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and
   * relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship (link mode).
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Downloads the linked resource, optionally under this file name (link mode).
   * @attr download
   */
  declare download: string | undefined;

  /**
   * Invoker command run on the `commandfor` element: `show-modal`, `close`,
   * `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a
   * `--custom` command.
   * @attr command
   */
  declare command: string | undefined;

  /**
   * Id of the element that `command` acts on, looked up in the button's own
   * tree (document or shadow root).
   * @attr commandfor
   */
  declare commandFor: string | undefined;

  #formDisabled = false;

  constructor() {
    super();
    this.variant = 'secondary';
    this.tone = 'primary';
    this.size = 'md';
    this.type = 'button';
    this.disabled = false;
    this.disabledFocusable = false;
    this.loading = false;
    this.fullWidth = false;
    this.iconOnly = false;
    this.toggle = false;
    this.pressed = false;
  }

  #releasePress: (() => void) | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    this.#releasePress = installPressFeedback();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#releasePress?.();
    this.#releasePress = undefined;
  }

  /** The form the button is associated with, if any. */
  get form(): HTMLFormElement | null {
    return isServer ? null : this.internals.form;
  }

  /** Activates the button as a user click would (respects disabled and loading). */
  override click(): void {
    this.#control()?.click();
  }

  /** @internal Called by the browser when an ancestor fieldset toggles. */
  formDisabledCallback(disabled: boolean): void {
    this.#formDisabled = disabled && !this.hasAttribute('disabled');
    this.requestUpdate();
  }

  protected override updated(changed: PropertyValues<this>): void {
    // `:disabled` also matches the host's own reflected attribute, which is
    // already covered by `disabled`. Tracking it as well left the control stuck
    // disabled after `disabled = false` (the callback for the re-enabled state
    // fires mid-update and its requestUpdate() is dropped), so only ancestor
    // fieldsets count here.
    if (changed.has('disabled')) {
      const inherited = !this.hasAttribute('disabled') && this.matches(':disabled');
      if (inherited !== this.#formDisabled) {
        this.#formDisabled = inherited;
        this.requestUpdate();
      }
    }
    if (changed.has('loading') && this.loading && changed.get('loading') !== undefined) {
      if (this.loadingLabel) void announce(this.loadingLabel);
    }
    if (changed.has('href') && this.href != null && safeHref(this.href) === undefined) {
      warnOnce(`unsafe-href:${this.localName}`, `<${this.localName}> ignored an unsafe href.`);
    }
    this.setCustomState('loading', this.loading);
    this.setCustomState('pressed', this.#isToggle && this.pressed);
    this.#linkCommandTarget();
  }

  get #isToggle(): boolean {
    return this.toggle || this.pressed;
  }

  get #disabled(): boolean {
    return this.disabled || this.#formDisabled;
  }

  get #blocked(): boolean {
    return this.#disabled || this.disabledFocusable || this.loading;
  }

  #control(): HTMLElement | null {
    return this.renderRoot.querySelector<HTMLElement>('#control');
  }

  /**
   * `commandfor` is an id reference and cannot cross into the shadow root, so
   * the inner button gets its target element through `commandForElement`
   * (native, or the fallback's own record where unsupported).
   */
  #linkCommandTarget(): void {
    const control = this.#control();
    if (!(control instanceof HTMLButtonElement)) return;
    const root = this.getRootNode() as Partial<Document | ShadowRoot>;
    const target =
      this.command && this.commandFor && !this.#blocked
        ? (root.getElementById?.(this.commandFor) ?? null)
        : null;
    setCommandForElement(control, target);
  }

  #handleClick = (event: MouseEvent): void => {
    if (this.#blocked) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (this.href !== undefined) return;
    if (this.#isToggle) this.#flip();
    if (this.command) this.#linkCommandTarget();
    else if (this.type === 'submit') this.#submit();
    else if (this.type === 'reset') this.internals.form?.reset();
  };

  #flip(): void {
    const pressed = !this.pressed;
    const proceed = this.emit<PressedChangeDetail>(
      'und-pressed-change',
      { pressed },
      { cancelable: true },
    );
    if (proceed) this.pressed = pressed;
  }

  #submit(): void {
    const form = this.internals.form;
    if (!form) return;
    // `requestSubmit()` needs a real submit button owned by the form to act
    // as the submitter, so name/value reach FormData. A temporary hidden
    // native button is the standard technique.
    const proxy = document.createElement('button');
    proxy.type = 'submit';
    proxy.hidden = true;
    if (this.name) {
      proxy.name = this.name;
      proxy.value = this.value ?? '';
    }
    form.append(proxy);
    try {
      form.requestSubmit(proxy);
    } finally {
      proxy.remove();
    }
  }

  #content(): TemplateResult {
    return html`${
        this.loading
          ? html`<span part="spinner" class="spinner" aria-hidden="true"
              ><svg viewBox="0 0 14 14">
                <circle class="track" cx="7" cy="7" r="5"></circle>
                <circle class="arc" cx="7" cy="7" r="5"></circle></svg
            ></span>`
          : nothing
      }<span class="content"
        ><slot name="start"></slot><slot></slot><slot name="end"></slot
      ></span>`;
  }

  #renderLink(): TemplateResult {
    const disabled = this.#disabled;
    // Disabled links drop their href (no navigation, no context menu) and
    // keep link semantics through role="link" + aria-disabled.
    const href = disabled || this.disabledFocusable ? undefined : safeHref(this.href);
    const linked = href !== undefined;
    return html`<a
      id="control"
      part="base"
      class="button"
      data-und-pressable
      href=${linked ? href : nothing}
      target=${linked && this.target ? this.target : nothing}
      rel=${(linked && linkRel(this.target, this.rel)) || nothing}
      download=${linked && this.download !== undefined ? this.download : nothing}
      role=${linked ? nothing : 'link'}
      tabindex=${disabled ? '-1' : linked ? nothing : '0'}
      aria-disabled=${!linked || this.loading ? 'true' : nothing}
      aria-busy=${this.loading ? 'true' : nothing}
      aria-label=${this.label || nothing}
      @click=${this.#handleClick}
      >${this.#content()}</a
    >`;
  }

  protected override render(): TemplateResult {
    if (this.href !== undefined) return this.#renderLink();
    const blocked = this.#blocked;
    return html`<button
      id="control"
      part="base"
      class="button"
      data-und-pressable
      type="button"
      ?disabled=${this.#disabled}
      command=${(!blocked && this.command) || nothing}
      aria-disabled=${this.loading || this.disabledFocusable ? 'true' : nothing}
      aria-busy=${this.loading ? 'true' : nothing}
      aria-pressed=${this.#isToggle ? String(this.pressed) : nothing}
      aria-label=${this.label || nothing}
      @click=${this.#handleClick}
    >
      ${this.#content()}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-button': UndButton;
  }
  interface HTMLElementEventMap {
    'und-pressed-change': CustomEvent<PressedChangeDetail>;
  }
}
