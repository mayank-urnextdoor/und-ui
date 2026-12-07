import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { linkRel, safeHref } from '../../utils/safe-url.js';

export type LinkVariant = 'inline' | 'standalone' | 'subtle';
export type LinkUnderline = 'always' | 'hover';

/**
 * A native link (`<a href>`) with UND styling. Links that open a new tab get
 * `rel="noopener noreferrer"`, an external-link icon and a visually hidden
 * "(opens in new tab)" note in their accessible name. Only http(s),
 * mailto, tel and relative URLs are linked; opt in to other schemes with
 * `setAllowedUrlSchemes()`.
 *
 * For server-rendered pages without JavaScript, use the `.und-link` class from
 * `@und-ui/css` on a plain `<a>`.
 *
 * @summary Navigates to another page or resource.
 * @tag und-link
 *
 * @slot - The link text.
 *
 * @csspart base - The native `<a>` element.
 * @csspart external-icon - The icon shown when the link opens a new tab.
 *
 * @cssprop [--und-link-underline-offset-indic] - Underline offset for Indic scripts (hi, mr, bn, ta and others).
 * @cssprop [--und-link-color] - Text color.
 * @cssprop [--und-link-color-visited] - Visited color (inline variant).
 */
export class UndLink extends UndElement {
  static override tagName = 'und-link';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;
  static override shadowRootOptions: ShadowRootInit = {
    ...UndElement.shadowRootOptions,
    delegatesFocus: true,
  };
  static override referenceTarget = 'control';

  static override properties = {
    href: {},
    target: {},
    rel: {},
    download: {},
    variant: { reflect: true },
    underline: { reflect: true },
    newTabLabel: { attribute: 'new-tab-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .link {
        --_color: var(--und-link-color, var(--und-link-default, #4b4dd5));

        color: var(--_color);
        font: inherit;
        text-decoration-line: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 0.2em;
        border-radius: var(--und-radius-xs, 2px);
        cursor: pointer;
      }

      /* Indic scripts hang vowel signs and nukta below the baseline: lower the line. */
      :host(
          :is(
            :lang(hi),
            :lang(mr),
            :lang(ne),
            :lang(bn),
            :lang(gu),
            :lang(pa),
            :lang(ta),
            :lang(te),
            :lang(kn),
            :lang(ml),
            :lang(or),
            :lang(as),
            :lang(sa),
            :lang(kok)
          )
        )
        .link,
      .link:is(
        :lang(hi),
        :lang(mr),
        :lang(ne),
        :lang(bn),
        :lang(gu),
        :lang(pa),
        :lang(ta),
        :lang(te),
        :lang(kn),
        :lang(ml),
        :lang(or),
        :lang(as),
        :lang(sa),
        :lang(kok)
      ) {
        text-decoration-skip-ink: auto;
        text-underline-offset: var(--und-link-underline-offset-indic, 0.35em);
      }

      .link:visited {
        color: var(--und-link-color-visited, var(--und-link-visited, #a62d72));
      }

      .link:hover {
        text-decoration-line: underline;
        text-decoration-thickness: 2px;
      }

      .link:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #4b4dd5);
        outline-offset: var(--und-focus-offset, 2px);
      }

      :host([variant='standalone']) .link {
        font-weight: inherit;
        text-decoration-line: none;
      }

      :host([variant='subtle']) .link {
        --_color: var(--und-link-color, inherit);

        text-decoration-line: none;
      }

      :host([variant='standalone']) .link:visited,
      :host([variant='subtle']) .link:visited {
        color: var(--_color);
      }

      :host([variant='standalone']) .link:hover,
      :host([variant='subtle']) .link:hover,
      :host([underline='always']) .link {
        text-decoration-line: underline;
      }

      :host([underline='hover']) .link:not(:hover) {
        text-decoration-line: none;
      }

      .icon {
        display: inline-block;
        inline-size: 0.8em;
        block-size: 0.8em;
        margin-inline-start: 0.2em;
        vertical-align: -0.05em;
      }

      .icon:dir(rtl) {
        transform: scaleX(-1);
      }

      .hidden {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        margin: -1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      @media (forced-colors: active) {
        .link,
        .link:visited {
          color: LinkText;
        }

        .link:focus-visible {
          outline-color: Highlight;
        }
      }
    }
  `;

  /**
   * Destination URL. Only http(s), mailto, tel and relative URLs are linked
   * (opt in to more with `setAllowedUrlSchemes()`).
   * @attr href
   */
  declare href: string | undefined;

  /**
   * Browsing context. Any target other than `_self`, `_parent` or `_top` adds
   * `rel="noopener noreferrer"`; `_blank` also adds an icon and
   * a "(opens in new tab)" note for assistive technology.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Link relationship tokens.
   * @attr rel
   */
  declare rel: string | undefined;

  /**
   * Downloads the resource, optionally under this file name.
   * @attr download
   */
  declare download: string | undefined;

  /**
   * `inline` sits in running text and is always underlined; `standalone` is a
   * link on its own line (underline on hover); `subtle` takes the surrounding
   * text color.
   * @attr variant
   */
  declare variant: LinkVariant;

  /**
   * Overrides the variant's underline. Inline links in body text should stay
   * underlined (WCAG 1.4.1).
   * @attr underline
   */
  declare underline: LinkUnderline | undefined;

  /**
   * Text appended for assistive technology when `target="_blank"`. Localize it.
   * @attr new-tab-label
   */
  declare newTabLabel: string;

  constructor() {
    super();
    this.variant = 'inline';
    this.newTabLabel = '(opens in new tab)';
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('href') && this.href != null && safeHref(this.href) === undefined) {
      warnOnce('unsafe-href:und-link', '<und-link> ignored an unsafe href.');
    }
  }

  protected override render(): TemplateResult {
    const href = safeHref(this.href);
    const newTab = this.target?.toLowerCase() === '_blank';
    return html`<a
      id="control"
      part="base"
      class="link"
      href=${href ?? nothing}
      target=${this.target || nothing}
      rel=${linkRel(this.target, this.rel) ?? nothing}
      download=${this.download ?? nothing}
      ><slot></slot>${
        newTab
          ? html`<svg
                part="external-icon"
                class="icon"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M9 2.5h4.5V7M13.5 2.5 7 9M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3"
                /></svg
              ><span class="hidden"> ${this.newTabLabel}</span>`
          : nothing
      }</a
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-link': UndLink;
  }
}
