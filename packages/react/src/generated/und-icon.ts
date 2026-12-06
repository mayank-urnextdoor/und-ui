'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/icon.js';
import type { UndIcon as UndIconElement } from '@und-ui/core';

export interface UndIconProps
  extends Omit<HTMLAttributes<UndIconElement>, 'name' | 'definition' | 'label' | 'size' | 'tone' | 'flipRtl' | 'filled'> {
  /** Name of a registered icon. */
  name?: UndIconElement['name'];
  /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
  definition?: UndIconElement['definition'];
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: UndIconElement['label'];
  /** Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`). */
  size?: UndIconElement['size'];
  /** Color from the theme: primary, secondary, tertiary, disabled, accent, info, success, warning, danger (or error), or a hue (blue, red, green, gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text color. */
  tone?: UndIconElement['tone'];
  /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
  flipRtl?: UndIconElement['flipRtl'];
  /** Fills the shapes with the icon color as well as stroking them, for solid glyphs (a filled star in a rating, a filled heart). */
  filled?: UndIconElement['filled'];
  ref?: Ref<UndIconElement>;
}

/** An SVG icon drawn from registered path data. */
export function UndIcon(props: UndIconProps): ReactElement {
  return createElement('und-icon', props);
}
