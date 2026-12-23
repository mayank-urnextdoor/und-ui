/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { highlightLines, languageForPath, type TokenRun } from '../code-block/highlight.js';
import { diffTexts, type DiffFile, type DiffLine } from './diff.js';

export type CodeDiffViewMode = 'unified' | 'split';
export type CodeDiffSide = 'old' | 'new';

/** Detail of `und-line-click`: the line whose number was pressed. */
export interface CodeDiffLineDetail {
  side: CodeDiffSide;
  lineNumber: number;
}

/** Text of the built-in labels; override any of them to localize. */
export interface CodeDiffStrings {
  added: string;
  deleted: string;
  /** Spoken stats; `{added}` and `{removed}` are replaced. */
  stats: string;
  noChanges: string;
  oldLine: string;
  newLine: string;
  change: string;
  code: string;
  addedLine: string;
  removedLine: string;
}

const DEFAULT_STRINGS: CodeDiffStrings = {
  added: 'Added',
  deleted: 'Deleted',
  stats: '{added} lines added, {removed} lines removed',
  noChanges: 'No changes',
  oldLine: 'Old line',
  newLine: 'New line',
  change: 'Change',
  code: 'Code',
  addedLine: 'Added',
  removedLine: 'Removed',
};

const CHEVRON = svg`<path d="m9 18 6-6-6-6"/>`;

type Range = readonly [number, number];

/** Splits highlighted runs at the changed ranges and wraps the changed parts. */
function renderLine(runs: readonly TokenRun[], emphasis: readonly Range[] | undefined): unknown[] {
  const out: unknown[] = [];
  let offset = 0;
  const marks = emphasis ?? [];
  for (const [type, text] of runs) {
    const end = offset + text.length;
    const cuts = new Set<number>([offset, end]);
    for (const [s, e] of marks) {
      if (s > offset && s < end) cuts.add(s);
      if (e > offset && e < end) cuts.add(e);
    }
    const points = [...cuts].sort((x, y) => x - y);
    for (let i = 0; i < points.length - 1; i++) {
      const from = points[i] as number;
      const to = points[i + 1] as number;
      const piece = text.slice(from - offset, to - offset);
      const inner = type ? html`<span class=${`tok-${type}`}>${piece}</span>` : piece;
      const changed = marks.some(([s, e]) => from >= s && to <= e);
      out.push(changed ? html`<span class="chg">${inner}</span>` : inner);
    }
    offset = end;
  }
  return out;
}

/**
 * Shows the changes between two versions of a file, like a code review:
 * a header with the path, the status ("Added", "Deleted") and the
 * added/removed line counts, then `@@` hunks with context lines, old and new
 * line numbers, `+`/`-` markers, tinted rows, syntax highlighting (from the
 * path's extension or `language`) and word-level marks on changed lines.
 *
 * Give the texts in `original` and `modified` (attributes or properties).
 * Leave `original` out for an added file and `modified` for a deleted one. The diff is
 * computed in the browser (Myers, like `git diff`); nothing is parsed as
 * HTML. `view-mode="split"` shows old and new side by side. The header's
 * chevron folds the file (`collapsed`); put controls such as a "Viewed"
 * checkbox in the `end` slot. With `line-actions`, line numbers are buttons
 * that fire `und-line-click`.
 *
 * The code area reads left to right in every page direction, as editors do.
 *
 * @summary Unified or split diff of two texts with word-level marks.
 * @tag und-code-diff
 *
 * @slot end - Controls at the end of the header (a "Viewed" checkbox, actions).
 *
 * @csspart base - The outer box.
 * @csspart header - The header row.
 * @csspart toggle - The fold button (chevron and path).
 * @csspart path - The file path.
 * @csspart status - The "Added"/"Deleted" label.
 * @csspart stats - The added and removed counts.
 * @csspart body - The scrolling code area.
 * @csspart table - The diff table.
 *
 * @cssprop [--und-code-diff-max-height] - Maximum height of the code area before it scrolls.
 * @cssprop [--und-code-diff-added-bg] - Tint of added rows (and of changed words, layered).
 * @cssprop [--und-code-diff-removed-bg] - Tint of removed rows (and of changed words, layered).
 * @cssprop [--und-code-diff-radius] - Corner radius.
 * @cssprop [--und-code-diff-hunk-bg] - Fill of the `@@` hunk header rows.
 *
 * @fires {CustomEvent<{ collapsed: boolean }>} und-toggle - The header chevron folded or unfolded the file.
 * @fires {CustomEvent<CodeDiffLineDetail>} und-line-click - A line number was pressed (with `line-actions`).
 */
export class UndCodeDiff extends UndElement {
  static override tagName = 'und-code-diff';

  static override properties = {
    original: {},
    modified: {},
    path: {},
    oldPath: { attribute: 'old-path' },
    language: { reflect: true },
    viewMode: { reflect: true, attribute: 'view-mode' },
    contextLines: { type: Number, attribute: 'context-lines' },
    collapsed: { type: Boolean, reflect: true },
    lineActions: { type: Boolean, reflect: true, attribute: 'line-actions' },
    wrap: { type: Boolean, reflect: true },
    toggleLabel: { attribute: 'toggle-label' },
    strings: { attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_added: var(
          --und-code-diff-added-bg,
          color-mix(in srgb, var(--und-status-success-bg, #bce0bb) 25%, transparent)
        );
        --_removed: var(
          --und-code-diff-removed-bg,
          color-mix(in srgb, var(--und-status-danger-bg, #ffc4be) 25%, transparent)
        );
        --_bg: var(--und-syntax-background, var(--und-bg-card, #fff));
        --_border: var(--und-border-subtle, #00000014);

        display: block;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      .root {
        display: flex;
        flex-direction: column;
        min-inline-size: 0;
        overflow: hidden;
        isolation: isolate;
        border: var(--und-border-width, 1px) solid var(--_border);
        border-radius: var(--und-code-diff-radius, var(--und-radius-element, 10px));
        background-color: var(--_bg);
        color: var(--und-fg-default, #111);
        font-family: var(--und-typeface-body, inherit);
      }

      .header {
        display: flex;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        min-inline-size: 0;
        padding-block: var(--und-space-2, 0.5rem);
        padding-inline: var(--und-space-3, 0.75rem);
        background-color: var(--und-bg-surface, #fff);
        color: var(--und-fg-default, #111);
        font-size: var(--und-type-supporting-size, 0.75rem);
        line-height: var(--und-type-supporting-leading, 1rem);
      }

      .header.divided {
        border-block-end: var(--und-border-width, 1px) solid var(--_border);
      }

      .toggle {
        display: flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-element, 10px);
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
      }

      .toggle:focus-visible,
      .ln-button:focus-visible {
        outline: var(--und-focus-width, 2px) solid var(--und-focus-ring, #0064e0);
        outline-offset: var(--und-focus-offset, 2px);
      }

      .chevron {
        display: inline-flex;
        flex: none;
        color: var(--und-fg-muted, #525252);
      }

      .chevron svg {
        inline-size: 12px;
        block-size: 12px;
        transition: transform var(--und-duration-fast, 175ms)
          var(--und-ease-standard, cubic-bezier(0.4, 0, 0.2, 1));
      }

      .chevron.open svg {
        transform: rotate(90deg);
      }

      :host(:dir(rtl)) .chevron {
        transform: scaleX(-1);
      }

      .path {
        min-inline-size: 0;
        overflow: hidden;
        font-family: var(--und-typeface-code, monospace);
        font-weight: var(--und-font-weight-medium, 500);
        white-space: nowrap;
        text-overflow: ellipsis;
        direction: ltr;
        unicode-bidi: isolate;
      }

      .status {
        display: inline-flex;
        flex: none;
        align-items: center;
        block-size: 20px;
        padding-inline: var(--und-space-2, 0.5rem);
        border-radius: var(--und-radius-inner, 0.375rem);
        background-color: var(--_sbg);
        color: var(--_sfg);
        font-size: var(--und-type-supporting-size, 0.75rem);
        font-weight: var(--und-font-weight-medium, 500);
      }

      .status.added {
        --_sbg: var(--und-tone-green-bg, #bce0bb);
        --_sfg: var(--und-tone-green-fg, #00490b);
      }

      .status.deleted {
        --_sbg: var(--und-tone-red-bg, #ffc4be);
        --_sfg: var(--und-tone-red-fg, #76000c);
      }

      .stats {
        display: inline-flex;
        flex: none;
        gap: var(--und-space-1, 0.25rem);
        font-family: var(--und-typeface-code, monospace);
        direction: ltr;
        unicode-bidi: isolate;
      }

      .stat-added {
        color: var(--und-status-success-fg, #00490b);
      }

      .stat-removed {
        color: var(--und-status-danger-fg, #8a0011);
      }

      .end {
        display: flex;
        flex: none;
        gap: var(--und-space-2, 0.5rem);
        align-items: center;
        margin-inline-start: auto;
      }

      .body[hidden] {
        display: none;
      }

      .viewport {
        min-inline-size: 0;
        max-block-size: var(--und-code-diff-max-height, none);
        overflow: auto;
        direction: ltr;
      }

      .message {
        padding-block: var(--und-space-3, 0.75rem);
        padding-inline: var(--und-space-4, 1rem);
        color: var(--und-syntax-punctuation, #525252);
        font-size: var(--und-type-supporting-size, 0.75rem);
        line-height: var(--und-type-supporting-leading, 1rem);
      }

      table {
        inline-size: max-content;
        min-inline-size: 100%;
        border-collapse: collapse;
        border-spacing: 0;
        color: var(--und-syntax-variable, inherit);
        font-family: var(--und-typeface-code, monospace);
        font-size: var(--und-code-diff-font-size, var(--und-text-body-sm-size, 0.875rem));
        line-height: var(--und-code-diff-line-height, 1.4286);
        tab-size: 2;
      }

      :host([wrap]) table {
        inline-size: 100%;
        table-layout: fixed;
      }

      thead th {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      td {
        padding: 0;
        vertical-align: top;
      }

      .ln {
        inline-size: var(--_gutter);
        padding-inline: var(--und-space-2, 0.5rem);
        color: var(--und-syntax-punctuation, #525252);
        text-align: end;
        white-space: nowrap;
        user-select: none;
      }

      .marker {
        inline-size: calc(1ch + var(--und-space-1, 0.25rem) + var(--und-space-2, 0.5rem));
        box-sizing: border-box;
        padding-inline: var(--und-space-1, 0.25rem) var(--und-space-2, 0.5rem);
        color: var(--und-syntax-punctuation, #525252);
        white-space: nowrap;
        user-select: none;
      }

      .marker > .glyph {
        white-space: pre;
      }

      .added .ln,
      .added .marker,
      .ln.added,
      .marker.added {
        color: var(--und-syntax-added-marker, #00490b);
      }

      .removed .ln,
      .removed .marker,
      .ln.removed,
      .marker.removed {
        color: var(--und-syntax-removed-marker, #8a0011);
      }

      .code {
        padding-inline-end: var(--und-space-4, 1rem);
        text-align: start;
        white-space: pre;
      }

      :host([wrap]) .code {
        white-space: pre-wrap;
        word-break: normal;
        overflow-wrap: anywhere;
      }

      tr.added > td,
      td.added {
        background-image: linear-gradient(var(--_added), var(--_added));
      }

      tr.removed > td,
      td.removed {
        background-image: linear-gradient(var(--_removed), var(--_removed));
      }

      td.filler {
        background-color: var(--und-syntax-diff-header, var(--und-bg-subtle, #f1f1f1));
      }

      td.split-start {
        border-inline-start: var(--und-border-width, 1px) solid var(--_border);
      }

      .chg {
        border-radius: var(--und-radius-inner, 0.375rem);
        box-decoration-break: clone;
      }

      .added .chg,
      td.added .chg {
        background-color: var(--_added);
        background-image: linear-gradient(var(--_added), var(--_added));
      }

      .removed .chg {
        background-color: var(--_removed);
        background-image: linear-gradient(var(--_removed), var(--_removed));
      }

      .hunk {
        padding-block: var(--und-space-1, 0.25rem);
        padding-inline: var(--und-space-3, 0.75rem);
        border-block: var(--und-border-width, 1px) solid var(--_border);
        background-color: var(--und-code-diff-hunk-bg, transparent);
        color: var(--und-syntax-punctuation, #525252);
        text-align: start;
        white-space: pre;
      }

      tbody:first-of-type tr:first-child .hunk {
        border-block-start: 0;
      }

      .hunk-text {
        position: sticky;
        inset-inline-start: var(--und-space-3, 0.75rem);
      }

      .ln-button {
        position: relative;
        display: inline;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--und-radius-element, 10px);
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .ln-button::before {
        position: absolute;
        inset-block: 0;
        inset-inline: min(0px, calc((100% - 24px) / 2));
        content: '';
      }

      @media (hover: hover) {
        .ln-button:hover {
          text-decoration: underline;
        }
      }

      .sr {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      .tok-keyword {
        color: var(--und-syntax-keyword, #6b187c);
      }

      .tok-string {
        color: var(--und-syntax-string, #0b5615);
      }

      .tok-comment {
        color: var(--und-syntax-comment, #525252);
      }

      .tok-number {
        color: var(--und-syntax-number, #733100);
      }

      .tok-function {
        color: var(--und-syntax-function, #00458c);
      }

      .tok-type {
        color: var(--und-syntax-type, #6b187c);
      }

      .tok-tag {
        color: var(--und-syntax-tag, #8a0011);
      }

      .tok-attribute {
        color: var(--und-syntax-attribute, #584400);
      }

      .tok-property {
        color: var(--und-syntax-property, #005348);
      }

      .tok-operator {
        color: var(--und-syntax-operator, #525252);
      }

      .tok-constant {
        color: var(--und-syntax-constant, #733100);
      }

      .tok-punctuation {
        color: var(--und-syntax-punctuation, #525252);
      }

      .tok-variable {
        color: var(--und-syntax-variable, inherit);
      }

      @media (prefers-reduced-motion: reduce) {
        .chevron svg {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        .root {
          border-color: CanvasText;
        }

        .marker {
          forced-color-adjust: none;
          color: CanvasText;
        }

        .chg {
          outline: 1px solid CanvasText;
        }
      }
    }
  `;

  /**
   * The original text. Leave it out (`null`) for an added file.
   * @attr original
   */
  declare original: string | null | undefined;

  /**
   * The changed text. Leave it out (`null`) for a deleted file.
   * @attr modified
   */
  declare modified: string | null | undefined;

  /**
   * File path shown in the header; its extension picks the highlighter.
   * @attr path
   */
  declare path: string | undefined;

  /**
   * Path before a rename (shown as `old → new`).
   * @attr old-path
   */
  declare oldPath: string | undefined;

  /**
   * Highlighter language, when the path does not tell (`ts`, `json`, `bash`...).
   * @attr language
   */
  declare language: string | undefined;

  /**
   * `unified` (default) or `split` (old and new side by side).
   * @attr view-mode
   */
  declare viewMode: CodeDiffViewMode;

  /**
   * Unchanged lines shown around each change (default 3).
   * @attr context-lines
   */
  declare contextLines: number;

  /**
   * Folds the file to its header.
   * @attr collapsed
   */
  declare collapsed: boolean;

  /**
   * Makes line numbers buttons that fire `und-line-click`.
   * @attr line-actions
   */
  declare lineActions: boolean;

  /**
   * Wraps long lines instead of scrolling sideways.
   * @attr wrap
   */
  declare wrap: boolean;

  /**
   * Accessible name of the fold button when there is no path (localize it).
   * @attr toggle-label
   */
  declare toggleLabel: string;

  /** Built-in labels; set any of them to localize. */
  declare strings: Partial<CodeDiffStrings>;

  #file: DiffFile | undefined;
  #oldRuns: TokenRun[][] = [];
  #newRuns: TokenRun[][] = [];

  constructor() {
    super();
    this.viewMode = 'unified';
    this.contextLines = 3;
    this.collapsed = false;
    this.lineActions = false;
    this.wrap = false;
    this.toggleLabel = 'Changes';
    this.strings = {};
  }

  /** The computed diff (hunks, counts and status); recomputed when the inputs change. */
  get file(): DiffFile | undefined {
    return this.#file;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (
      changed.has('original') ||
      changed.has('modified') ||
      changed.has('contextLines') ||
      changed.has('language') ||
      changed.has('path') ||
      this.#file === undefined
    ) {
      const before = this.original ?? null;
      const after = this.modified ?? null;
      this.#file = diffTexts(before, after, Number(this.contextLines));
      const language = this.language || languageForPath(this.path ?? this.oldPath);
      this.#oldRuns = highlightLines(before ?? '', language);
      this.#newRuns = highlightLines(after ?? '', language);
    }
  }

  #text(key: keyof CodeDiffStrings): string {
    return this.strings?.[key] ?? DEFAULT_STRINGS[key];
  }

  #toggle = (): void => {
    this.collapsed = !this.collapsed;
    this.emit<{ collapsed: boolean }>('und-toggle', { collapsed: this.collapsed });
  };

  #lineClick(side: CodeDiffSide, lineNumber: number): void {
    this.emit<CodeDiffLineDetail>('und-line-click', { side, lineNumber });
  }

  #number(side: CodeDiffSide, value: number | null): unknown {
    if (value === null) return nothing;
    if (!this.lineActions) return value;
    return html`<button
      class="ln-button"
      type="button"
      @click=${() => this.#lineClick(side, value)}
    >
      ${value}<span class="sr">
        ${side === 'old' ? this.#text('oldLine') : this.#text('newLine')}</span
      >
    </button>`;
  }

  #marker(line: DiffLine, cls = ''): TemplateResult {
    const glyph = line.kind === 'added' ? '+' : line.kind === 'removed' ? '-' : ' ';
    const label =
      line.kind === 'added'
        ? this.#text('addedLine')
        : line.kind === 'removed'
          ? this.#text('removedLine')
          : '';
    const sr = label ? html`<span class="sr">${label}</span>` : nothing;
    // No whitespace between children: the glyph span is `white-space: pre`.
    return html`<td class="marker ${cls}">
      <span class="glyph" aria-hidden="true">${glyph}</span>${sr}
    </td>`;
  }

  #code(line: DiffLine, cls = ''): TemplateResult {
    const runs =
      line.kind === 'removed'
        ? (this.#oldRuns[(line.oldLine ?? 1) - 1] ?? [])
        : (this.#newRuns[(line.newLine ?? 1) - 1] ?? []);
    return html`<td class="code ${cls}">${renderLine(runs, line.emphasis)}</td>`;
  }

  #unified(file: DiffFile): TemplateResult {
    return html`<table part="table" aria-label=${this.path ?? this.toggleLabel}>
      <thead>
        <tr>
          <th scope="col">${this.#text('oldLine')}</th>
          <th scope="col">${this.#text('newLine')}</th>
          <th scope="col">${this.#text('change')}</th>
          <th scope="col">${this.#text('code')}</th>
        </tr>
      </thead>
      ${file.hunks.map(
        (hunk) =>
          html`<tbody>
            <tr>
              <td class="hunk" colspan="4"><span class="hunk-text">${hunk.header}</span></td>
            </tr>
            ${hunk.lines.map(
              (line) =>
                html`<tr class=${line.kind}>
                  <td class="ln">${this.#number('old', line.oldLine)}</td>
                  <td class="ln">${this.#number('new', line.newLine)}</td>
                  ${this.#marker(line)}${this.#code(line)}
                </tr>`,
            )}
          </tbody>`,
      )}
    </table>`;
  }

  #split(file: DiffFile): TemplateResult {
    const side = (
      line: DiffLine | undefined,
      which: CodeDiffSide,
      start: boolean,
    ): TemplateResult => {
      const cls = start ? 'split-start' : '';
      if (!line) return html`<td class="filler ${cls}" colspan="3"></td>`;
      const number = which === 'old' ? line.oldLine : line.newLine;
      const tint = line.kind === 'context' ? '' : line.kind;
      return html`<td class="ln ${cls} ${tint}">${this.#number(which, number)}</td>
        ${this.#marker(line, tint)}${this.#code(line, tint)}`;
    };
    return html`<table part="table" aria-label=${this.path ?? this.toggleLabel}>
      <thead>
        <tr>
          <th scope="col">${this.#text('oldLine')}</th>
          <th scope="col">${this.#text('change')}</th>
          <th scope="col">${this.#text('code')}</th>
          <th scope="col">${this.#text('newLine')}</th>
          <th scope="col">${this.#text('change')}</th>
          <th scope="col">${this.#text('code')}</th>
        </tr>
      </thead>
      ${file.hunks.map((hunk) => {
        const rows: [DiffLine | undefined, DiffLine | undefined][] = [];
        let i = 0;
        const lines = hunk.lines;
        while (i < lines.length) {
          const line = lines[i] as DiffLine;
          if (line.kind === 'context') {
            rows.push([line, line]);
            i++;
            continue;
          }
          const removed: DiffLine[] = [];
          const added: DiffLine[] = [];
          while (i < lines.length && (lines[i] as DiffLine).kind === 'removed')
            removed.push(lines[i++] as DiffLine);
          while (i < lines.length && (lines[i] as DiffLine).kind === 'added')
            added.push(lines[i++] as DiffLine);
          for (let r = 0; r < Math.max(removed.length, added.length); r++)
            rows.push([removed[r], added[r]]);
        }
        return html`<tbody>
          <tr>
            <td class="hunk" colspan="6"><span class="hunk-text">${hunk.header}</span></td>
          </tr>
          ${rows.map(
            ([left, right]) =>
              html`<tr class="split">
                ${side(left, 'old', false)}${side(right, 'new', true)}
              </tr>`,
          )}
        </tbody>`;
      })}
    </table>`;
  }

  protected override updated(): void {
    const table = this.renderRoot.querySelector<HTMLElement>('table');
    if (!table || !this.#file) return;
    let max = 1;
    for (const hunk of this.#file.hunks) {
      for (const line of hunk.lines) max = Math.max(max, line.oldLine ?? 0, line.newLine ?? 0);
    }
    // CSSOM write (a style attribute would fail under a strict CSP).
    table.style.setProperty('--_gutter', `${String(max).length}ch`);
  }

  protected override render(): TemplateResult {
    const file = this.#file as DiffFile;
    const open = !this.collapsed;
    const path =
      this.oldPath && this.path && this.oldPath !== this.path
        ? `${this.oldPath} → ${this.path}`
        : (this.path ?? this.oldPath ?? '');
    const status =
      file.status === 'added'
        ? this.#text('added')
        : file.status === 'deleted'
          ? this.#text('deleted')
          : '';
    const spoken = this.#text('stats')
      .replace('{added}', String(file.added))
      .replace('{removed}', String(file.removed));
    let body: TemplateResult;
    if (file.hunks.length === 0) body = html`<div class="message">${this.#text('noChanges')}</div>`;
    else
      body = html`<div
        part="body"
        class="viewport"
        tabindex="0"
        role="group"
        aria-label=${path || this.toggleLabel}
      >
        ${this.viewMode === 'split' ? this.#split(file) : this.#unified(file)}
      </div>`;
    return html`<div part="base" class="root">
      <div part="header" class="header ${open ? 'divided' : ''}">
        <button
          part="toggle"
          class="toggle"
          type="button"
          aria-expanded=${open ? 'true' : 'false'}
          aria-controls="body"
          aria-label=${path ? nothing : this.toggleLabel}
          @click=${this.#toggle}
        >
          <span class="chevron ${open ? 'open' : ''}" aria-hidden="true"
            ><svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              focusable="false"
            >
              ${CHEVRON}
            </svg></span
          >${path ? html`<span part="path" class="path">${path}</span>` : nothing}
        </button>
        ${status ? html`<span part="status" class="status ${file.status}">${status}</span>` : nothing}
        ${
          file.added > 0 || file.removed > 0
            ? html`<span part="stats" class="stats"
                ><span class="stat-added" aria-hidden="true">+${file.added}</span
                ><span class="stat-removed" aria-hidden="true">−${file.removed}</span
                ><span class="sr">${spoken}</span></span
              >`
            : nothing
        }
        <div class="end"><slot name="end"></slot></div>
      </div>
      <div class="body" id="body" ?hidden=${!open}>${open ? body : nothing}</div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-code-diff': UndCodeDiff;
  }
}
