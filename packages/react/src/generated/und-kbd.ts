'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/kbd.js';
import type { UndKbd as UndKbdElement } from '@und-ui/core';

export interface UndKbdProps
  extends Omit<HTMLAttributes<UndKbdElement>, never> {
  ref?: Ref<UndKbdElement>;
}

/** A keyboard key. */
export function UndKbd(props: UndKbdProps): ReactElement {
  return createElement('und-kbd', props);
}
