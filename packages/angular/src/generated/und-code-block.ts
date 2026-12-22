// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/code-block.js';
import type { UndCodeBlock as UndCodeBlockElement } from '@und-ui/core';

/** A block of code with line numbers, wrapping and a copy button. */
@Component({
  selector: 'und-code-block',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndCodeBlock {
  readonly #el: UndCodeBlockElement = inject<ElementRef<UndCodeBlockElement>>(ElementRef).nativeElement;

  /** The code as a string. Wins over the element's text. */
  @Input()
  set code(value: UndCodeBlockElement['code']) {
    this.#el.code = value;
  }
  get code(): UndCodeBlockElement['code'] {
    return this.#el.code;
  }

  /** Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar and used by the built-in highlighter (unknown languages stay plain text). */
  @Input()
  set language(value: UndCodeBlockElement['language']) {
    this.#el.language = value;
  }
  get language(): UndCodeBlockElement['language'] {
    return this.#el.language;
  }

  /** Hides the language name in the header (the code is still highlighted). */
  @Input({ transform: booleanAttribute })
  set hideLanguage(value: boolean) {
    this.#el.hideLanguage = value;
  }
  get hideLanguage(): UndCodeBlockElement['hideLanguage'] {
    return this.#el.hideLanguage;
  }

  /** Title shown in the header (a file name, "Example"), before the language (which is not added again when the title already ends with it). */
  @Input()
  set heading(value: UndCodeBlockElement['heading']) {
    this.#el.heading = value;
  }
  get heading(): UndCodeBlockElement['heading'] {
    return this.#el.heading;
  }

  /** Code size: `md` (default, 14 px) or `sm` (12 px). */
  @Input()
  set size(value: UndCodeBlockElement['size']) {
    this.#el.size = value;
  }
  get size(): UndCodeBlockElement['size'] {
    return this.#el.size;
  }

  /** `card` (default) draws a border and a muted background; `section` blends into the surface around it. */
  @Input()
  set container(value: UndCodeBlockElement['container']) {
    this.#el.container = value;
  }
  get container(): UndCodeBlockElement['container'] {
    return this.#el.container;
  }

  /** Lines to highlight, by number as shown: "3", "2, 4-6". */
  @Input()
  set highlightLines(value: UndCodeBlockElement['highlightLines']) {
    this.#el.highlightLines = value;
  }
  get highlightLines(): UndCodeBlockElement['highlightLines'] {
    return this.#el.highlightLines;
  }

  /** Treats the code as a unified diff: lines starting with `+` and `-` are tinted, hunk headers are muted. The text is unchanged. */
  @Input({ transform: booleanAttribute })
  set diff(value: boolean) {
    this.#el.diff = value;
  }
  get diff(): UndCodeBlockElement['diff'] {
    return this.#el.diff;
  }

  /** Shows line numbers (not part of the copied text). */
  @Input({ transform: booleanAttribute })
  set lineNumbers(value: boolean) {
    this.#el.lineNumbers = value;
  }
  get lineNumbers(): UndCodeBlockElement['lineNumbers'] {
    return this.#el.lineNumbers;
  }

  /** Number of the first line with `line-numbers`. */
  @Input()
  set startLine(value: UndCodeBlockElement['startLine']) {
    this.#el.startLine = value;
  }
  get startLine(): UndCodeBlockElement['startLine'] {
    return this.#el.startLine;
  }

  /** Wraps long lines instead of scrolling sideways. */
  @Input({ transform: booleanAttribute })
  set wrap(value: boolean) {
    this.#el.wrap = value;
  }
  get wrap(): UndCodeBlockElement['wrap'] {
    return this.#el.wrap;
  }

  /** Shows a button that toggles `wrap`. */
  @Input({ transform: booleanAttribute })
  set wrapToggle(value: boolean) {
    this.#el.wrapToggle = value;
  }
  get wrapToggle(): UndCodeBlockElement['wrapToggle'] {
    return this.#el.wrapToggle;
  }

  /** Shows a copy button. */
  @Input({ transform: booleanAttribute })
  set copyable(value: boolean) {
    this.#el.copyable = value;
  }
  get copyable(): UndCodeBlockElement['copyable'] {
    return this.#el.copyable;
  }

  /** Accessible name of the scrolling code area (localise it). */
  @Input()
  set label(value: UndCodeBlockElement['label']) {
    this.#el.label = value;
  }
  get label(): UndCodeBlockElement['label'] {
    return this.#el.label;
  }

  /** Text of the copy button (localise it). */
  @Input()
  set copyLabel(value: UndCodeBlockElement['copyLabel']) {
    this.#el.copyLabel = value;
  }
  get copyLabel(): UndCodeBlockElement['copyLabel'] {
    return this.#el.copyLabel;
  }

  /** Text shown and announced after a successful copy (localise it). */
  @Input()
  set copiedLabel(value: UndCodeBlockElement['copiedLabel']) {
    this.#el.copiedLabel = value;
  }
  get copiedLabel(): UndCodeBlockElement['copiedLabel'] {
    return this.#el.copiedLabel;
  }

  /** Message announced when the clipboard refuses the text (localise it). */
  @Input()
  set copyFailedLabel(value: UndCodeBlockElement['copyFailedLabel']) {
    this.#el.copyFailedLabel = value;
  }
  get copyFailedLabel(): UndCodeBlockElement['copyFailedLabel'] {
    return this.#el.copyFailedLabel;
  }

  /** Text of the wrap toggle (localise it). */
  @Input()
  set wrapLabel(value: UndCodeBlockElement['wrapLabel']) {
    this.#el.wrapLabel = value;
  }
  get wrapLabel(): UndCodeBlockElement['wrapLabel'] {
    return this.#el.wrapLabel;
  }

  /** The copy button was used; `success` tells whether the clipboard accepted the text. */
  @Output() readonly undCopy = new EventEmitter<CustomEvent<unknown>>();
  /** The wrap toggle changed `wrap`. */
  @Output() readonly undWrapChange = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-copy', (event) =>
      zone.run(() => this.undCopy.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-wrap-change', (event) =>
      zone.run(() => this.undWrapChange.emit(event as CustomEvent<unknown>)),
    );
  }
}
