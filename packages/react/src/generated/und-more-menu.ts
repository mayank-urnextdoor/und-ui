'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/more-menu.js';
import type { UndMoreMenu as UndMoreMenuElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndMoreMenuProps
  extends Omit<HTMLAttributes<UndMoreMenuElement>, 'variant' | 'triggerLabel' | 'placement' | 'open' | 'label' | 'presentation' | 'onUndOpenChange' | 'onUndSelect'> {
  /** Trigger style: `ghost` (default, no fill) or `secondary` (a muted fill, like a secondary button). */
  variant?: UndMoreMenuElement['variant'];
  /** Accessible name of the icon button. */
  triggerLabel?: UndMoreMenuElement['triggerLabel'];
  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  placement?: UndMoreMenuElement['placement'];
  /** Whether the menu is open. */
  open?: UndMoreMenuElement['open'];
  /** Accessible name of the menu. Defaults to the trigger's name. */
  label?: UndMoreMenuElement['label'];
  /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
  presentation?: UndMoreMenuElement['presentation'];
  /** The menu opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMoreMenuElement>) => void;
  /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
  onUndSelect?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMoreMenuElement>) => void;
  ref?: Ref<UndMoreMenuElement>;
}

/** An icon button that opens a menu of extra actions. */
export function UndMoreMenu(props: UndMoreMenuProps): ReactElement {
  const { onUndOpenChange, onUndSelect, ...rest } = props;
  return createElement('und-more-menu', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-select': onUndSelect,
  });
}
