// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/section.js';
import type { UndSection as UndSectionElement } from '@und-ui/core';

/** A page section that becomes a named region landmark when labelled. */
@Component({
  selector: 'und-section',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSection {
  readonly #el: UndSectionElement = inject<ElementRef<UndSectionElement>>(ElementRef).nativeElement;

  /** Accessible name of the region. Takes precedence over the heading text. */
  @Input()
  set label(value: UndSectionElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSectionElement['label'] {
    return this.#el.label;
  }

  /** Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `5` (20 px). */
  @Input()
  set padding(value: UndSectionElement['padding']) {
    this.#el.padding = value;
  }
  get padding(): UndSectionElement['padding'] {
    return this.#el.padding;
  }

  /** Inline (start and end) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingInline(value: UndSectionElement['paddingInline']) {
    this.#el.paddingInline = value;
  }
  get paddingInline(): UndSectionElement['paddingInline'] {
    return this.#el.paddingInline;
  }

  /** Block (top and bottom) padding, a space step. Wins over `padding`. */
  @Input()
  set paddingBlock(value: UndSectionElement['paddingBlock']) {
    this.#el.paddingBlock = value;
  }
  get paddingBlock(): UndSectionElement['paddingBlock'] {
    return this.#el.paddingBlock;
  }

  /** Inline-start padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineStart(value: UndSectionElement['paddingInlineStart']) {
    this.#el.paddingInlineStart = value;
  }
  get paddingInlineStart(): UndSectionElement['paddingInlineStart'] {
    return this.#el.paddingInlineStart;
  }

  /** Inline-end padding, a space step. Wins over `padding-inline`. */
  @Input()
  set paddingInlineEnd(value: UndSectionElement['paddingInlineEnd']) {
    this.#el.paddingInlineEnd = value;
  }
  get paddingInlineEnd(): UndSectionElement['paddingInlineEnd'] {
    return this.#el.paddingInlineEnd;
  }

  /** Block-start padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockStart(value: UndSectionElement['paddingBlockStart']) {
    this.#el.paddingBlockStart = value;
  }
  get paddingBlockStart(): UndSectionElement['paddingBlockStart'] {
    return this.#el.paddingBlockStart;
  }

  /** Block-end padding, a space step. Wins over `padding-block`. */
  @Input()
  set paddingBlockEnd(value: UndSectionElement['paddingBlockEnd']) {
    this.#el.paddingBlockEnd = value;
  }
  get paddingBlockEnd(): UndSectionElement['paddingBlockEnd'] {
    return this.#el.paddingBlockEnd;
  }

  /** Background: `section` (default, the surface colour), `transparent` or `muted`. */
  @Input()
  set variant(value: UndSectionElement['variant']) {
    this.#el.variant = value;
  }
  get variant(): UndSectionElement['variant'] {
    return this.#el.variant;
  }

  /** Legacy background, wins over `variant`: `default` (none) or `subtle`. */
  @Input()
  set tone(value: UndSectionElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndSectionElement['tone'] {
    return this.#el.tone;
  }

  /** Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`. */
  @Input()
  set dividers(value: UndSectionElement['dividers']) {
    this.#el.dividers = value;
  }
  get dividers(): UndSectionElement['dividers'] {
    return this.#el.dividers;
  }
}
