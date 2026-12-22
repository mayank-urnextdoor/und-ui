import { html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { safeHref } from '../../utils/safe-url.js';
import { deepActiveElement } from '../../utils/ssr-safe.js';
import { paginationStyles } from './pagination.styles.js';

/** Detail of the cancelable `und-page-change` event. */
export interface PageChangeDetail {
  page: number;
}

export type PaginationItem = number | 'gap';

const toInt = (value: unknown, fallback: number): number => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? n : fallback;
};

const range = (from: number, to: number): number[] =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

const clamp = (n: number, min: number, max: number): number => Math.min(Math.max(n, min), max);

/**
 * Pages to show: the first and last `boundaries` pages, `siblings` pages on
 * each side of the current one, and `'gap'` for elided runs. The item count
 * stays constant while the current page moves, so the control does not jump.
 */
export function paginationItems(
  page: number,
  total: number,
  siblings = 1,
  boundaries = 1,
): PaginationItem[] {
  if (total <= 2 * boundaries + 2 * siblings + 3) return range(1, total);
  const start = clamp(page - siblings, boundaries + 2, total - boundaries - 1 - 2 * siblings);
  const end = clamp(page + siblings, boundaries + 2 + 2 * siblings, total - boundaries - 1);
  return [
    ...range(1, boundaries),
    start > boundaries + 2 ? 'gap' : boundaries + 1,
    ...range(start, end),
    end < total - boundaries - 1 ? 'gap' : total - boundaries,
    ...range(total - boundaries + 1, total),
  ];
}

const chevron = (d: string): TemplateResult =>
  html`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    ${svg`<path d=${d} />`}
  </svg>`;

interface ControlOptions {
  part: string;
  label: string;
  current?: boolean;
  disabled?: boolean;
}

/**
 * Pagination for a list split into pages. With `href-template` every page is
 * a real link (shareable, crawlable); without it the pages are buttons and the
 * component updates `page` itself. Either way `und-page-change` fires first
 * and can be canceled (for client-side routing).
 *
 * @summary Moves between the pages of a long list.
 * @tag und-pagination
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart list - The `<ul>` list.
 * @csspart page - Each page link or button.
 * @csspart previous - The previous-page control.
 * @csspart next - The next-page control.
 * @csspart gap - The ellipsis between page runs (its list item is hidden from assistive technology).
 *
 * @cssprop [--und-pagination-gap] - Gap between items.
 * @cssprop [--und-pagination-item-size] - Minimum inline and block size of each item.
 * @cssprop [--und-pagination-radius] - Corner radius of each item.
 * @cssprop [--und-pagination-font-size] - Font size.
 * @cssprop [--und-pagination-hover-bg] - Item background on hover.
 * @cssprop [--und-pagination-selected-bg] - Background of the current page.
 * @cssprop [--und-pagination-selected-font-weight] - Font weight of the current page.
 *
 * @fires {CustomEvent<PageChangeDetail>} und-page-change - Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself.
 */
export class UndPagination extends UndElement {
  static override tagName = 'und-pagination';
  static override styles = paginationStyles;

  static override properties = {
    page: { type: Number, reflect: true },
    total: { type: Number, reflect: true },
    siblings: { type: Number },
    boundaries: { type: Number },
    hrefTemplate: { attribute: 'href-template' },
    label: {},
    previousLabel: { attribute: 'previous-label' },
    nextLabel: { attribute: 'next-label' },
    pageLabel: { attribute: 'page-label' },
    variant: { reflect: true },
    pageSize: { type: Number, attribute: 'page-size' },
    pageSizeOptions: { attribute: 'page-size-options' },
    size: { reflect: true },
    pageSizeLabel: { attribute: 'page-size-label' },
    itemCount: { type: Number, attribute: 'item-count' },
    compactLabel: { attribute: 'compact-label' },
    countLabel: { attribute: 'count-label' },
  };

  /**
   * The current page (1-based).
   * @attr page
   */
  declare page: number;

  /**
   * Number of pages.
   * @attr total
   */
  declare total: number;

  /**
   * Pages shown on each side of the current page.
   * @attr siblings
   */
  declare siblings: number;

  /**
   * Pages always shown at the start and the end.
   * @attr boundaries
   */
  declare boundaries: number;

  /**
   * URL pattern for page links; `{page}` is replaced by the page number (for
   * example `?page={page}`). Without it, pages are buttons. Only http(s),
   * mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`).
   * @attr href-template
   */
  declare hrefTemplate: string | undefined;

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Accessible name of the previous-page control (localise it).
   * @attr previous-label
   */
  declare previousLabel: string;

  /**
   * Accessible name of the next-page control (localise it).
   * @attr next-label
   */
  declare nextLabel: string;

  /**
   * Accessible name of each page; `{page}` is replaced by the formatted number.
   * @attr page-label
   */
  declare pageLabel: string;

  /**
   * What sits between the previous and next controls: numbered `pages` (default), a row of `dots` (one per page), `compact` text such as "Page 5 of 10", or `count` text such as "21–40 of 200" (needs `page-size` and `item-count`).
   * @attr variant
   */
  declare variant: 'pages' | 'dots' | 'compact' | 'count';

  /**
   * Items per page, for the `count` variant.
   * @attr page-size
   */
  declare pageSize: number | undefined;

  /**
   * Comma-separated page sizes (`10,25,50`). Shows a page-size select;
   * choosing a size fires `und-page-size-change` and resets to page 1.
   * @attr page-size-options
   */
  declare pageSizeOptions: string | undefined;

  /**
   * Control size: `md` (default) or `sm`.
   * @attr size
   */
  declare size: 'sm' | 'md';

  /**
   * Accessible name of the page-size select.
   * @attr page-size-label
   */
  declare pageSizeLabel: string;

  /**
   * Total items, for the `count` variant.
   * @attr item-count
   */
  declare itemCount: number | undefined;

  /**
   * Text of the `compact` variant; `{page}` and `{total}` are replaced.
   * @attr compact-label
   */
  declare compactLabel: string;

  /**
   * Text of the `count` variant; `{start}`, `{end}` and `{count}` are replaced.
   * @attr count-label
   */
  declare countLabel: string;

  readonly #locale = new LocaleDirController(this);
  #refocus = false;

  constructor() {
    super();
    this.page = 1;
    this.total = 1;
    this.siblings = 1;
    this.boundaries = 1;
    this.label = 'Pagination';
    this.previousLabel = 'Previous page';
    this.nextLabel = 'Next page';
    this.pageLabel = 'Page {page}';
    this.variant = 'pages';
    this.size = 'md';
    this.pageSizeLabel = 'Items per page';
    this.compactLabel = 'Page {page} of {total}';
    this.countLabel = '{start}–{end} of {count}';
  }

  protected override updated(): void {
    if (this.#refocus) {
      this.#refocus = false;
      this.renderRoot.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
    }
  }

  #format(n: number): string {
    try {
      return new Intl.NumberFormat(this.#locale.lang || undefined).format(n);
    } catch {
      return String(n);
    }
  }

  #go(target: number, event: Event): void {
    if (target === this.page) return;
    const proceed = this.emit<PageChangeDetail>(
      'und-page-change',
      { page: target },
      { cancelable: true },
    );
    if (!proceed) {
      event.preventDefault();
      return;
    }
    // Keep keyboard users on the control: the clicked item may re-render with
    // another number or become disabled.
    this.#refocus = !this.hrefTemplate && this.renderRoot.contains(deepActiveElement());
    this.page = target;
  }

  #control(target: number, content: TemplateResult | string, options: ControlOptions) {
    const { part, label, current = false, disabled = false } = options;
    const onClick = (event: Event): void => this.#go(target, event);
    if (!this.hrefTemplate) {
      return html`<button
        part=${part}
        class="item"
        type="button"
        aria-label=${label}
        aria-current=${current ? 'page' : nothing}
        ?disabled=${disabled}
        @click=${onClick}
      >
        ${content}
      </button>`;
    }
    if (disabled) {
      return html`<a part=${part} class="item" role="link" aria-disabled="true" aria-label=${label}
        >${content}</a
      >`;
    }
    return html`<a
      part=${part}
      class="item"
      href=${safeHref(this.hrefTemplate.replaceAll('{page}', String(target))) ?? nothing}
      aria-label=${label}
      aria-current=${current ? 'page' : nothing}
      @click=${onClick}
      >${content}</a
    >`;
  }

  protected override render(): TemplateResult {
    const derived =
      !this.hasAttribute('total') && this.itemCount !== undefined
        ? Math.ceil(toInt(this.itemCount, 0) / Math.max(1, toInt(this.pageSize, 1)))
        : toInt(this.total, 1);
    const total = Math.max(1, derived);
    const page = clamp(toInt(this.page, 1), 1, total);
    const items = paginationItems(
      page,
      total,
      Math.max(0, toInt(this.siblings, 1)),
      Math.max(1, toInt(this.boundaries, 1)),
    );
    const sizes = (this.pageSizeOptions ?? '')
      .split(',')
      .map((n) => Number.parseInt(n, 10))
      .filter((n) => n > 0);
    return html`<nav part="nav" class="root" aria-label=${this.label}>
      <ul part="list" class="list">
        <li>
          ${this.#control(page - 1, chevron('m15 18-6-6 6-6'), {
            part: 'previous',
            label: this.previousLabel,
            disabled: page <= 1,
          })}
        </li>
        ${this.#middle(page, total, items)}
        <li>
          ${this.#control(page + 1, chevron('m9 18 6-6-6-6'), {
            part: 'next',
            label: this.nextLabel,
            disabled: page >= total,
          })}
        </li>
      </ul>
      ${
        sizes.length
          ? html`<select
              part="page-size"
              class="size-select"
              aria-label=${this.pageSizeLabel}
              @change=${(event: Event): void => {
                const value = Number((event.target as HTMLSelectElement).value);
                if (this.emit('und-page-size-change', { pageSize: value }, { cancelable: true })) {
                  this.pageSize = value;
                  this.page = 1;
                }
              }}
            >
              ${sizes.map(
                (n) =>
                  html`<option value=${n} ?selected=${n === toInt(this.pageSize, 0)}>${n}</option>`,
              )}
            </select>`
          : nothing
      }
    </nav>`;
  }

  /** The part between the previous and next controls, by variant. */
  #middle(
    page: number,
    total: number,
    items: (number | 'gap')[],
  ): TemplateResult | TemplateResult[] {
    if (this.variant === 'compact' || this.variant === 'count') {
      const count = Math.max(0, toInt(this.itemCount, 0));
      const size = Math.max(1, toInt(this.pageSize, 1));
      const text =
        this.variant === 'compact'
          ? this.compactLabel
              .replaceAll('{page}', this.#format(page))
              .replaceAll('{total}', this.#format(total))
          : this.countLabel
              .replaceAll('{start}', this.#format(count === 0 ? 0 : (page - 1) * size + 1))
              .replaceAll('{end}', this.#format(Math.min(count, page * size)))
              .replaceAll('{count}', this.#format(count));
      return html`<li part="status" class="status">${text}</li>`;
    }
    if (this.variant === 'dots') {
      return Array.from(
        { length: total },
        (_, index) =>
          html`<li>
            ${this.#control(index + 1, html`<span class="dot" aria-hidden="true"></span>`, {
              part: 'dot',
              label: this.pageLabel.replaceAll('{page}', this.#format(index + 1)),
              current: index + 1 === page,
            })}
          </li>`,
      );
    }
    return items.map((item) =>
      item === 'gap'
        ? html`<li aria-hidden="true"><span part="gap" class="item gap">…</span></li>`
        : html`<li>
            ${this.#control(item, this.#format(item), {
              part: 'page',
              label: this.pageLabel.replaceAll('{page}', this.#format(item)),
              current: item === page,
            })}
          </li>`,
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-pagination': UndPagination;
  }
}
