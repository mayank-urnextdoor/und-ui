'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/icon.js';
import type { UndIcon as UndIconElement } from '@und-ui/core';

export interface UndIconProps
  extends Omit<HTMLAttributes<UndIconElement>, 'name' | 'definition' | 'label' | 'size' | 'flipRtl'> {
  /** Name of a registered icon. */
  name?: UndIconElement['name'];
  /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
  definition?: UndIconElement['definition'];
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: UndIconElement['label'];
  /** Fixed size; without it the icon is `1em` (or `--und-icon-size`). */
  size?: UndIconElement['size'];
  /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
  flipRtl?: UndIconElement['flipRtl'];
  ref?: Ref<UndIconElement>;
}

/** An SVG icon drawn from registered path data. */
export function UndIcon(props: UndIconProps): ReactElement {
  return createElement('und-icon', props);
}
