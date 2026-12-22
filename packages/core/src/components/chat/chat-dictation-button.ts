/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

/** Detail of `und-dictation-result`. */
export interface ChatDictationResultDetail {
  /** The recognised text of this result. */
  text: string;
  /** `false` while the engine may still revise it. */
  final: boolean;
}

interface SpeechAlternative {
  transcript: string;
}
interface SpeechResult {
  isFinal: boolean;
  0: SpeechAlternative;
}
interface SpeechEvent extends Event {
  resultIndex: number;
  results: ArrayLike<SpeechResult>;
}
interface Recognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | undefined {
  if (isServer) return undefined;
  const g = globalThis as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return g.SpeechRecognition ?? g.webkitSpeechRecognition;
}

/**
 * A microphone button for a chat composer that dictates with the browser's
 * speech recognition (Web Speech API). While listening it shows level bars
 * in place of the icon. Final results are appended to the enclosing
 * `und-chat-composer` (put the button in its `send-actions` slot) and every
 * result fires `und-dictation-result`. Hidden where speech recognition is
 * unsupported, unless `show-unsupported` is set (then it is disabled).
 *
 * @summary Microphone toggle that dictates into the chat composer.
 * @tag und-chat-dictation-button
 *
 * @fires {CustomEvent<{ text: string, final: boolean }>} und-dictation-result - Speech was recognised.
 * @fires {CustomEvent<{ listening: boolean }>} und-dictation - Listening started or stopped.
 *
 * @csspart button - The native button.
 * @csspart bars - The level bars shown while listening.
 */
export class UndChatDictationButton extends UndElement {
  static override tagName = 'und-chat-dictation-button';
  static override referenceTarget = 'button';

  static override properties = {
    size: { reflect: true },
    recognitionLang: { attribute: 'recognition-lang' },
    label: {},
    startLabel: { attribute: 'start-label' },
    stopLabel: { attribute: 'stop-label' },
    showUnsupported: { type: Boolean, attribute: 'show-unsupported' },
    listening: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      /* Its own rule: an unsupported :state() must not void the rule above. */
      :host(:state(unsupported)) {
        display: none;
      }

      :host(:state(unsupported)[show-unsupported]) {
        display: inline-flex;
      }

      button {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        inline-size: var(--und-size-element-md, 2rem);
        block-size: var(--und-size-element-md, 2rem);
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-full, 9999px);
        background: transparent;
        color: var(--und-fg-default, #000);
        font: inherit;
        cursor: pointer;
      }

      :host([size='sm']) button {
        inline-size: var(--und-size-element-sm, 1.75rem);
        block-size: var(--und-size-element-sm, 1.75rem);
      }

      @media (hover: hover) {
        button:not(:disabled):hover {
          background: var(--und-bg-hover, rgb(0 0 0 / 5%));
        }
      }

      button:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
        outline-offset: var(--und-focus-ring-offset, 2px);
      }

      button:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }

      .icon {
        inline-size: var(--und-size-icon-md, 20px);
        block-size: var(--und-size-icon-md, 20px);
      }

      :host([size='sm']) .icon {
        inline-size: var(--und-size-icon-sm, 16px);
        block-size: var(--und-size-icon-sm, 16px);
      }

      .bars {
        position: absolute;
        z-index: 1;
        display: flex;
        gap: 2px;
        align-items: center;
        justify-content: center;
        block-size: 18px;
        pointer-events: none;
      }

      .bars > span {
        inline-size: 2.5px;
        block-size: 100%;
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-accent-fg, #1b1b1b);
        transform: scaleY(0.35);
      }

      @media (prefers-reduced-motion: no-preference) {
        .bars > span {
          animation: und-dictation-level 0.9s ease-in-out infinite alternate;
        }

        .bars > span:nth-child(2) {
          animation-delay: -0.3s;
        }

        .bars > span:nth-child(3) {
          animation-delay: -0.6s;
        }

        .bars > span:nth-child(4) {
          animation-delay: -0.15s;
        }

        .bars > span:nth-child(5) {
          animation-delay: -0.45s;
        }
      }

      @keyframes und-dictation-level {
        from {
          transform: scaleY(0.15);
        }

        to {
          transform: scaleY(1);
        }
      }

      @media (forced-colors: active) {
        .bars > span {
          background: Highlight;
        }
      }
    }
  `;

  /**
   * `md` (default) or `sm`.
   * @attr size
   */
  declare size: 'sm' | 'md';

  /**
   * Recognition language (BCP 47); defaults to the page language.
   * @attr recognition-lang
   */
  declare recognitionLang: string;

  /**
   * Fixed accessible name (overrides the start and stop labels).
   * @attr label
   */
  declare label: string | undefined;

  /** @attr start-label */
  declare startLabel: string;

  /** @attr stop-label */
  declare stopLabel: string;

  /**
   * Shows a disabled button where speech recognition is unsupported instead of hiding it.
   * @attr show-unsupported
   */
  declare showUnsupported: boolean;

  /**
   * Listening now (read-only in practice; use `start()` and `stop()`).
   * @attr listening
   */
  declare listening: boolean;

  #recognition: Recognition | undefined;
  readonly #supported = recognitionCtor() !== undefined;

  constructor() {
    super();
    this.size = 'md';
    this.recognitionLang = '';
    this.startLabel = 'Start dictation';
    this.stopLabel = 'Stop dictation';
    this.showUnsupported = false;
    this.listening = false;
  }

  /** Whether the browser supports speech recognition. */
  get supported(): boolean {
    return this.#supported;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setCustomState('unsupported', !this.#supported);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#recognition?.abort();
    this.#recognition = undefined;
    this.listening = false;
  }

  /** Starts listening. */
  start(): void {
    const Ctor = recognitionCtor();
    if (!Ctor || this.listening) return;
    const recognition = new Ctor();
    recognition.lang =
      this.recognitionLang ||
      this.closest('[lang]')?.getAttribute('lang') ||
      document.documentElement.lang ||
      navigator.language;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.addEventListener('result', (event) => this.#onResult(event as SpeechEvent));
    recognition.addEventListener('end', () => this.#setListening(false));
    recognition.addEventListener('error', () => this.#setListening(false));
    this.#recognition = recognition;
    try {
      recognition.start();
      this.#setListening(true);
    } catch {
      this.#setListening(false);
    }
  }

  /** Stops listening; pending speech is still delivered. */
  stop(): void {
    this.#recognition?.stop();
    this.#setListening(false);
  }

  #setListening(on: boolean): void {
    if (this.listening === on) return;
    this.listening = on;
    this.emit('und-dictation', { listening: on });
  }

  #onResult(event: SpeechEvent): void {
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (!result) continue;
      const text = result[0].transcript;
      this.emit<ChatDictationResultDetail>('und-dictation-result', { text, final: result.isFinal });
      if (!result.isFinal) continue;
      const composer = this.closest('und-chat-composer') as { value: string } | null;
      if (composer) {
        const current = composer.value;
        composer.value =
          current && !/\s$/.test(current) ? `${current} ${text.trim()}` : current + text.trim();
      }
    }
  }

  #onClick = (): void => {
    if (this.listening) this.stop();
    else this.start();
  };

  protected override render(): TemplateResult {
    const label = this.label ?? (this.listening ? this.stopLabel : this.startLabel);
    return html`${
        this.listening
          ? html`<span class="bars" part="bars" aria-hidden="true"
              ><span></span><span></span><span></span><span></span><span></span
            ></span>`
          : nothing
      }<button
        part="button"
        type="button"
        aria-label=${label}
        aria-pressed=${this.listening ? 'true' : 'false'}
        ?disabled=${!this.#supported}
        @click=${this.#onClick}
      >
        ${this.listening ? nothing : chatIcon(CHAT_GLYPHS.mic)}
      </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-dictation-button': UndChatDictationButton;
  }
}
