import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * A keyboard key or shortcut part (`Ctrl`, `Esc`, `K`) as a real `kbd`
 * element. Write a chord as several keys: `<und-kbd>Ctrl</und-kbd> +
 * <und-kbd>K</und-kbd>`. Translate key names for your audience; they are
 * plain text.
 *
 * @summary A keyboard key.
 * @tag und-kbd
 *
 * @slot - The key text.
 *
 * @csspart base - The `kbd` element.
 *
 * @cssprop [--und-kbd-bg] - Background color.
 * @cssprop [--und-kbd-fg] - Text color.
 * @cssprop [--und-kbd-border] - Border color.
 * @cssprop [--und-kbd-radius] - Corner radius.
 */
export class UndKbd extends UndElement {
  static override tagName = 'und-kbd';

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .kbd {
        box-sizing: border-box;
        display: inline-block;
        min-inline-size: 1.5em;
        padding-block: 0.0625em;
        padding-inline: 0.4em;
        border: var(--und-border-width-thin, 1px) solid
          var(--und-kbd-border, var(--und-border-default, #c8c9d1));
        border-block-end-width: 2px;
        border-radius: var(--und-kbd-radius, var(--und-radius-sm, 0.25rem));
        background-color: var(--und-kbd-bg, var(--und-bg-muted, #f1f2f6));
        color: var(--und-kbd-fg, var(--und-fg-default, #23252c));
        font-family: var(--und-typeface-code, ui-monospace, monospace);
        font-size: 0.875em;
        line-height: 1.4;
        text-align: center;
        white-space: nowrap;
      }

      @media (forced-colors: active) {
        .kbd {
          border-color: ButtonText;
        }
      }
    }
  `;

  protected override render(): TemplateResult {
    return html`<kbd part="base" class="kbd"><slot></slot></kbd>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-kbd': UndKbd;
  }
}
