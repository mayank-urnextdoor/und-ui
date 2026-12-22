/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  buildIconNodes,
  getIcon,
  onIconsChange,
  resolveIcon,
  type IconDefinition,
} from './icon-registry.js';

export type IconSize = 'xs' | 'xsm' | 'sm' | 'md' | 'lg' | 'xl';
export type IconTone =
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'disabled'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'error'
  | 'blue'
  | 'red'
  | 'green'
  | 'gray'
  | 'cyan'
  | 'teal'
  | 'yellow'
  | 'orange'
  | 'pink'
  | 'purple';

/**
 * Draws an icon from the registry (`registerIcons()`) or from a `definition`
 * you pass directly. Icons are path data and `[tag, attributes]` nodes, built
 * with DOM calls from an allowlist; SVG strings are not accepted, so an icon
 * can never inject markup. Lucide icons work as they are:
 * `import { Check } from 'lucide'; registerIcons({ check: Check });`.
 *
 * It is decorative by default (`aria-hidden`). Set `label` to give it a name
 * (role `img`); an icon that is the only content of a button should be named
 * on the button instead. Strokes use `currentColor` and scale with the font
 * size unless `size` is set. `tone` colors it from the theme (semantic or
 * categorical); the default inherits the text color.
 *
 * @summary An SVG icon drawn from registered path data.
 * @tag und-icon
 *
 * @csspart svg - The `svg` element.
 *
 * @cssprop [--und-icon-size] - Width and height (default 1em).
 * @cssprop [--und-icon-stroke-width] - Stroke width on the 24 grid (default 1.5).
 * @cssprop [--und-icon-color] - Color (overrides `tone`; default currentColor).
 */
export class UndIcon extends UndElement {
  static override tagName = 'und-icon';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    name: { reflect: true },
    definition: { attribute: false },
    label: {},
    size: { reflect: true },
    tone: { reflect: true },
    flipRtl: { type: Boolean, reflect: true, attribute: 'flip-rtl' },
    filled: { type: Boolean, reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex: none;
        vertical-align: -0.125em;
      }

      :host([hidden]) {
        display: none;
      }

      .svg {
        --_color: currentcolor;

        inline-size: var(--und-icon-size, 1em);
        block-size: var(--und-icon-size, 1em);
        color: var(--und-icon-color, var(--_color));
        fill: none;
        stroke: currentcolor;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: var(--und-icon-stroke-width, 1.5);
      }

      :host([size='xs']) .svg,
      :host([size='xsm']) .svg {
        --und-icon-size: 0.75rem;
      }

      :host([size='sm']) .svg {
        --und-icon-size: 1rem;
      }

      :host([size='md']) .svg {
        --und-icon-size: 1.25rem;
      }

      :host([size='lg']) .svg {
        --und-icon-size: 1.5rem;
      }

      :host([size='xl']) .svg {
        --und-icon-size: 2rem;
      }

      :host([tone='primary']) .svg {
        --_color: var(--und-icon-default, var(--und-fg-default, #0a1317));
      }

      :host([tone='secondary']) .svg {
        --_color: var(--und-icon-muted, var(--und-fg-subtle, #4e606f));
      }

      :host([tone='tertiary']) .svg {
        --_color: var(--und-icon-muted, var(--und-fg-subtle, #4e606f));
      }

      :host([tone='disabled']) .svg {
        --_color: var(--und-icon-disabled, var(--und-fg-disabled, #a4b0bc));
      }

      :host([tone='accent']) .svg {
        --_color: var(--und-accent-solid, #0064e0);
      }

      :host([tone='info']) .svg {
        --_color: var(--und-status-info-icon, var(--und-status-info-fg, #042f97));
      }

      :host([tone='success']) .svg {
        --_color: var(--und-status-success-icon, var(--und-status-success-fg, #09441f));
      }

      :host([tone='warning']) .svg {
        --_color: var(--und-status-warning-icon, var(--und-status-warning-fg, #753f07));
      }

      :host([tone='danger']) .svg {
        --_color: var(--und-status-danger-icon, var(--und-status-danger-fg, #7b0210));
      }

      :host([tone='error']) .svg {
        --_color: var(--und-status-danger-icon, var(--und-status-danger-fg, #7b0210));
      }

      :host([tone='blue']) .svg {
        --_color: var(--und-tone-blue-icon, var(--und-color-blue-9, #0064e0));
      }

      :host([tone='red']) .svg {
        --_color: var(--und-tone-red-icon, var(--und-color-red-9, #d31130));
      }

      :host([tone='green']) .svg {
        --_color: var(--und-tone-green-icon, var(--und-color-green-9, #0d8626));
      }

      :host([tone='gray']) .svg {
        --_color: var(--und-tone-gray-icon, var(--und-color-gray-11, #4e606f));
      }

      :host([tone='cyan']) .svg {
        --_color: var(--und-tone-cyan-icon, var(--und-color-teal-9, #00acc1));
      }

      :host([tone='teal']) .svg {
        --_color: var(--und-tone-teal-icon, var(--und-color-teal-10, #009688));
      }

      :host([tone='yellow']) .svg {
        --_color: var(--und-tone-yellow-icon, var(--und-color-amber-9, #fbc02d));
      }

      :host([tone='orange']) .svg {
        --_color: var(--und-tone-orange-icon, var(--und-color-saffron-9, #e9690b));
      }

      :host([tone='pink']) .svg {
        --_color: var(--und-tone-pink-icon, var(--und-color-pink-9, #c2185b));
      }

      :host([tone='purple']) .svg {
        --_color: var(--und-tone-purple-icon, var(--und-color-indigo-9, #5b08d8));
      }

      :host([filled]) .svg {
        fill: currentcolor;
      }

      :host([flip-rtl]:dir(rtl)) .svg {
        transform: scaleX(-1);
      }
    }
  `;

  /**
   * Name of a registered icon.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * An icon given directly (property only): path data, an array of
   * `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`.
   */
  declare definition: IconDefinition | undefined;

  /**
   * Accessible name. Without it the icon is decorative and hidden from
   * assistive technology.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an
   * alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`).
   * @attr size
   */
  declare size: IconSize | undefined;

  /**
   * Color from the theme: primary, secondary, tertiary, disabled, accent,
   * info, success, warning, danger (or error), or a hue (blue, red, green,
   * gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text
   * color.
   * @attr tone
   */
  declare tone: IconTone | undefined;

  /**
   * Mirrors the icon in right-to-left text (arrows, chevrons, "back").
   * @attr flip-rtl
   */
  declare flipRtl: boolean;

  /**
   * Fills the shapes with the icon color as well as stroking them, for solid
   * glyphs (a filled star in a rating, a filled heart).
   * @attr filled
   */
  declare filled: boolean;

  #unsubscribe: (() => void) | undefined;

  constructor() {
    super();
    this.flipRtl = false;
    this.filled = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    // Redraw when the icon this element names is registered later.
    this.#unsubscribe = onIconsChange(() => {
      this.requestUpdate();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unsubscribe?.();
    this.#unsubscribe = undefined;
  }

  protected override updated(): void {
    const svg = this.renderRoot.querySelector<SVGSVGElement>('.svg');
    if (!svg) return;
    const icon = this.definition ? resolveIcon(this.definition) : getIcon(this.name);
    if (!icon) {
      svg.replaceChildren();
      if (this.name || this.definition) {
        warnOnce(
          `icon:${this.name ?? 'definition'}`,
          `<und-icon> has no icon "${this.name ?? ''}".`,
        );
      }
      return;
    }
    svg.setAttribute('viewBox', icon.viewBox);
    svg.replaceChildren(...buildIconNodes(this.ownerDocument, icon.nodes));
  }

  protected override render(): TemplateResult {
    const named = Boolean(this.label);
    return html`<svg
      part="svg"
      class="svg"
      viewBox="0 0 24 24"
      role=${named ? 'img' : nothing}
      aria-label=${named ? (this.label as string) : nothing}
      aria-hidden=${named ? nothing : 'true'}
      focusable="false"
    ></svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-icon': UndIcon;
  }
}
