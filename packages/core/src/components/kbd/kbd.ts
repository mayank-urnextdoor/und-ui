/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';

/** Symbols every platform shows. */
const KEY_DISPLAY: Record<string, string> = {
  enter: '↵',
  backspace: '⌫',
  tab: '⇥',
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
  plus: '+',
  escape: 'Esc',
};

/** Modifier symbols on Apple platforms. */
const APPLE_DISPLAY: Record<string, string> = {
  mod: '⌘',
  meta: '⌘',
  ctrl: '⌃',
  alt: '⌥',
  shift: '⇧',
};

/** Modifier text elsewhere (and before the platform is known). */
const OTHER_DISPLAY: Record<string, string> = {
  mod: 'Ctrl',
  ctrl: 'Ctrl',
  alt: 'Alt',
  shift: 'Shift',
  meta: 'Win',
};

/** Spoken names: the glyphs above mean nothing to a screen reader. */
const KEY_LABEL: Record<string, string> = {
  ctrl: 'Control',
  alt: 'Alt',
  shift: 'Shift',
  meta: 'Command',
  enter: 'Enter',
  backspace: 'Backspace',
  escape: 'Escape',
  tab: 'Tab',
  up: 'Up arrow',
  down: 'Down arrow',
  left: 'Left arrow',
  right: 'Right arrow',
  plus: 'Plus',
};

const ALIASES: Record<string, string> = { esc: 'escape', return: 'enter', cmd: 'meta' };

const isApple = (): boolean => {
  if (isServer || typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform ?? nav.platform ?? '');
};

/** Splits `mod+shift+p` into normalised key names. */
export function parseKeys(keys: string): string[] {
  return keys
    .split('+')
    .map((key) => key.trim().toLowerCase())
    .filter(Boolean)
    .map((key) => ALIASES[key] ?? key);
}

/** What a key shows on this platform. */
export function keyDisplay(key: string, apple = isApple()): string {
  const modifier = apple ? APPLE_DISPLAY[key] : OTHER_DISPLAY[key];
  return modifier ?? KEY_DISPLAY[key] ?? key.toUpperCase();
}

/** What a key is called out loud on this platform. */
export function keyLabel(key: string, apple = isApple()): string {
  if (key === 'mod') return apple ? 'Command' : 'Control';
  if (key === 'meta' && !apple) return 'Windows';
  return KEY_LABEL[key] ?? key.toUpperCase();
}

/**
 * A keyboard key or shortcut part (`Ctrl`, `Esc`, `K`) as a real `kbd`
 * element. Write a chord as several keys: `<und-kbd>Ctrl</und-kbd> +
 * <und-kbd>K</und-kbd>`, or give the whole shortcut in `keys`
 * (`<und-kbd keys="mod+k"></und-kbd>`): each key becomes its own badge,
 * modifiers show as symbols on Apple platforms and as text elsewhere, and the
 * group is named in words for assistive technology ("Control + K").
 * Translate key names for your audience; slotted keys are plain text.
 *
 * @summary A keyboard key.
 * @tag und-kbd
 *
 * @slot - The key text (ignored when `keys` is set).
 *
 * @csspart base - The `kbd` element (with `keys`: the group around the keys).
 * @csspart key - Each key badge when `keys` is set.
 *
 * @cssprop [--und-kbd-bg] - Background color (default a 10% tint of the text color).
 * @cssprop [--und-kbd-fg] - Text color.
 * @cssprop [--und-kbd-border] - Color of the bottom edge.
 * @cssprop [--und-kbd-radius] - Corner radius.
 * @cssprop [--und-kbd-size] - Height and minimum width of a key (default 1.25rem).
 */
export class UndKbd extends UndElement {
  static override tagName = 'und-kbd';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    keys: {},
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .keys {
        display: inline-flex;
        flex-shrink: 0;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        vertical-align: middle;
      }

      .kbd {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--und-kbd-size, 1.25rem);
        block-size: var(--und-kbd-size, 1.25rem);
        min-block-size: 1lh;
        padding-block: 0;
        padding-inline: var(--und-space-1, 0.25rem);
        border: 0 solid var(--und-kbd-border, var(--und-border-default, #ccd3db));
        border-block-end-width: 2px;
        border-radius: var(--und-kbd-radius, var(--und-radius-sm, 4px));
        background-color: var(
          --und-kbd-bg,
          color-mix(in srgb, var(--und-fg-default, #0a1317) 10%, transparent)
        );
        color: var(--und-kbd-fg, var(--und-fg-default, #0a1317));
        font-family: var(--und-typeface-body, inherit);
        font-size: var(--und-text-caption-size, 0.75rem);
        font-weight: var(--und-font-weight-medium, 500);
        line-height: 1.6667;
        text-align: center;
        white-space: nowrap;
        user-select: none;
      }

      @media (forced-colors: active) {
        .kbd {
          border: 1px solid ButtonText;
          border-block-end-width: 2px;
        }
      }
    }
  `;

  /**
   * A whole shortcut, keys joined by `+` (`mod+k`, `shift+plus`, `esc`).
   * Special keys: mod (Command on Apple, Ctrl elsewhere), ctrl, alt, shift,
   * meta, enter, backspace, escape, tab, up, down, left, right, plus.
   * @attr keys
   */
  declare keys: string | undefined;

  protected override render(): TemplateResult {
    const keys = this.keys ? parseKeys(this.keys) : [];
    if (keys.length === 0) {
      return html`<kbd part="base" class="kbd"><slot></slot></kbd>`;
    }
    const apple = isApple();
    const name = keys.map((key) => keyLabel(key, apple)).join(' + ');
    return html`<span part="base" class="keys" role="img" aria-label=${name}
      >${keys.map(
        (key) =>
          html`<kbd part="key" class="kbd" aria-hidden="true">${keyDisplay(key, apple)}</kbd>`,
      )}</span
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-kbd': UndKbd;
  }
}
