'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/menu.js';
import type { UndMenu as UndMenuElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndMenuProps
  extends Omit<HTMLAttributes<UndMenuElement>, 'open' | 'placement' | 'label' | 'onUndOpenChange' | 'onUndSelect'> {
  /** Whether the menu is open. */
  open?: UndMenuElement['open'];
  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  placement?: UndMenuElement['placement'];
  /** Accessible name of the menu. Defaults to the trigger's name. */
  label?: UndMenuElement['label'];
  /** The menu opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMenuElement>) => void;
  /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
  onUndSelect?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMenuElement>) => void;
  ref?: Ref<UndMenuElement>;
}

/** A button that opens a menu of actions. */
export function UndMenu(props: UndMenuProps): ReactElement {
  const { onUndOpenChange, onUndSelect, ...rest } = props;
  return createElement('und-menu', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-select': onUndSelect,
  });
}
