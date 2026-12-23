'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/context-menu.js';
import type { UndContextMenu as UndContextMenuElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndContextMenuProps
  extends Omit<HTMLAttributes<UndContextMenuElement>, 'htmlFor' | 'disabled' | 'label' | 'open' | 'placement' | 'presentation' | 'onUndOpenChange' | 'onUndSelect'> {
  /** Id of the element that opens the menu, in the same tree. Defaults to the parent element. */
  htmlFor?: UndContextMenuElement['htmlFor'];
  /** Leaves the browser's own context menu alone. */
  disabled?: UndContextMenuElement['disabled'];
  /** Accessible name of the menu. Defaults to the trigger's name. */
  label?: UndContextMenuElement['label'];
  /** Whether the menu is open. */
  open?: UndContextMenuElement['open'];
  /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
  placement?: UndContextMenuElement['placement'];
  /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
  presentation?: UndContextMenuElement['presentation'];
  /** The menu opened or closed. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndContextMenuElement>) => void;
  /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
  onUndSelect?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndContextMenuElement>) => void;
  ref?: Ref<UndContextMenuElement>;
}

/** A menu opened at the pointer by right-click or Shift+F10. */
export function UndContextMenu(props: UndContextMenuProps): ReactElement {
  const { onUndOpenChange, onUndSelect, ...rest } = props;
  return createElement('und-context-menu', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-select': onUndSelect,
  });
}
