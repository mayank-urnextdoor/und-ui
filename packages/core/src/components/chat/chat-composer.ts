/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer, supportsCss } from '../../utils/ssr-safe.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { chatComposerLightStyles, chatComposerStyles } from './chat-composer.styles.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

/** Which key sends: `enter` (Shift+Enter is a newline), `mod-enter` (Ctrl or Cmd+Enter), `none` (button only). */
export type ChatSendKey = 'enter' | 'mod-enter' | 'none';

/** `low` floats the composer on a soft shadow; `none` draws a text-field border instead. */
export type ChatComposerElevation = 'low' | 'none';

/** Severity of the composer status bar. */
export type ChatComposerStatus = 'error' | 'warning';

export interface ChatSendDetail {
  value: string;
}

export interface ChatDictationDetail {
  listening: boolean;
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
 * The input sits on top and a toolbar below it: `leading` controls at the
 * start (attach, a model picker), `trailing` controls and the round send
 * button at the end. `dictation` adds a microphone toggle that fires
 * `und-dictation`; the app runs the speech recognition and the composer only
 * reflects `listening`. The `drawer` slot is a panel tucked behind the top
 * edge (attachments, suggestions).
 *
 * @summary Auto-growing message input with send and stop-generation buttons.
 * @tag und-chat-composer
 *
 * @slot input - The `<textarea>`. Created for you; provide your own `<textarea slot="input">` to take control.
 * @slot attachments - Attachment chips or tokens shown above the input.
 * @slot leading - Controls at the start of the toolbar (attach, a model picker).
 * @slot footer-actions - Same as `leading` (the Astryx name).
 * @slot trailing - Controls at the end of the toolbar, before the send button.
 * @slot send-actions - Same as `trailing` (the Astryx name).
 * @slot header-actions - Buttons in a header row above the input (mention, attach).
 * @slot header-context - Context at the end of the header row (a context-window meter).
 * @slot drawer - A panel tucked behind the top edge (attachments, suggestions).
 * @slot hint - Helper text below the composer.
 *
 * @fires {CustomEvent<{ value: string }>} und-send - The user sent a message (cancelable).
 * @fires {CustomEvent} und-stop - The user pressed the stop-generation button.
 * @fires {CustomEvent<{ listening: boolean }>} und-dictation - The user toggled dictation; `listening` is the requested state (cancelable).
 *
 * @csspart base - The composer surface.
 * @csspart drawer - The drawer panel.
 * @csspart attachments - The attachment row.
 * @csspart footer - The toolbar below the input.
 * @csspart leading - The start of the toolbar.
 * @csspart trailing - The end of the toolbar.
 * @csspart dictation - The dictation button.
 * @csspart send - The send button.
 * @csspart stop - The stop button.
 * @csspart hint - The helper text.
 * @csspart header - The header row.
 * @csspart status - The status bar (`status-message`).
 *
 * @cssprop [--und-chat-composer-min-height] - Minimum block size of the textarea.
 * @cssprop [--und-chat-composer-max-height] - Block size at which the textarea scrolls.
 * @cssprop [--und-chat-composer-radius] - Corner radius (default `--und-radius-chat`).
 * @cssprop [--und-chat-composer-padding] - Inner padding (default `--und-space-3`).
 * @cssprop [--und-chat-composer-button-size] - Size of the round send, stop and dictation buttons (default 2rem).
 * @cssprop [--und-chat-composer-border] - Border color with `elevation="low"` (default transparent).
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
    elevation: { reflect: true },
    dictation: { type: Boolean, reflect: true },
    listening: { type: Boolean, reflect: true },
    dictationLabel: { attribute: 'dictation-label' },
    initialValue: { attribute: 'value' },
    status: { reflect: true },
    statusMessage: { attribute: 'status-message' },
    statusPosition: { attribute: 'status-position', reflect: true },
    hasHeader: { state: true, attribute: false },
    bareDrawer: { state: true, attribute: false },
    hasText: { state: true, attribute: false },
    hasAttachments: { state: true, attribute: false },
    hasLeading: { state: true, attribute: false },
    hasHint: { state: true, attribute: false },
    hasTrailing: { state: true, attribute: false },
    hasDrawer: { state: true, attribute: false },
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

  /**
   * `low` (default) floats the composer on a soft shadow; `none` flattens it
   * and draws a text-field border.
   * @attr elevation
   */
  declare elevation: ChatComposerElevation;

  /**
   * Shows a microphone button that toggles dictation (`und-dictation`).
   * @attr dictation
   */
  declare dictation: boolean;

  /**
   * Dictation is on: the microphone button is pressed and pulses.
   * @attr listening
   */
  declare listening: boolean;

  /**
   * Accessible name of the dictation button.
   * @attr dictation-label
   */
  declare dictationLabel: string;

  /**
   * Initial text of the message box (the `value` attribute).
   * @attr value
   */
  declare initialValue: string | undefined;

  /**
   * Shows a status bar tucked behind the composer: `error` or `warning`.
   * @attr status
   */
  declare status: ChatComposerStatus | undefined;

  /**
   * Text of the status bar.
   * @attr status-message
   */
  declare statusMessage: string | undefined;

  /**
   * Where the status bar sits: `bottom` (default) or `top`.
   * @attr status-position
   */
  declare statusPosition: 'top' | 'bottom';

  declare private hasHeader: boolean;
  declare private bareDrawer: boolean;
  declare private hasText: boolean;
  declare private hasAttachments: boolean;
  declare private hasLeading: boolean;
  declare private hasHint: boolean;
  declare private hasTrailing: boolean;
  declare private hasDrawer: boolean;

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
    this.elevation = 'low';
    this.dictation = false;
    this.listening = false;
    this.dictationLabel = 'Dictate';
    this.hasTrailing = false;
    this.hasDrawer = false;
    this.hasText = false;
    this.hasAttachments = false;
    this.hasLeading = false;
    this.hasHint = false;
    this.hasHeader = false;
    this.bareDrawer = false;
    this.statusPosition = 'bottom';
    this.placeholder = 'Type a message...';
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
    if (this.initialValue && !textarea.value) textarea.value = this.initialValue;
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

  #onDictation = (): void => {
    const listening = !this.listening;
    if (this.emit<ChatDictationDetail>('und-dictation', { listening }, { cancelable: true })) {
      this.listening = listening;
    }
  };

  /** A press on the bare surface (not on a control) puts the caret in the input. */
  #onSurface = (event: MouseEvent): void => {
    if (this.disabled || event.defaultPrevented) return;
    for (const node of event.composedPath()) {
      if (node === this) break;
      if (node instanceof Element && node.matches('button, a, input, select, textarea, [tabindex]'))
        return;
    }
    this.#textarea?.focus();
  };

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (
      changed.has('initialValue') &&
      this.initialValue != null &&
      this.#textarea &&
      !this.hasText
    ) {
      this.#textarea.value = this.initialValue;
      this.#afterChange();
    }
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
    (key: 'hasAttachments' | 'hasLeading' | 'hasHint' | 'hasTrailing' | 'hasDrawer') =>
    (event: Event): void => {
      const root = (event.target as HTMLSlotElement).parentElement;
      this[key] = [...(root?.querySelectorAll('slot') ?? [])].some(
        (slot) => slot.assignedNodes().length > 0,
      );
      if (key === 'hasDrawer') {
        this.bareDrawer = (event.target as HTMLSlotElement)
          .assignedElements()
          .some((element) => element.localName === 'und-chat-composer-drawer');
      }
    };

  #onHeader = (): void => {
    this.hasHeader = [...this.renderRoot.querySelectorAll<HTMLSlotElement>('.header slot')].some(
      (slot) => slot.assignedNodes().length > 0,
    );
  };

  #renderStatus(): TemplateResult | typeof nothing {
    if (!this.status) return nothing;
    const glyph = this.status === 'warning' ? CHAT_GLYPHS.warning : CHAT_GLYPHS.failed;
    return html`<div
      class="status ${this.statusPosition === 'top' ? 'top' : 'bottom'}"
      part="status"
      data-type=${this.status}
      role=${this.status === 'error' ? 'alert' : 'status'}
    >
      ${chatIcon(glyph)}<span>${this.statusMessage ?? ''}</span>
    </div>`;
  }

  protected override render(): TemplateResult {
    const sendDisabled = this.disabled || !this.hasText;
    const action = this.generating
      ? html`<button
          class="action stop"
          part="stop"
          type="button"
          aria-label=${this.stopLabel}
          ?disabled=${this.disabled}
          @click=${this.#onStop}
        >
          ${svg`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect></svg>`}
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
              : chatIcon(CHAT_GLYPHS.arrowUp)
          }
        </button>`;
    return html`${this.statusPosition === 'top' ? this.#renderStatus() : nothing}
      <div
        class="drawer ${this.hasDrawer ? 'has-content' : ''} ${this.bareDrawer ? 'bare' : ''}"
        part="drawer"
      >
        <slot name="drawer" @slotchange=${this.#slotFlag('hasDrawer')}></slot>
      </div>
      <div class="base" part="base" @click=${this.#onSurface}>
        <div class="header ${this.hasHeader ? 'has-content' : ''}" part="header">
          <div class="header-actions">
            <slot name="header-actions" @slotchange=${this.#onHeader}></slot>
          </div>
          <div class="header-context">
            <slot name="header-context" @slotchange=${this.#onHeader}></slot>
          </div>
        </div>
        <div class="attachments ${this.hasAttachments ? 'has-content' : ''}" part="attachments">
          <slot name="attachments" @slotchange=${this.#slotFlag('hasAttachments')}></slot>
        </div>
        <div class="field"><slot name="input"></slot></div>
        <div class="footer" part="footer">
          <div class="leading ${this.hasLeading ? 'has-content' : ''}" part="leading">
            <slot name="leading" @slotchange=${this.#slotFlag('hasLeading')}></slot
            ><slot name="footer-actions" @slotchange=${this.#slotFlag('hasLeading')}></slot>
          </div>
          <div class="trailing" part="trailing">
            <span class="trailing-slot ${this.hasTrailing ? 'has-content' : ''}"
              ><slot name="trailing" @slotchange=${this.#slotFlag('hasTrailing')}></slot
              ><slot name="send-actions" @slotchange=${this.#slotFlag('hasTrailing')}></slot
            ></span>
            ${
              this.dictation
                ? html`<button
                    class="action dictation"
                    part="dictation"
                    type="button"
                    aria-label=${this.dictationLabel}
                    aria-pressed=${this.listening ? 'true' : 'false'}
                    ?disabled=${this.disabled}
                    @click=${this.#onDictation}
                  >
                    ${chatIcon(CHAT_GLYPHS.mic)}
                  </button>`
                : nothing
            }
            ${action}
          </div>
        </div>
      </div>
      <div class="hint ${this.hasHint ? 'has-content' : ''}" part="hint">
        <slot name="hint" @slotchange=${this.#slotFlag('hasHint')}></slot>
      </div>
      ${this.statusPosition === 'top' ? nothing : this.#renderStatus()}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-composer': UndChatComposer;
  }
}
