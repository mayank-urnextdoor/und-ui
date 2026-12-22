'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/menu-item.js';
import type { UndMenuItem as UndMenuItemElement } from '@und-ui/core';

export interface UndMenuItemProps
  extends Omit<HTMLAttributes<UndMenuItemElement>, 'type' | 'value' | 'checked' | 'disabled' | 'name' | 'keepOpen' | 'description' | 'variant'> {
  /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
  type?: UndMenuItemElement['type'];
  /** Value reported by `und-select`. Defaults to the label text. */
  value?: UndMenuItemElement['value'];
  /** Checked state of checkbox and radio items. */
  checked?: UndMenuItemElement['checked'];
  /** Disables the item. Arrow keys skip it. */
  disabled?: UndMenuItemElement['disabled'];
  /** Radio group name (radio items only). */
  name?: UndMenuItemElement['name'];
  /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
  keepOpen?: UndMenuItemElement['keepOpen'];
  /** Secondary text under the label (plain text), announced as the item's description. */
  description?: UndMenuItemElement['description'];
  /** `destructive` colours the label, description and icon as a dangerous action. The hover and focus fill stay neutral. */
  variant?: UndMenuItemElement['variant'];
  ref?: Ref<UndMenuItemElement>;
}

/** An item in a menu. */
export function UndMenuItem(props: UndMenuItemProps): ReactElement {
  return createElement('und-menu-item', props);
}
