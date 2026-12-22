// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/code-diff.js';
import type { UndCodeDiff as UndCodeDiffElement } from '@und-ui/core';

/** Unified or split diff of two texts with word-level marks. */
@Component({
  selector: 'und-code-diff',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCodeDiff {
  readonly #el: UndCodeDiffElement = inject<ElementRef<UndCodeDiffElement>>(ElementRef).nativeElement;

  /** The original text. Leave it out (`null`) for an added file. */
  @Input()
  set original(value: UndCodeDiffElement['original']) {
    this.#el.original = value;
  }
  get original(): UndCodeDiffElement['original'] {
    return this.#el.original;
  }

  /** The changed text. Leave it out (`null`) for a deleted file. */
  @Input()
  set modified(value: UndCodeDiffElement['modified']) {
    this.#el.modified = value;
  }
  get modified(): UndCodeDiffElement['modified'] {
    return this.#el.modified;
  }

  /** File path shown in the header; its extension picks the highlighter. */
  @Input()
  set path(value: UndCodeDiffElement['path']) {
    this.#el.path = value;
  }
  get path(): UndCodeDiffElement['path'] {
    return this.#el.path;
  }

  /** Path before a rename (shown as `old → new`). */
  @Input()
  set oldPath(value: UndCodeDiffElement['oldPath']) {
    this.#el.oldPath = value;
  }
  get oldPath(): UndCodeDiffElement['oldPath'] {
    return this.#el.oldPath;
  }

  /** Highlighter language, when the path does not tell (`ts`, `json`, `bash`...). */
  @Input()
  set language(value: UndCodeDiffElement['language']) {
    this.#el.language = value;
  }
  get language(): UndCodeDiffElement['language'] {
    return this.#el.language;
  }

  /** `unified` (default) or `split` (old and new side by side). */
  @Input()
  set viewMode(value: UndCodeDiffElement['viewMode']) {
    this.#el.viewMode = value;
  }
  get viewMode(): UndCodeDiffElement['viewMode'] {
    return this.#el.viewMode;
  }

  /** Unchanged lines shown around each change (default 3). */
  @Input()
  set contextLines(value: UndCodeDiffElement['contextLines']) {
    this.#el.contextLines = value;
  }
  get contextLines(): UndCodeDiffElement['contextLines'] {
    return this.#el.contextLines;
  }

  /** Folds the file to its header. */
  @Input({ transform: booleanAttribute })
  set collapsed(value: boolean) {
    this.#el.collapsed = value;
  }
  get collapsed(): UndCodeDiffElement['collapsed'] {
    return this.#el.collapsed;
  }

  /** Makes line numbers buttons that fire `und-line-click`. */
  @Input({ transform: booleanAttribute })
  set lineActions(value: boolean) {
    this.#el.lineActions = value;
  }
  get lineActions(): UndCodeDiffElement['lineActions'] {
    return this.#el.lineActions;
  }

  /** Wraps long lines instead of scrolling sideways. */
  @Input({ transform: booleanAttribute })
  set wrap(value: boolean) {
    this.#el.wrap = value;
  }
  get wrap(): UndCodeDiffElement['wrap'] {
    return this.#el.wrap;
  }

  /** Accessible name of the fold button when there is no path (localize it). */
  @Input()
  set toggleLabel(value: UndCodeDiffElement['toggleLabel']) {
    this.#el.toggleLabel = value;
  }
  get toggleLabel(): UndCodeDiffElement['toggleLabel'] {
    return this.#el.toggleLabel;
  }

  /** Built-in labels; set any of them to localize. */
  @Input()
  set strings(value: UndCodeDiffElement['strings']) {
    this.#el.strings = value;
  }
  get strings(): UndCodeDiffElement['strings'] {
    return this.#el.strings;
  }

  /** The header chevron folded or unfolded the file. */
  @Output() readonly undToggle = new EventEmitter<CustomEvent<{ collapsed: boolean }>>();
  /** A line number was pressed (with `line-actions`). */
  @Output() readonly undLineClick = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-toggle', (event) =>
      zone.run(() => this.undToggle.emit(event as CustomEvent<{ collapsed: boolean }>)),
    );
    this.#el.addEventListener('und-line-click', (event) =>
      zone.run(() => this.undLineClick.emit(event as CustomEvent<unknown>)),
    );
  }
}
