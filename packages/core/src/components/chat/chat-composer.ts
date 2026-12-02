import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer, supportsCss } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { chatComposerLightStyles, chatComposerStyles } from './chat-composer.styles.js';

/** Which key sends: `enter` (Shift+Enter is a newline), `mod-enter` (Ctrl or Cmd+Enter), `none` (button only). */
export type ChatSendKey = 'enter' | 'mod-enter' | 'none';

export interface ChatSendDetail {
  value: string;
}

/**
 * The message box of a conversation: a textarea that grows with its text, a
 * send button and, while a reply is being generated, a stop button. The
 * `<textarea>` is a real light-DOM element (native spellcheck, autofill,
 * password managers and form participation through `name`).
 *
 * Enter sends and Shift+Enter inserts a newline (`send-key="mod-enter"`
 * flips that, `none` leaves sending to the button). Input method editors
 * are respected: a key pressed while composing (`isComposing`, keyCode 229,
 * or between `compositionstart` and `compositionend`) never sends.
 *
 * `und-send` is cancelable: the composer clears itself after it unless the
 * handler calls `preventDefault()`.
 *
 * @summary Auto-growing message input with send and stop-generation buttons.
 * @tag und-chat-composer
 *
 * @slot input - The `<textarea>`. Created for you; provide your own `<textarea slot="input">` to take control.
 * @slot attachments - Attachment chips shown above the input.
 * @slot leading - Controls before the input (an attach button).
 * @slot hint - Helper text below the input.
 *
 * @fires {CustomEvent<{ value: string }>} und-send - The user sent a message (cancelable).
 * @fires {CustomEvent} und-stop - The user pressed the stop-generation button.
 *
 * @csspart base - The bordered box.
 * @csspart send - The send button.
 * @csspart stop - The stop button.
 *
 * @cssprop [--und-chat-composer-min-height] - Minimum block size of the textarea.
 * @cssprop [--und-chat-composer-max-height] - Block size at which the textarea scrolls.
 * @cssprop [--und-chat-composer-radius] - Corner radius.
 * @cssprop [--und-chat-composer-button-size] - Size of the send and stop buttons.
 */
export class UndChatComposer extends UndElement {
  static override tagName = 'und-chat-composer';
  static override styles = chatComposerStyles;

  static override properties = {
    label: {},
    placeholder: {},
    name: {},
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    generating: { type: Boolean, reflect: true },
    sendKey: { attribute: 'send-key', reflect: true },
    sendLabel: { attribute: 'send-label' },
    stopLabel: { attribute: 'stop-label' },
    maxLength: { type: Number, attribute: 'maxlength' },
    hasText: { state: true, attribute: false },
    hasAttachments: { state: true, attribute: false },
    hasLeading: { state: true, attribute: false },
    hasHint: { state: true, attribute: false },
  };

  /**
   * Accessible name of the textarea (it has no visible label).
   * @attr label
   */
  declare label: string;

  /**
   * Placeholder hint.
   * @attr placeholder
   */
  declare placeholder: string | undefined;

  /**
   * Field name for form submission.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * Disables the textarea and both buttons.
   * @attr disabled
   */
  declare disabled: boolean;

  /**
   * A send is in flight: the send button shows a spinner, reports `aria-busy`
   * and ignores activation (it stays focusable).
   * @attr loading
   */
  declare loading: boolean;

  /**
   * A reply is being generated: the stop button replaces the send button and
   * sending is blocked.
   * @attr generating
   */
  declare generating: boolean;

  /**
   * Which key sends the message.
   * @attr send-key
   */
  declare sendKey: ChatSendKey;

  /**
   * Accessible name of the send button.
   * @attr send-label
   */
  declare sendLabel: string;

  /**
   * Accessible name of the stop button.
   * @attr stop-label
   */
  declare stopLabel: string;

  /**
   * Maximum length of the message (UTF-16 code units, native).
   * @attr maxlength
   */
  declare maxLength: number | undefined;

  declare private hasText: boolean;
  declare private hasAttachments: boolean;
  declare private hasLeading: boolean;
  declare private hasHint: boolean;

  #textarea: HTMLTextAreaElement | undefined;
  #composing = false;

  constructor() {
    super();
    this.label = 'Message';
    this.disabled = false;
    this.loading = false;
    this.generating = false;
    this.sendKey = 'enter';
    this.sendLabel = 'Send';
    this.stopLabel = 'Stop generating';
    this.hasText = false;
    this.hasAttachments = false;
    this.hasLeading = false;
    this.hasHint = false;
  }

  /** The native `<textarea>`. */
  get textarea(): HTMLTextAreaElement | undefined {
    return this.#textarea;
  }

  /** The current text. */
  get value(): string {
    return this.#textarea?.value ?? '';
  }

  set value(next: string) {
    const textarea = this.#ensureTextarea();
    if (!textarea) return;
    textarea.value = next;
    this.#afterChange();
  }

  override focus(options?: FocusOptions): void {
    this.#textarea?.focus(options);
  }

  /**
   * Sends the current text as if the user pressed the send key. Returns
   * `false` when nothing was sent (empty, disabled, busy, generating, or a
   * listener cancelled `und-send`, in which case the text is kept).
   */
  submit(): boolean {
    const textarea = this.#textarea;
    if (!textarea || this.#composing) return false;
    const value = textarea.value;
    if (this.disabled || this.loading || this.generating || value.trim() === '') return false;
    const proceed = this.emit<ChatSendDetail>('und-send', { value }, { cancelable: true });
    if (proceed) {
      textarea.value = '';
      this.#afterChange();
      textarea.focus();
    }
    return proceed;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, chatComposerLightStyles);
    this.#ensureTextarea();
  }

  #ensureTextarea(): HTMLTextAreaElement | undefined {
    if (this.#textarea || isServer) return this.#textarea;
    let textarea = this.querySelector<HTMLTextAreaElement>(':scope > textarea');
    if (!textarea) {
      textarea = this.ownerDocument.createElement('textarea');
      textarea.rows = 1;
      this.append(textarea);
    }
    textarea.slot = 'input';
    textarea.addEventListener('keydown', this.#onKeydown);
    textarea.addEventListener('input', this.#onInput);
    textarea.addEventListener('compositionstart', () => (this.#composing = true));
    textarea.addEventListener('compositionend', () => (this.#composing = false));
    this.#textarea = textarea;
    this.hasText = textarea.value.trim() !== '';
    return textarea;
  }

  #onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.defaultPrevented) return;
    // IME safety: Enter that commits a composition must never send. Safari
    // reports keyCode 229 for it even after `compositionend`.
    if (event.isComposing || event.keyCode === 229 || this.#composing) return;
    const mod = event.ctrlKey || event.metaKey;
    const send =
      this.sendKey === 'enter'
        ? !event.shiftKey && !mod && !event.altKey
        : this.sendKey === 'mod-enter'
          ? mod && !event.shiftKey && !event.altKey
          : false;
    if (!send) return;
    event.preventDefault();
    this.submit();
  };

  #onInput = (): void => {
    this.#afterChange();
  };

  #afterChange(): void {
    const textarea = this.#textarea;
    if (!textarea) return;
    this.hasText = textarea.value.trim() !== '';
    this.#grow(textarea);
  }

  /** Fallback auto-grow for engines without `field-sizing` (CSSOM, CSP-safe). */
  #grow(textarea: HTMLTextAreaElement): void {
    if (supportsCss('field-sizing: content')) return;
    textarea.style.blockSize = 'auto';
    const border = textarea.offsetHeight - textarea.clientHeight;
    textarea.style.blockSize = `${String(textarea.scrollHeight + border)}px`;
  }

  #onSend = (): void => {
    if (this.loading) return;
    this.submit();
  };

  #onStop = (): void => {
    this.emit('und-stop');
  };

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('sendKey') && !['enter', 'mod-enter', 'none'].includes(this.sendKey)) {
      this.sendKey = 'enter';
    }
  }

  protected override updated(): void {
    const textarea = this.#textarea;
    if (!textarea) return;
    textarea.setAttribute('aria-label', this.label);
    textarea.disabled = this.disabled;
    textarea.setAttribute('enterkeyhint', this.sendKey === 'enter' ? 'send' : 'enter');
    for (const [prop, attr] of [
      [this.placeholder, 'placeholder'],
      [this.name, 'name'],
      [this.maxLength == null ? undefined : String(this.maxLength), 'maxlength'],
    ] as const) {
      if (prop == null || prop === '') textarea.removeAttribute(attr);
      else textarea.setAttribute(attr, prop);
    }
    textarea.setAttribute('dir', 'auto');
    textarea.setAttribute('autocomplete', 'off');
    textarea.setAttribute('aria-busy', this.loading ? 'true' : 'false');
  }

  #slotFlag =
    (key: 'hasAttachments' | 'hasLeading' | 'hasHint') =>
    (event: Event): void => {
      this[key] = (event.target as HTMLSlotElement).assignedNodes().length > 0;
    };

  protected override render(): TemplateResult {
    const sendDisabled = this.disabled || !this.hasText;
    return html`<div class="base" part="base">
      <div class="attachments ${this.hasAttachments ? 'has-content' : ''}" part="attachments">
        <slot name="attachments" @slotchange=${this.#slotFlag('hasAttachments')}></slot>
      </div>
      <div class="row">
        <div class="leading ${this.hasLeading ? 'has-content' : ''}" part="leading">
          <slot name="leading" @slotchange=${this.#slotFlag('hasLeading')}></slot>
        </div>
        <div class="field"><slot name="input"></slot></div>
        ${
          this.generating
            ? html`<button
                class="action stop"
                part="stop"
                type="button"
                aria-label=${this.stopLabel}
                ?disabled=${this.disabled}
                @click=${this.#onStop}
              >
                ${svg`<svg class="stop-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>`}
              </button>`
            : html`<button
                class="action send"
                part="send"
                type="button"
                aria-label=${this.sendLabel}
                ?disabled=${sendDisabled && !this.loading}
                aria-disabled=${this.loading ? 'true' : nothing}
                aria-busy=${this.loading ? 'true' : nothing}
                @click=${this.#onSend}
              >
                ${
                  this.loading
                    ? html`<span class="spinner" aria-hidden="true"></span>`
                    : svg`<svg class="send" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>`
                }
              </button>`
        }
      </div>
      <div class="hint ${this.hasHint ? 'has-content' : ''}" part="hint">
        <slot name="hint" @slotchange=${this.#slotFlag('hasHint')}></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-composer': UndChatComposer;
  }
}
