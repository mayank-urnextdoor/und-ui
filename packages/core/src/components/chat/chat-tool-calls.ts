/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { formatString } from '../shared/strings.js';
import { CHAT_GLYPHS, chatIcon } from './chat-icons.js';

export type ChatToolCallStatus = 'pending' | 'running' | 'complete' | 'error';

/** One tool call an agent made. */
export interface ChatToolCallItem {
  /** Tool name, shown in code type (`bash`, `edit`). */
  name: string;
  /** Default `complete`. */
  status?: ChatToolCallStatus;
  /** What the call acted on (a path, a command, a query). */
  target?: string;
  /** How long it took, already formatted (`120ms`); shown when complete. */
  duration?: string;
  /** Where it ran (`cli:remote-server`), shown as a pill. */
  node?: string;
  /** Lines added, shown as `+n`. */
  additions?: number;
  /** Lines removed, shown as `-n`. */
  deletions?: number;
  /** Why an errored call failed (tooltip and announcement). */
  errorMessage?: string;
  /** Stable key; a child with `slot="detail-<key>"` is the call's expandable result. */
  key?: string;
  /** Plain-text result shown when the row is expanded (or use the detail slot). */
  detail?: string;
}

/** Built-in strings. Override any of them through `strings`. */
export interface ChatToolCallsStrings {
  /** Summary of a group; `{count}` is replaced. */
  groupLabel: string;
  pending: string;
  running: string;
  complete: string;
  error: string;
  /** Announced for an errored call with a message; `{message}` is replaced. */
  errorWithMessage: string;
}

const DEFAULT_STRINGS: ChatToolCallsStrings = {
  groupLabel: '{count} tool calls',
  pending: 'Pending',
  running: 'Running',
  complete: 'Complete',
  error: 'Failed',
  errorWithMessage: 'Failed: {message}',
};

function parseCalls(value: string | null): ChatToolCallItem[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as ChatToolCallItem[]) : [];
  } catch {
    return [];
  }
}

/**
 * The tool calls an agent made while answering: one compact row per call
 * (status icon, the tool name in code type, the target, a `+n -n` diff stat,
 * the duration). Two or more calls collapse under a "3 tool calls" header;
 * collapsed, the header shows the latest call. A call with a result (`detail`,
 * or a child with `slot="detail-<key>"`) expands to show it.
 *
 * @summary Collapsible rows of agent tool calls with status, target and stats.
 * @tag und-chat-tool-calls
 *
 * @slot detail-<key> - The expandable result of the call with that `key` (or index).
 *
 * @fires {CustomEvent<{ expanded: boolean }>} und-toggle - The group was expanded or collapsed.
 *
 * @csspart header - The group header button.
 * @csspart row - Each call row.
 * @csspart detail - An expanded call result.
 */
export class UndChatToolCalls extends UndElement {
  static override tagName = 'und-chat-tool-calls';

  static override properties = {
    calls: {
      attribute: 'calls',
      converter: { fromAttribute: parseCalls },
    },
    label: {},
    expanded: { type: Boolean, reflect: true },
    strings: { attribute: false },
    open: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: flex;
        flex-direction: column;
        max-inline-size: 100%;
        margin-block-start: var(--und-space-2, 0.5rem);
        color: var(--und-fg-muted, #4a5059);
        font-family: var(--und-typeface-body, inherit);
        font-size: var(--und-type-supporting-size, 0.75rem);
        line-height: var(--und-type-body-leading, 1.25rem);
      }

      :host([hidden]) {
        display: none;
      }

      .row {
        box-sizing: border-box;
        display: flex;
        gap: var(--und-space-1-5, 0.375rem);
        align-items: center;
        min-block-size: 24px;
        padding-block: 3px 1px;
        outline: none;
      }

      .row:focus-visible {
        outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #1f4fd1);
      }

      .list .row:focus-visible {
        outline-offset: calc(var(--und-focus-ring-width, 2px) * -1);
      }

      .toggle {
        cursor: pointer;
        user-select: none;
      }

      .clickable {
        margin-inline: calc(var(--und-space-1, 0.25rem) * -1);
        padding-inline: var(--und-space-1, 0.25rem);
        border-radius: var(--und-radius-element, 8px);
        cursor: pointer;
      }

      @media (hover: hover) {
        .clickable:hover {
          background: var(--und-bg-hover, rgb(0 0 0 / 5%));
        }
      }

      .group-icon,
      .status {
        position: relative;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        inline-size: 16px;
        block-size: 16px;
      }

      .group-icon .icon {
        inline-size: 16px;
        block-size: 16px;
      }

      .status .icon,
      .count .icon {
        inline-size: 12px;
        block-size: 12px;
      }

      .status[data-status='pending'] {
        color: var(--und-fg-disabled, #919191);
      }

      .status[data-status='running'] {
        color: var(--und-accent-fg, #3f3ac0);
      }

      .status[data-status='complete'] {
        color: var(--und-status-success-icon, #2f7d33);
      }

      .status[data-status='error'] {
        color: var(--und-status-danger-icon, #c0262c);
      }

      .spinner {
        box-sizing: border-box;
        inline-size: 12px;
        block-size: 12px;
        border: 2px solid var(--und-bg-muted, rgb(0 0 0 / 6%));
        border-block-start-color: var(--und-fg-muted, #474747);
        border-radius: 50%;
        animation: und-tool-spin 0.8s linear infinite;
      }

      @keyframes und-tool-spin {
        to {
          transform: rotate(360deg);
        }
      }

      .group-label {
        font-weight: var(--und-font-weight-medium, 500);
      }

      .name {
        flex-shrink: 1;
        min-inline-size: 4ch;
        overflow: hidden;
        font-family: var(--und-typeface-code, ui-monospace, monospace);
        font-weight: var(--und-font-weight-medium, 500);
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .target {
        flex-shrink: 10;
        min-inline-size: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .duration,
      .node,
      .stats,
      .count {
        flex-shrink: 0;
        white-space: nowrap;
      }

      .node {
        display: inline-flex;
        align-items: center;
        block-size: 20px;
        padding-inline: var(--und-space-2, 0.5rem);
        border-radius: var(--und-radius-full, 9999px);
        background: var(--und-bg-muted-hover, rgb(0 0 0 / 11%));
        color: var(--und-fg-default, #1b1b1b);
        font-weight: var(--und-font-weight-medium, 500);
      }

      .stats {
        display: flex;
        gap: var(--und-space-1, 0.25rem);
        align-items: center;
      }

      .add {
        color: var(--und-status-success-icon, #2f7d33);
      }

      .del {
        color: var(--und-status-danger-icon, #c0262c);
      }

      .count {
        display: inline-flex;
        gap: var(--und-space-0-5, 0.125rem);
        align-items: center;
      }

      .chevron {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        inline-size: 14px;
        block-size: 14px;
      }

      .chevron .icon {
        inline-size: 12px;
        block-size: 12px;
      }

      .row .chevron.end {
        margin-inline-start: auto;
      }

      .chevron.up .icon {
        transform: rotate(180deg);
      }

      @media (prefers-reduced-motion: no-preference) {
        .chevron .icon {
          transition: transform var(--und-duration-fast, 175ms) ease;
        }

        .group {
          transition: grid-template-rows var(--und-duration-medium, 250ms) ease;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .spinner {
          animation: none;
        }
      }

      .group {
        display: grid;
        grid-template-rows: 0fr;
      }

      .group.open {
        grid-template-rows: 1fr;
      }

      .group-inner {
        min-block-size: 0;
        overflow: hidden;
        margin-inline: calc(var(--und-space-1, 0.25rem) * -1);
        padding-inline: var(--und-space-1, 0.25rem);
      }

      .list {
        display: flex;
        flex-direction: column;
      }

      .detail {
        padding-block-end: var(--und-space-2, 0.5rem);
        padding-inline-start: calc(16px + var(--und-space-1-5, 0.375rem));
      }

      .detail pre {
        margin: 0;
        white-space: pre-wrap;
        font-family: var(--und-typeface-code, ui-monospace, monospace);
      }

      .vh {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      @media (forced-colors: active) {
        .node {
          border: 1px solid CanvasText;
        }
      }
    }
  `;

  /** The calls, oldest first (property, or JSON in the `calls` attribute). */
  declare calls: ChatToolCallItem[];

  /**
   * Group header text (default "{count} tool calls").
   * @attr label
   */
  declare label: string | undefined;

  /**
   * The group starts (or is) expanded.
   * @attr expanded
   */
  declare expanded: boolean;

  /** Overrides for the built-in English strings. */
  declare strings: Partial<ChatToolCallsStrings>;

  declare private open: Set<string>;

  constructor() {
    super();
    this.calls = [];
    this.expanded = false;
    this.strings = {};
    this.open = new Set();
  }

  #t(): ChatToolCallsStrings {
    return { ...DEFAULT_STRINGS, ...this.strings };
  }

  #toggleGroup = (): void => {
    this.expanded = !this.expanded;
    this.emit('und-toggle', { expanded: this.expanded });
  };

  #onKey =
    (action: () => void) =>
    (event: KeyboardEvent): void => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      action();
    };

  #toggleCall(key: string): void {
    const next = new Set(this.open);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    this.open = next;
  }

  #statusIcon(call: ChatToolCallItem): TemplateResult {
    const status = call.status ?? 'complete';
    const strings = this.#t();
    const announcement =
      status === 'error' && call.errorMessage
        ? formatString(strings.errorWithMessage, { message: call.errorMessage })
        : strings[status];
    return html`<span
      class="status"
      data-status=${status}
      title=${status === 'error' && call.errorMessage ? call.errorMessage : nothing}
      >${
        status === 'running' || status === 'pending'
          ? html`<span class="spinner" aria-hidden="true"></span>`
          : chatIcon(status === 'error' ? CHAT_GLYPHS.failed : CHAT_GLYPHS.done)
      }<span class="vh">${announcement}</span></span
    >`;
  }

  #row(call: ChatToolCallItem, index: number): TemplateResult {
    const status = call.status ?? 'complete';
    const key = call.key ?? String(index);
    const hasDetail =
      call.detail != null ||
      this.querySelector(`:scope > [slot="detail-${CSS.escape(key)}"]`) !== null;
    const isOpen = this.open.has(key);
    const toggle = (): void => this.#toggleCall(key);
    const content = html`${this.#statusIcon(call)}<span class="name" dir="auto">${call.name}</span
      >${call.node ? html`<span class="node" dir="auto">${call.node}</span>` : nothing}${
        call.target ? html`<span class="target" dir="auto">${call.target}</span>` : nothing
      }${
        call.additions != null || call.deletions != null
          ? html`<span class="stats"
              >${call.additions == null ? nothing : html`<span class="add">+${call.additions}</span>`}${
                call.deletions == null ? nothing : html`<span class="del">-${call.deletions}</span>`
              }</span
            >`
          : nothing
      }${call.duration && status === 'complete' ? html`<span class="duration">${call.duration}</span>` : nothing}${
        hasDetail
          ? html`<span class="chevron end ${isOpen ? 'up' : ''}"
              >${chatIcon(CHAT_GLYPHS.chevron)}</span
            >`
          : nothing
      }`;
    if (!hasDetail) return html`<div class="row" part="row">${content}</div>`;
    return html`<div>
      <div
        class="row clickable"
        part="row"
        role="button"
        tabindex="0"
        aria-expanded=${isOpen ? 'true' : 'false'}
        @click=${toggle}
        @keydown=${this.#onKey(toggle)}
      >
        ${content}
      </div>
      <div class="detail" part="detail" ?hidden=${!isOpen}>
        ${call.detail == null ? nothing : html`<pre dir="auto">${call.detail}</pre>`}<slot
          name="detail-${key}"
        ></slot>
      </div>
    </div>`;
  }

  protected override render(): TemplateResult | typeof nothing {
    const calls = this.calls;
    if (calls.length === 0) return nothing;
    if (calls.length === 1) return this.#row(calls[0] as ChatToolCallItem, 0);
    const strings = this.#t();
    const latest = calls[calls.length - 1] as ChatToolCallItem;
    const expanded = this.expanded;
    return html`<div
        class="row toggle"
        part="header"
        role="button"
        tabindex="0"
        aria-expanded=${expanded ? 'true' : 'false'}
        aria-controls="calls"
        @click=${this.#toggleGroup}
        @keydown=${this.#onKey(this.#toggleGroup)}
      >
        ${
          expanded
            ? html`<span class="group-icon">${chatIcon(CHAT_GLYPHS.wrench)}</span
                ><span class="group-label"
                  >${this.label ?? formatString(strings.groupLabel, { count: calls.length })}</span
                >`
            : html`${this.#statusIcon(latest)}<span class="name" dir="auto">${latest.name}</span>${
                  latest.target
                    ? html`<span class="target" dir="auto">${latest.target}</span>`
                    : nothing
                }<span class="count">${chatIcon(CHAT_GLYPHS.wrench)}${calls.length}</span>`
        }<span class="chevron ${expanded ? 'up' : ''}">${chatIcon(CHAT_GLYPHS.chevron)}</span>
      </div>
      <div id="calls" class="group ${expanded ? 'open' : ''}" ?inert=${!expanded}>
        <div class="group-inner">
          <div class="list">${calls.map((call, index) => this.#row(call, index))}</div>
        </div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-chat-tool-calls': UndChatToolCalls;
  }
}
