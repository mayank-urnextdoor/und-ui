/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type OverlayScrim = 'dark' | 'light' | 'none';
export type OverlayPosition = 'fill' | 'bottom' | 'top';
export type OverlayAlign = 'start' | 'center' | 'end';
export type OverlayShowOn = 'always' | 'hover' | 'focus' | 'hover-or-focus';

/**
 * Lays content (a caption, a badge, actions) over media such as an image or a
 * video. The content sits on a scrim that keeps it readable; with
 * `scrim="dark"` (default) the content uses the dark colour scheme, with
 * `scrim="light"` the light one.
 *
 * `show-on="hover"` reveals the content while the pointer is over the media or
 * focus is inside it (so keyboard users reach the actions); touch screens,
 * which cannot hover, reveal it on focus. `open` controls it from code and
 * makes hidden content inert. Reduced motion removes the fade and slide.
 *
 * @summary Content laid over media, always shown or revealed on hover and focus.
 * @tag und-overlay
 *
 * @slot - The media (an image, a video, an `und-aspect-ratio`).
 * @slot content - What to lay over the media.
 *
 * @csspart scrim - The layer that holds the content.
 *
 * @cssprop [--und-overlay-scrim] - Scrim colour (overrides `scrim`).
 * @cssprop [--und-overlay-padding] - Padding around the content (default 12px).
 * @cssprop [--und-overlay-radius] - Corner radius of the media frame.
 */
export class UndOverlay extends UndElement {
  static override tagName = 'und-overlay';
  /** @internal Inherits the surrounding type, not the shared host type. */
  protected static override inheritsType = true;

  static override properties = {
    scrim: { reflect: true },
    position: { reflect: true },
    align: { reflect: true },
    showOn: { reflect: true, attribute: 'show-on' },
    open: {
      reflect: true,
      converter: {
        fromAttribute: (value: string | null) => (value === null ? undefined : value !== 'false'),
        toAttribute: (value: boolean | undefined) => (value === undefined ? null : String(value)),
      },
    },
  };

  static override styles = css`
    @layer und.components {
      :host {
        position: relative;
        display: inline-block;
        max-inline-size: 100%;
        overflow: clip;
        vertical-align: top;
        border-radius: var(--und-overlay-radius, 0);
      }

      :host([hidden]) {
        display: none;
      }

      ::slotted(:not([slot])) {
        display: block;
        max-inline-size: 100%;
      }

      .scrim {
        --_fade: var(--und-duration-fast, 175ms);

        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        gap: var(--und-space-2, 0.5rem);
        align-items: flex-end;
        justify-content: flex-start;
        box-sizing: border-box;
        padding: var(--und-overlay-padding, var(--und-space-3, 0.75rem));
        background: var(--und-overlay-scrim, var(--und-bg-overlay, #0b0d1673));
        color: var(--und-fg-default, #fff);
        opacity: 1;
        transform: none;
        transition:
          opacity var(--_fade) var(--und-motion-ease-move, cubic-bezier(0.4, 0, 0.2, 1)),
          visibility var(--_fade) allow-discrete,
          transform var(--_fade) var(--und-motion-ease-move, cubic-bezier(0.4, 0, 0.2, 1));
      }

      :host([scrim='light']) .scrim {
        background: var(--und-overlay-scrim, color-mix(in srgb, white 60%, transparent));
      }

      :host([scrim='none']) .scrim {
        background: var(--und-overlay-scrim, transparent);
      }

      :host([position='bottom']) .scrim {
        inset: auto 0 0;
      }

      :host([position='top']) .scrim {
        inset: 0 0 auto;
      }

      :host([align='start']) .scrim {
        align-items: flex-start;
      }

      :host([align='center']) .scrim {
        align-items: center;
        justify-content: center;
      }

      /* Revealed on hover or focus: faded and clipped but still focusable, so
         keyboard focus can reach the content and reveal it (as Astryx). */
      :host([show-on]:not([show-on='always']):not([open])) .scrim {
        opacity: 0;
        clip-path: inset(50%);
        pointer-events: none;
      }

      /* Hidden from code: not shown, not focusable (inert). */
      :host([open='false']) .scrim {
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
      }

      :host([position='bottom'][show-on]:not([show-on='always']):not([open])) .scrim,
      :host([position='bottom'][open='false']) .scrim {
        transform: translateY(100%);
      }

      :host([position='top'][show-on]:not([show-on='always']):not([open])) .scrim,
      :host([position='top'][open='false']) .scrim {
        transform: translateY(-100%);
      }

      @media (hover: hover) {
        :host(:is([show-on='hover'], [show-on='hover-or-focus']):not([open]):hover) .scrim {
          opacity: 1;
          clip-path: none;
          pointer-events: auto;
          transform: none;
        }
      }

      :host([show-on]:not([show-on='always']):not([open]):focus-within) .scrim {
        opacity: 1;
        clip-path: none;
        pointer-events: auto;
        transform: none;
      }

      @media (prefers-reduced-motion: reduce) {
        .scrim {
          --_fade: 0ms;
        }
      }

      @media (forced-colors: active) {
        .scrim {
          background: Canvas;
          color: CanvasText;
        }
      }
    }
  `;

  /**
   * The scrim behind the content: `dark` (default; content in the dark
   * scheme), `light` (content in the light scheme) or `none`.
   * @attr scrim
   */
  declare scrim: OverlayScrim;

  /**
   * Where the content layer sits: `fill` (default, the whole media), `bottom`
   * or `top` (a strip that hugs its content).
   * @attr position
   */
  declare position: OverlayPosition;

  /**
   * Horizontal alignment of the content: `start`, `center` or `end` (default).
   * `center` also centres it vertically in a `fill` layer.
   * @attr align
   */
  declare align: OverlayAlign;

  /**
   * When the content shows: `always` (default), `hover` (pointer over the
   * media, or focus inside it), `hover-or-focus` (the same) or `focus`.
   * @attr show-on
   */
  declare showOn: OverlayShowOn;

  /**
   * Controls visibility from code: `open` shows the content, `open="false"`
   * hides it (and makes it inert). Unset follows `show-on`.
   * @attr open
   */
  declare open: boolean | undefined;

  constructor() {
    super();
    this.scrim = 'dark';
    this.position = 'fill';
    this.align = 'end';
    this.showOn = 'always';
    this.open = undefined;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('scrim')) this.#syncScheme();
  }

  /** Content on a dark or light scrim reads the matching colour scheme tokens. */
  #syncScheme(): void {
    const scheme = this.scrim === 'dark' ? 'dark' : this.scrim === 'light' ? 'light' : null;
    for (const element of this.#content()) {
      if (element.dataset['undOverlayMode'] === undefined && element.hasAttribute('data-und-mode'))
        continue;
      if (scheme) {
        element.dataset['undMode'] = scheme;
        element.dataset['undOverlayMode'] = '';
      } else if (element.dataset['undOverlayMode'] !== undefined) {
        delete element.dataset['undMode'];
        delete element.dataset['undOverlayMode'];
      }
    }
  }

  #content(): HTMLElement[] {
    return [...this.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && child.slot === 'content',
    );
  }

  protected override render(): TemplateResult {
    return html`<slot></slot>
      <div part="scrim" class="scrim" ?inert=${this.open === false}>
        <slot name="content" @slotchange=${() => this.#syncScheme()}></slot>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-overlay': UndOverlay;
  }
}
