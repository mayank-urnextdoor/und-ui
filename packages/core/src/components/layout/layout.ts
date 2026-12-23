/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { SlotPresenceController } from '../shared/slot-presence.js';
import { spaceRules } from '../shared/layout.js';
import { isServer } from '../../utils/ssr-safe.js';

/** `und-resize-handle` loads on first use: only resizable panels need it. */
let handleLoad: Promise<unknown> | undefined;

export type LayoutHeight = 'fill' | 'auto';

/**
 * Arranges a page or a bounded container into header, start panel, content,
 * end panel and footer. The content scrolls inside the layout (`height="fill"`,
 * the default) or the page scrolls (`height="auto"`). Regions without content
 * take no space, the panels sit at the inline start and end (mirrored in
 * RTL), and header, footer and content share one inset.
 *
 * `content-width` caps the readable width: the header, content and footer
 * insets grow so their children line up to that width, while the scrollbar
 * stays at the outer edge. With side panels the panels keep the outer edges.
 * `und-app-shell` owns the page landmarks; this is the plain arrangement
 * primitive, so it adds no roles. Give a panel a name with `start-label` or
 * `end-label` to expose it as a labelled region. A content region that
 * scrolls needs a focusable child or `tabindex="0"` on a wrapper so keyboard
 * users can scroll it.
 *
 * @summary Header, start, content, end and footer regions with scroll containment.
 * @tag und-layout
 *
 * @slot - The main content.
 * @slot header - Top region.
 * @slot start - Panel at the inline start.
 * @slot end - Panel at the inline end.
 * @slot footer - Bottom region.
 *
 * @csspart base - The layout box.
 * @csspart header - The header region.
 * @csspart start - The start panel.
 * @csspart content - The scrolling content region.
 * @csspart end - The end panel.
 * @csspart footer - The footer region.
 * @csspart start-handle - The resize handle of the start panel (`start-resizable`).
 * @csspart end-handle - The resize handle of the end panel (`end-resizable`).
 *
 * @cssprop [--und-layout-content-width] - Maximum aligned width (same as `content-width`).
 * @cssprop [--und-layout-start-width] - Width of the start panel (default: fits its content).
 * @cssprop [--und-layout-end-width] - Width of the end panel (default: fits its content).
 * @cssprop [--und-layout-divider-color] - Color of the dividers.
 */
export class UndLayout extends UndElement {
  static override tagName = 'und-layout';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    height: { reflect: true },
    contentWidth: { attribute: 'content-width' },
    padding: { reflect: true },
    contentPadding: { reflect: true, attribute: 'content-padding' },
    dividers: { type: Boolean, reflect: true },
    startLabel: { attribute: 'start-label' },
    endLabel: { attribute: 'end-label' },
    startResizable: { type: Boolean, attribute: 'start-resizable', reflect: true },
    endResizable: { type: Boolean, attribute: 'end-resizable', reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        /* Inside a card the layout bleeds over the card border too (the full
           padding token, border included), so a full-bleed region meets the edge. */
        --_pad: var(
          --und-layout-padding,
          var(--und-container-pad, var(--und-container-inset, var(--und-space-4, 1rem)))
        );
        /* Between regions the gap is the full container padding; the outer edges lose the card border. */
        --_pin: var(--und-layout-padding, var(--und-container-pad, var(--_pad)));
        --_bleed: var(--und-container-pad, var(--und-container-inset, 0px));
        --_cw: var(--und-layout-content-width, 100%);
        --_line: var(--und-layout-divider-color, var(--und-border-subtle, #d9d9e0));

        display: block;
        min-inline-size: 0;
        min-block-size: 0;
        /* Inside a card (or section) the layout escapes its padding and reads it as the region inset. */
        margin: calc(-1 * var(--_bleed));
        block-size: calc(100% + 2 * var(--_bleed));
      }

      :host([hidden]) {
        display: none;
      }

      :host([height='auto']) {
        block-size: auto;
        min-block-size: calc(100% + 2 * var(--_bleed));
      }

      ${spaceRules((step) => `:host([padding='${step}'])`, '--_pad')}

      :host([padding]) {
        --_pin: var(--_pad);
      }
      ${spaceRules((step) => `:host([content-padding='${step}'])`, '--_cpad')}

      :host([content-padding='0']) {
        --_cpad: 0px;
      }

      /* A length, not a bare 0: max() and calc() below need units. */
      :host([padding='0']) {
        --_pad: 0px;
      }

      .layout {
        --und-container-inset: 0px;
        --und-container-pad: 0px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        block-size: 100%;
        min-block-size: 0;
      }

      :host([height='auto']) .layout {
        block-size: auto;
        min-block-size: 100%;
      }

      [hidden] {
        display: none !important;
      }

      .header,
      .footer,
      .content {
        box-sizing: border-box;
        padding-block: var(--_pad);
        padding-inline: max(var(--_pad), calc((100% - var(--_cw)) / 2));
      }

      /* Without a divider the header and footer hand their gap to the content. */
      .header {
        flex: none;
        padding-block-end: 0;
      }

      .footer {
        flex: none;
        padding-block-start: 0;
      }

      :host([dividers]) .header {
        padding-block: var(--_pad) var(--_pin);
      }

      :host([dividers]) .footer {
        padding-block: var(--_pin) var(--_pad);
      }

      .header:not([hidden]) + .middle .content {
        padding-block-start: var(--_cpad, var(--_pin));
      }

      .middle:has(+ .footer:not([hidden])) .content {
        padding-block-end: var(--_cpad, var(--_pin));
      }

      :host([dividers]) .header {
        border-block-end: var(--und-border-width-thin, 1px) solid var(--_line);
      }

      :host([dividers]) .footer {
        border-block-start: var(--und-border-width-thin, 1px) solid var(--_line);
      }

      .middle {
        display: flex;
        flex: 1;
        min-block-size: 0;
      }

      /* With a content width the middle row sizes from its container, not its
         content: in a shrink-to-fit parent the layout takes the width of its
         header and footer, and long text wraps inside it. */
      :host([content-width]) .middle {
        container-type: inline-size;
      }

      /* Holds the handle's line until it loads (on first use). */
      und-resize-handle:not(:defined) {
        display: block;
        flex: none;
        inline-size: var(--und-resize-handle-line, var(--und-border-width, 1px));
      }

      .panel {
        box-sizing: border-box;
        flex: none;
        overflow: auto;
        padding: var(--_pad);
      }

      /* Side panels hug their content unless a width is set. */
      .start {
        inline-size: var(--und-layout-start-width, auto);
      }

      .end {
        inline-size: var(--und-layout-end-width, auto);
      }

      :host([dividers]) .start {
        border-inline-end: var(--und-border-width-thin, 1px) solid var(--_line);
      }

      :host([dividers]) .end {
        border-inline-start: var(--und-border-width-thin, 1px) solid var(--_line);
      }

      /* A resizable panel keeps its own edge divider as the handle's line. */
      :host([start-resizable]) .start,
      :host([end-resizable]) .end {
        border-inline: 0;
      }

      .content {
        padding-block: var(--_cpad, var(--_pad));
        padding-inline: max(var(--_cpad, var(--_pad)), calc((100% - var(--_cw)) / 2));
        flex: 1;
        min-inline-size: 0;
        min-block-size: 0;
        overflow: auto;
      }

      :host([height='auto']) .content,
      :host([height='auto']) .panel {
        overflow: visible;
      }
    }
  `;

  /**
   * `fill` fits the container and scrolls the content inside; `auto` grows
   * with the content and lets the page scroll.
   * @attr height
   */
  declare height: LayoutHeight;

  /**
   * Maximum width the header, content and footer children align to, as any
   * CSS length (`60ch`, `960px`).
   * @attr content-width
   */
  declare contentWidth: string | undefined;

  /**
   * Inset of the regions, a space token step (`0` is full bleed).
   * @attr padding
   */
  declare padding: string | undefined;

  /**
   * Inset of the content region only (a space step). `0` lets children such
   * as `und-section` run edge to edge while the header and footer keep `padding`.
   * @attr content-padding
   */
  declare contentPadding: string | undefined;

  /**
   * Draws a divider between the header, the footer and the panels and the rest.
   * @attr dividers
   */
  declare dividers: boolean;

  /**
   * Names the start panel and exposes it as a region.
   * @attr start-label
   */
  declare startLabel: string | undefined;

  /**
   * Names the end panel and exposes it as a region.
   * @attr end-label
   */
  declare endLabel: string | undefined;

  /**
   * Adds a draggable, keyboard-operable handle that resizes the start panel.
   * @attr start-resizable
   */
  declare startResizable: boolean;

  /**
   * Adds a draggable, keyboard-operable handle that resizes the end panel.
   * @attr end-resizable
   */
  declare endResizable: boolean;

  readonly #presence = new SlotPresenceController(this);

  constructor() {
    super();
    this.height = 'fill';
    this.dividers = false;
    this.startResizable = false;
    this.endResizable = false;
  }

  /** Resolves after the update and, with a resizable panel, once the handle is defined. */
  protected override async getUpdateComplete(): Promise<boolean> {
    const result = await super.getUpdateComplete();
    if (handleLoad && (this.startResizable || this.endResizable)) await handleLoad;
    return result;
  }

  protected override willUpdate(): void {
    if ((this.startResizable || this.endResizable) && !isServer) {
      void (handleLoad ??= import('../../resize-handle.js'));
    }
  }

  protected override updated(): void {
    if (this.contentWidth) this.style.setProperty('--_cw', this.contentWidth);
    else this.style.removeProperty('--_cw');
  }

  protected override render(): TemplateResult {
    const slotted = this.#presence.onSlotChange;
    const startLabel = this.startLabel || undefined;
    const endLabel = this.endLabel || undefined;
    return html`<div part="base" class="layout">
      <div part="header" class="header" ?hidden=${!this.#presence.has('header')}>
        <slot name="header" @slotchange=${slotted}></slot>
      </div>
      <div class="middle">
        <div
          id="start"
          part="start"
          class="panel start"
          role=${startLabel ? 'region' : nothing}
          aria-label=${startLabel ?? nothing}
          ?hidden=${!this.#presence.has('start')}
        >
          <slot name="start" @slotchange=${slotted}></slot>
        </div>
        ${
          this.startResizable && this.#presence.has('start')
            ? html`<und-resize-handle
                part="start-handle"
                for="start"
                label=${this.startLabel ? `Resize ${this.startLabel}` : 'Resize start panel'}
                min="10"
                max="50"
              ></und-resize-handle>`
            : nothing
        }
        <div part="content" class="content"><slot></slot></div>
        ${
          this.endResizable && this.#presence.has('end')
            ? html`<und-resize-handle
                part="end-handle"
                for="end"
                reverse
                label=${this.endLabel ? `Resize ${this.endLabel}` : 'Resize end panel'}
                min="10"
                max="50"
              ></und-resize-handle>`
            : nothing
        }
        <div
          id="end"
          part="end"
          class="panel end"
          role=${endLabel ? 'region' : nothing}
          aria-label=${endLabel ?? nothing}
          ?hidden=${!this.#presence.has('end')}
        >
          <slot name="end" @slotchange=${slotted}></slot>
        </div>
      </div>
      <div part="footer" class="footer" ?hidden=${!this.#presence.has('footer')}>
        <slot name="footer" @slotchange=${slotted}></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-layout': UndLayout;
  }
}
