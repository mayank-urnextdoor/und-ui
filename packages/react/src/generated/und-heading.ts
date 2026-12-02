'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/heading.js';
import type { UndHeading as UndHeadingElement } from '@und-ui/core';

export interface UndHeadingProps
  extends Omit<HTMLAttributes<UndHeadingElement>, 'level' | 'size' | 'tone'> {
  /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
  level?: UndHeadingElement['level'];
  /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 to 6 `sm`). */
  size?: UndHeadingElement['size'];
  /** Color intent. */
  tone?: UndHeadingElement['tone'];
  ref?: Ref<UndHeadingElement>;
}

/** A heading with level semantics and an independent visual size. */
export function UndHeading(props: UndHeadingProps): ReactElement {
  return createElement('und-heading', props);
}
