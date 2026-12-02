// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBottomSheet as UndBottomSheetElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndCombobox as UndComboboxElement, UndCommandPalette as UndCommandPaletteElement, UndContextMenu as UndContextMenuElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFormField as UndFormFieldElement, UndHoverCard as UndHoverCardElement, UndIconButton as UndIconButtonElement, UndLightbox as UndLightboxElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMoreMenu as UndMoreMenuElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSelect as UndSelectElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';
import type { UndEvent } from './shared.js';
import type { UndAccordionProps } from './und-accordion.js';
import type { UndAlertProps } from './und-alert.js';
import type { UndAvatarProps } from './und-avatar.js';
import type { UndAvatarGroupProps } from './und-avatar-group.js';
import type { UndBadgeProps } from './und-badge.js';
import type { UndBottomSheetProps } from './und-bottom-sheet.js';
import type { UndBreadcrumbProps } from './und-breadcrumb.js';
import type { UndBreadcrumbItemProps } from './und-breadcrumb-item.js';
import type { UndButtonProps } from './und-button.js';
import type { UndCardProps } from './und-card.js';
import type { UndCheckboxProps } from './und-checkbox.js';
import type { UndComboboxProps } from './und-combobox.js';
import type { UndCommandPaletteProps } from './und-command-palette.js';
import type { UndContextMenuProps } from './und-context-menu.js';
import type { UndDialogProps } from './und-dialog.js';
import type { UndDividerProps } from './und-divider.js';
import type { UndDrawerProps } from './und-drawer.js';
import type { UndFormFieldProps } from './und-form-field.js';
import type { UndHoverCardProps } from './und-hover-card.js';
import type { UndIconButtonProps } from './und-icon-button.js';
import type { UndLightboxProps } from './und-lightbox.js';
import type { UndLinkProps } from './und-link.js';
import type { UndMenuProps } from './und-menu.js';
import type { UndMenuGroupProps } from './und-menu-group.js';
import type { UndMenuItemProps } from './und-menu-item.js';
import type { UndMenuSeparatorProps } from './und-menu-separator.js';
import type { UndMoreMenuProps } from './und-more-menu.js';
import type { UndPaginationProps } from './und-pagination.js';
import type { UndPopoverProps } from './und-popover.js';
import type { UndProgressProps } from './und-progress.js';
import type { UndRadioProps } from './und-radio.js';
import type { UndRadioGroupProps } from './und-radio-group.js';
import type { UndSelectProps } from './und-select.js';
import type { UndSkeletonProps } from './und-skeleton.js';
import type { UndSliderProps } from './und-slider.js';
import type { UndSpinnerProps } from './und-spinner.js';
import type { UndSwitchProps } from './und-switch.js';
import type { UndTabProps } from './und-tab.js';
import type { UndTabPanelProps } from './und-tab-panel.js';
import type { UndTableProps } from './und-table.js';
import type { UndTabsProps } from './und-tabs.js';
import type { UndTextFieldProps } from './und-text-field.js';
import type { UndTextareaProps } from './und-textarea.js';
import type { UndToastProps } from './und-toast.js';
import type { UndToasterProps } from './und-toaster.js';
import type { UndTooltipProps } from './und-tooltip.js';
import type { UndVisuallyHiddenProps } from './und-visually-hidden.js';

/** Props of every raw `<und-*>` tag, merged into `React.JSX.IntrinsicElements`. */
export interface UndIntrinsicElements {
  'und-accordion': UndAccordionProps;
  'und-alert': Omit<UndAlertProps, 'onUndDismiss'> & {
    /** Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<unknown>, UndAlertElement>) => void;
  };
  'und-avatar': UndAvatarProps;
  'und-avatar-group': UndAvatarGroupProps;
  'und-badge': UndBadgeProps;
  'und-bottom-sheet': Omit<UndBottomSheetProps, 'onUndSnapChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The sheet settled on another snap point. */
    'onund-snap-change'?: (event: UndEvent<CustomEvent<{ index: number; fraction: number }>, UndBottomSheetElement>) => void;
    /** The user asked to open or close the sheet (`reason` is `swipe` for a swipe down). Cancelable. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndBottomSheetElement>) => void;
    /** The sheet opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndBottomSheetElement>) => void;
    /** The sheet closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndBottomSheetElement>) => void;
  };
  'und-breadcrumb': UndBreadcrumbProps;
  'und-breadcrumb-item': UndBreadcrumbItemProps;
  'und-button': Omit<UndButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable: `preventDefault()` keeps the current state (controlled mode). */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndButtonElement>) => void;
  };
  'und-card': UndCardProps;
  'und-checkbox': Omit<UndCheckboxProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxElement>, 'onInput' | 'onChange'>;
  'und-combobox': Omit<UndComboboxProps, 'onChange' | 'onInput' | 'onUndSearch' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndComboboxElement>, 'onChange' | 'onInput'> & {
    /** The user typed; use it to load options asynchronously. */
    'onund-search'?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
  };
  'und-command-palette': Omit<UndCommandPaletteProps, 'onUndSelect' | 'onUndQueryChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** A command was chosen. Cancelable: `preventDefault()` keeps the palette open. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; label: string }>, UndCommandPaletteElement>) => void;
    /** The search text changed. */
    'onund-query-change'?: (event: UndEvent<CustomEvent<{ query: string }>, UndCommandPaletteElement>) => void;
    /** The user asked to open or close the palette. Cancelable. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndCommandPaletteElement>) => void;
    /** The dialog opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndCommandPaletteElement>) => void;
    /** The dialog closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndCommandPaletteElement>) => void;
  };
  'und-context-menu': Omit<UndContextMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndContextMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndContextMenuElement>) => void;
  };
  'und-dialog': Omit<UndDialogProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The user asked to open or close the dialog (Escape, backdrop, close button, invoker command, `method="dialog"` form). Cancelable: call `preventDefault()` to keep the current state. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDialogElement>) => void;
    /** The dialog opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
    /** The dialog closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
  };
  'und-divider': UndDividerProps;
  'und-drawer': Omit<UndDrawerProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The user asked to open or close the drawer. Cancelable. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDrawerElement>) => void;
    /** The drawer opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
    /** The drawer closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
  };
  'und-form-field': UndFormFieldProps;
  'und-hover-card': Omit<UndHoverCardProps, 'onUndOpenChange'> & {
    /** The card was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndHoverCardElement>) => void;
  };
  'und-icon-button': Omit<UndIconButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable. */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndIconButtonElement>) => void;
  };
  'und-lightbox': Omit<UndLightboxProps, 'onUndIndexChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The shown image changed. */
    'onund-index-change'?: (event: UndEvent<CustomEvent<{ index: number }>, UndLightboxElement>) => void;
    /** The user asked to open or close the lightbox. Cancelable. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndLightboxElement>) => void;
    /** The lightbox opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndLightboxElement>) => void;
    /** The lightbox closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndLightboxElement>) => void;
  };
  'und-link': UndLinkProps;
  'und-menu': Omit<UndMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMenuElement>) => void;
  };
  'und-menu-group': UndMenuGroupProps;
  'und-menu-item': UndMenuItemProps;
  'und-menu-separator': UndMenuSeparatorProps;
  'und-more-menu': Omit<UndMoreMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMoreMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMoreMenuElement>) => void;
  };
  'und-pagination': Omit<UndPaginationProps, 'onUndPageChange'> & {
    /** Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself. */
    'onund-page-change'?: (event: UndEvent<CustomEvent<unknown>, UndPaginationElement>) => void;
  };
  'und-popover': Omit<UndPopoverProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The popover is about to open or close. Cancelable only when opening. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndPopoverElement>) => void;
    /** The popover opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
    /** The popover closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
  };
  'und-progress': UndProgressProps;
  'und-radio': UndRadioProps;
  'und-radio-group': Omit<UndRadioGroupProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRadioGroupElement>, 'onInput' | 'onChange'>;
  'und-select': Omit<UndSelectProps, 'onInput' | 'onChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndSelectElement>, 'onInput' | 'onChange'> & {
    /** The custom listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndSelectElement>) => void;
  };
  'und-skeleton': UndSkeletonProps;
  'und-slider': Omit<UndSliderProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSliderElement>, 'onInput' | 'onChange'>;
  'und-spinner': UndSpinnerProps;
  'und-switch': Omit<UndSwitchProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSwitchElement>, 'onInput' | 'onChange'>;
  'und-tab': UndTabProps;
  'und-tab-panel': UndTabPanelProps;
  'und-table': Omit<UndTableProps, 'onUndSort'> & {
    /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
    'onund-sort'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  };
  'und-tabs': Omit<UndTabsProps, 'onUndChange'> & {
    /** The user selected another tab. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTabsElement>) => void;
  };
  'und-text-field': Omit<UndTextFieldProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextFieldElement>, 'onInput' | 'onChange'>;
  'und-textarea': Omit<UndTextareaProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextareaElement>, 'onInput' | 'onChange'>;
  'und-toast': Omit<UndToastProps, 'onUndDismiss'> & {
    /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<{ reason: string }>, UndToastElement>) => void;
  };
  'und-toaster': UndToasterProps;
  'und-tooltip': Omit<UndTooltipProps, 'onUndOpenChange'> & {
    /** The tooltip was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndTooltipElement>) => void;
  };
  'und-visually-hidden': UndVisuallyHiddenProps;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndIntrinsicElements {}
  }
}
