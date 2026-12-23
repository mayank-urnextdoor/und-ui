// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/markdown.js';
import type { UndMarkdown as UndMarkdownElement } from '@und-ui/core';

/** Safe Markdown to DOM, built for streaming chat output. */
@Component({
  selector: 'und-markdown',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndMarkdown {
  readonly #el: UndMarkdownElement = inject<ElementRef<UndMarkdownElement>>(ElementRef).nativeElement;

  /** The Markdown source. */
  @Input()
  set value(value: UndMarkdownElement['value']) {
    this.#el.value = value;
  }
  get value(): UndMarkdownElement['value'] {
    return this.#el.value;
  }

  /** `target` for links. `_blank` (default) also adds `noopener noreferrer`. */
  @Input()
  set linkTarget(value: UndMarkdownElement['linkTarget']) {
    this.#el.linkTarget = value;
  }
  get linkTarget(): UndMarkdownElement['linkTarget'] {
    return this.#el.linkTarget;
  }

  /** Added to heading levels so a `#` does not compete with the page's own `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`). */
  @Input()
  set headingOffset(value: UndMarkdownElement['headingOffset']) {
    this.#el.headingOffset = value;
  }
  get headingOffset(): UndMarkdownElement['headingOffset'] {
    return this.#el.headingOffset;
  }

  /** What sets a heading's size: `markdown` (default) keeps the Markdown level (`#` is always the largest), `tag` follows the rendered tag, so with `heading-offset="2"` a `##` looks like the page's `h4`. */
  @Input()
  set headingScale(value: UndMarkdownElement['headingScale']) {
    this.#el.headingScale = value;
  }
  get headingScale(): UndMarkdownElement['headingScale'] {
    return this.#el.headingScale;
  }

  /** Longest input rendered, in UTF-16 code units. The rest is dropped. */
  @Input()
  set maxLength(value: UndMarkdownElement['maxLength']) {
    this.#el.maxLength = value;
  }
  get maxLength(): UndMarkdownElement['maxLength'] {
    return this.#el.maxLength;
  }

  /** Shows a typing cursor and batches re-renders to one per frame. */
  @Input({ transform: booleanAttribute })
  set streaming(value: boolean) {
    this.#el.streaming = value;
  }
  get streaming(): UndMarkdownElement['streaming'] {
    return this.#el.streaming;
  }

  /** Sources for citation markers: `[key]` in the text becomes a source pill (`und-citation`) with the title, linked to the URL. Set it as a property. Markers whose key is not listed stay plain text. */
  @Input()
  set sources(value: UndMarkdownElement['sources']) {
    this.#el.sources = value;
  }
  get sources(): UndMarkdownElement['sources'] {
    return this.#el.sources;
  }

  /** Space between blocks: `default`, or `compact` for chat bubbles and other tight places. */
  @Input()
  set density(value: UndMarkdownElement['density']) {
    this.#el.density = value;
  }
  get density(): UndMarkdownElement['density'] {
    return this.#el.density;
  }

  /** Accessible name of scrollable code blocks. */
  @Input()
  set codeLabel(value: UndMarkdownElement['codeLabel']) {
    this.#el.codeLabel = value;
  }
  get codeLabel(): UndMarkdownElement['codeLabel'] {
    return this.#el.codeLabel;
  }

  /** Accessible name of scrollable tables. */
  @Input()
  set tableLabel(value: UndMarkdownElement['tableLabel']) {
    this.#el.tableLabel = value;
  }
  get tableLabel(): UndMarkdownElement['tableLabel'] {
    return this.#el.tableLabel;
  }
}
