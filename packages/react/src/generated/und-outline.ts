'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/outline.js';
import type { UndOutline as UndOutlineElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndOutlineProps
  extends Omit<HTMLAttributes<UndOutlineElement>, 'label' | 'heading' | 'target' | 'minLevel' | 'maxLevel' | 'current' | 'items' | 'targetElement' | 'density' | 'onUndCurrentChange'> {
  /** Accessible name of the navigation landmark (localise it). */
  label?: UndOutlineElement['label'];
  /** Visible title above the list. Empty hides it (the landmark keeps `label`). */
  heading?: UndOutlineElement['heading'];
  /** CSS selector of the container whose headings are listed, resolved in the tree that holds this element. Ignored when `items` or `targetElement` is set. */
  target?: UndOutlineElement['target'];
  /** Shallowest heading level to list (default 2, so `h1` page titles are skipped). */
  minLevel?: UndOutlineElement['minLevel'];
  /** Deepest heading level to list. */
  maxLevel?: UndOutlineElement['maxLevel'];
  /** `id` of the current section. Updated while reading; set it to override. */
  current?: UndOutlineElement['current'];
  /** Entries to show instead of scanning headings. Property only. */
  items?: UndOutlineElement['items'];
  /** The container to scan, as an element. Property only; wins over `target`. */
  targetElement?: UndOutlineElement['targetElement'];
  /** Row spacing: `default` or `compact` (half the block padding), as in Astryx. */
  density?: UndOutlineElement['density'];
  /** The current section changed while reading or after choosing an entry. */
  onUndCurrentChange?: (event: UndEvent<CustomEvent<unknown>, UndOutlineElement>) => void;
  ref?: Ref<UndOutlineElement>;
}

/** A table of contents that tracks the section being read. */
export function UndOutline(props: UndOutlineProps): ReactElement {
  const { onUndCurrentChange, ...rest } = props;
  return createElement('und-outline', {
    ...rest,
    'onund-current-change': onUndCurrentChange,
  });
}
