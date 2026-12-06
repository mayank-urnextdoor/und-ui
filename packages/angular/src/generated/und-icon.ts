// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/icon.js';
import type { UndIcon as UndIconElement } from '@und-ui/core';

/** An SVG icon drawn from registered path data. */
@Component({
  selector: 'und-icon',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndIcon {
  readonly #el: UndIconElement = inject<ElementRef<UndIconElement>>(ElementRef).nativeElement;

  /** Name of a registered icon. */
  @Input()
  set name(value: UndIconElement['name']) {
    this.#el.name = value;
  }
  get name(): UndIconElement['name'] {
    return this.#el.name;
  }

  /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
  @Input()
  set definition(value: UndIconElement['definition']) {
    this.#el.definition = value;
  }
  get definition(): UndIconElement['definition'] {
    return this.#el.definition;
  }

  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  @Input()
  set label(value: UndIconElement['label']) {
    this.#el.label = value;
  }
  get label(): UndIconElement['label'] {
    return this.#el.label;
  }

  /** Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`). */
  @Input()
  set size(value: UndIconElement['size']) {
    this.#el.size = value;
  }
  get size(): UndIconElement['size'] {
    return this.#el.size;
  }

  /** Color from the theme: primary, secondary, tertiary, disabled, accent, info, success, warning, danger (or error), or a hue (blue, red, green, gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text color. */
  @Input()
  set tone(value: UndIconElement['tone']) {
    this.#el.tone = value;
  }
  get tone(): UndIconElement['tone'] {
    return this.#el.tone;
  }

  /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
  @Input({ transform: booleanAttribute })
  set flipRtl(value: boolean) {
    this.#el.flipRtl = value;
  }
  get flipRtl(): UndIconElement['flipRtl'] {
    return this.#el.flipRtl;
  }

  /** Fills the shapes with the icon color as well as stroking them, for solid glyphs (a filled star in a rating, a filled heart). */
  @Input({ transform: booleanAttribute })
  set filled(value: boolean) {
    this.#el.filled = value;
  }
  get filled(): UndIconElement['filled'] {
    return this.#el.filled;
  }
}
