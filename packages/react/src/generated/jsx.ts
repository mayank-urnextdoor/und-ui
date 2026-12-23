// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAppShell as UndAppShellElement, UndAspectRatio as UndAspectRatioElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndAvatarGroupOverflow as UndAvatarGroupOverflowElement, UndBadge as UndBadgeElement, UndBanner as UndBannerElement, UndBlockquote as UndBlockquoteElement, UndBottomSheet as UndBottomSheetElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCalendar as UndCalendarElement, UndCard as UndCardElement, UndCarousel as UndCarouselElement, UndCenter as UndCenterElement, UndChatComposer as UndChatComposerElement, UndChatComposerDrawer as UndChatComposerDrawerElement, UndChatDictationButton as UndChatDictationButtonElement, UndChatLayout as UndChatLayoutElement, UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement, UndChatMessage as UndChatMessageElement, UndChatMessageBubble as UndChatMessageBubbleElement, UndChatMessageList as UndChatMessageListElement, UndChatMessageMetadata as UndChatMessageMetadataElement, UndChatSendButton as UndChatSendButtonElement, UndChatSuggestions as UndChatSuggestionsElement, UndChatSystemMessage as UndChatSystemMessageElement, UndChatTokenizedText as UndChatTokenizedTextElement, UndChatToolCalls as UndChatToolCallsElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndCitation as UndCitationElement, UndClickableCard as UndClickableCardElement, UndCode as UndCodeElement, UndCodeBlock as UndCodeBlockElement, UndCodeDiff as UndCodeDiffElement, UndCollapsible as UndCollapsibleElement, UndCombobox as UndComboboxElement, UndCommandPalette as UndCommandPaletteElement, UndCommentPin as UndCommentPinElement, UndComplexSelect as UndComplexSelectElement, UndContextMenu as UndContextMenuElement, UndDateInput as UndDateInputElement, UndDateRangeInput as UndDateRangeInputElement, UndDateTimeInput as UndDateTimeInputElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndEmptyState as UndEmptyStateElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndFormLayout as UndFormLayoutElement, UndGrid as UndGridElement, UndGridItem as UndGridItemElement, UndHeading as UndHeadingElement, UndHoverCard as UndHoverCardElement, UndIcon as UndIconElement, UndIconButton as UndIconButtonElement, UndIndicator as UndIndicatorElement, UndInfoTip as UndInfoTipElement, UndInputGroup as UndInputGroupElement, UndItem as UndItemElement, UndKbd as UndKbdElement, UndLayout as UndLayoutElement, UndLightbox as UndLightboxElement, UndLink as UndLinkElement, UndList as UndListElement, UndListInput as UndListInputElement, UndListItem as UndListItemElement, UndMarkdown as UndMarkdownElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMetadataItem as UndMetadataItemElement, UndMetadataList as UndMetadataListElement, UndMobileNav as UndMobileNavElement, UndMoreMenu as UndMoreMenuElement, UndMultiSelect as UndMultiSelectElement, UndNavIcon as UndNavIconElement, UndNavItem as UndNavItemElement, UndNavMenu as UndNavMenuElement, UndNavMenuItem as UndNavMenuItemElement, UndNumberInput as UndNumberInputElement, UndOutline as UndOutlineElement, UndOverflowList as UndOverflowListElement, UndOverlay as UndOverlayElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndPowerSearch as UndPowerSearchElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndResizeHandle as UndResizeHandleElement, UndScrollArea as UndScrollAreaElement, UndSection as UndSectionElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSelectableCardGroup as UndSelectableCardGroupElement, UndSideNav as UndSideNavElement, UndSideNavHeading as UndSideNavHeadingElement, UndSideNavItem as UndSideNavItemElement, UndSideNavSection as UndSideNavSectionElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSnapPaging as UndSnapPagingElement, UndSpinner as UndSpinnerElement, UndStack as UndStackElement, UndStatusDot as UndStatusDotElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwipe as UndSwipeElement, UndSwipeAction as UndSwipeActionElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabMenu as UndTabMenuElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndText as UndTextElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndThumbnail as UndThumbnailElement, UndTimeInput as UndTimeInputElement, UndTimer as UndTimerElement, UndTimestamp as UndTimestampElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButton as UndToggleButtonElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTopNav as UndTopNavElement, UndTopNavFeaturedCard as UndTopNavFeaturedCardElement, UndTopNavHeading as UndTopNavHeadingElement, UndTopNavItem as UndTopNavItemElement, UndTopNavMenu as UndTopNavMenuElement, UndTopNavMenuItem as UndTopNavMenuItemElement, UndTransferList as UndTransferListElement, UndTreeItem as UndTreeItemElement, UndTreeList as UndTreeListElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';
import type { UndEvent } from './shared.js';
import type { UndAccordionProps } from './und-accordion.js';
import type { UndAlertProps } from './und-alert.js';
import type { UndAppShellProps } from './und-app-shell.js';
import type { UndAspectRatioProps } from './und-aspect-ratio.js';
import type { UndAvatarProps } from './und-avatar.js';
import type { UndAvatarGroupProps } from './und-avatar-group.js';
import type { UndAvatarGroupOverflowProps } from './und-avatar-group-overflow.js';
import type { UndBadgeProps } from './und-badge.js';
import type { UndBannerProps } from './und-banner.js';
import type { UndBlockquoteProps } from './und-blockquote.js';
import type { UndBottomSheetProps } from './und-bottom-sheet.js';
import type { UndBreadcrumbProps } from './und-breadcrumb.js';
import type { UndBreadcrumbItemProps } from './und-breadcrumb-item.js';
import type { UndButtonProps } from './und-button.js';
import type { UndButtonGroupProps } from './und-button-group.js';
import type { UndCalendarProps } from './und-calendar.js';
import type { UndCardProps } from './und-card.js';
import type { UndCarouselProps } from './und-carousel.js';
import type { UndCenterProps } from './und-center.js';
import type { UndChatComposerProps } from './und-chat-composer.js';
import type { UndChatComposerDrawerProps } from './und-chat-composer-drawer.js';
import type { UndChatDictationButtonProps } from './und-chat-dictation-button.js';
import type { UndChatLayoutProps } from './und-chat-layout.js';
import type { UndChatLayoutScrollButtonProps } from './und-chat-layout-scroll-button.js';
import type { UndChatMessageProps } from './und-chat-message.js';
import type { UndChatMessageBubbleProps } from './und-chat-message-bubble.js';
import type { UndChatMessageListProps } from './und-chat-message-list.js';
import type { UndChatMessageMetadataProps } from './und-chat-message-metadata.js';
import type { UndChatSendButtonProps } from './und-chat-send-button.js';
import type { UndChatSuggestionsProps } from './und-chat-suggestions.js';
import type { UndChatSystemMessageProps } from './und-chat-system-message.js';
import type { UndChatTokenizedTextProps } from './und-chat-tokenized-text.js';
import type { UndChatToolCallsProps } from './und-chat-tool-calls.js';
import type { UndCheckboxProps } from './und-checkbox.js';
import type { UndCheckboxListProps } from './und-checkbox-list.js';
import type { UndCitationProps } from './und-citation.js';
import type { UndClickableCardProps } from './und-clickable-card.js';
import type { UndCodeProps } from './und-code.js';
import type { UndCodeBlockProps } from './und-code-block.js';
import type { UndCodeDiffProps } from './und-code-diff.js';
import type { UndCollapsibleProps } from './und-collapsible.js';
import type { UndComboboxProps } from './und-combobox.js';
import type { UndCommandPaletteProps } from './und-command-palette.js';
import type { UndCommentPinProps } from './und-comment-pin.js';
import type { UndComplexSelectProps } from './und-complex-select.js';
import type { UndContextMenuProps } from './und-context-menu.js';
import type { UndDateInputProps } from './und-date-input.js';
import type { UndDateRangeInputProps } from './und-date-range-input.js';
import type { UndDateTimeInputProps } from './und-date-time-input.js';
import type { UndDialogProps } from './und-dialog.js';
import type { UndDividerProps } from './und-divider.js';
import type { UndDrawerProps } from './und-drawer.js';
import type { UndEmptyStateProps } from './und-empty-state.js';
import type { UndFileInputProps } from './und-file-input.js';
import type { UndFormFieldProps } from './und-form-field.js';
import type { UndFormLayoutProps } from './und-form-layout.js';
import type { UndGridProps } from './und-grid.js';
import type { UndGridItemProps } from './und-grid-item.js';
import type { UndHeadingProps } from './und-heading.js';
import type { UndHoverCardProps } from './und-hover-card.js';
import type { UndIconProps } from './und-icon.js';
import type { UndIconButtonProps } from './und-icon-button.js';
import type { UndIndicatorProps } from './und-indicator.js';
import type { UndInfoTipProps } from './und-info-tip.js';
import type { UndInputGroupProps } from './und-input-group.js';
import type { UndItemProps } from './und-item.js';
import type { UndKbdProps } from './und-kbd.js';
import type { UndLayoutProps } from './und-layout.js';
import type { UndLightboxProps } from './und-lightbox.js';
import type { UndLinkProps } from './und-link.js';
import type { UndListProps } from './und-list.js';
import type { UndListInputProps } from './und-list-input.js';
import type { UndListItemProps } from './und-list-item.js';
import type { UndMarkdownProps } from './und-markdown.js';
import type { UndMenuProps } from './und-menu.js';
import type { UndMenuGroupProps } from './und-menu-group.js';
import type { UndMenuItemProps } from './und-menu-item.js';
import type { UndMenuSeparatorProps } from './und-menu-separator.js';
import type { UndMetadataItemProps } from './und-metadata-item.js';
import type { UndMetadataListProps } from './und-metadata-list.js';
import type { UndMobileNavProps } from './und-mobile-nav.js';
import type { UndMoreMenuProps } from './und-more-menu.js';
import type { UndMultiSelectProps } from './und-multi-select.js';
import type { UndNavIconProps } from './und-nav-icon.js';
import type { UndNavItemProps } from './und-nav-item.js';
import type { UndNavMenuProps } from './und-nav-menu.js';
import type { UndNavMenuItemProps } from './und-nav-menu-item.js';
import type { UndNumberInputProps } from './und-number-input.js';
import type { UndOutlineProps } from './und-outline.js';
import type { UndOverflowListProps } from './und-overflow-list.js';
import type { UndOverlayProps } from './und-overlay.js';
import type { UndPaginationProps } from './und-pagination.js';
import type { UndPopoverProps } from './und-popover.js';
import type { UndPowerSearchProps } from './und-power-search.js';
import type { UndProgressProps } from './und-progress.js';
import type { UndRadioProps } from './und-radio.js';
import type { UndRadioGroupProps } from './und-radio-group.js';
import type { UndRadioListProps } from './und-radio-list.js';
import type { UndResizeHandleProps } from './und-resize-handle.js';
import type { UndScrollAreaProps } from './und-scroll-area.js';
import type { UndSectionProps } from './und-section.js';
import type { UndSegmentedControlProps } from './und-segmented-control.js';
import type { UndSegmentedControlItemProps } from './und-segmented-control-item.js';
import type { UndSelectProps } from './und-select.js';
import type { UndSelectableCardProps } from './und-selectable-card.js';
import type { UndSelectableCardGroupProps } from './und-selectable-card-group.js';
import type { UndSideNavProps } from './und-side-nav.js';
import type { UndSideNavHeadingProps } from './und-side-nav-heading.js';
import type { UndSideNavItemProps } from './und-side-nav-item.js';
import type { UndSideNavSectionProps } from './und-side-nav-section.js';
import type { UndSkeletonProps } from './und-skeleton.js';
import type { UndSliderProps } from './und-slider.js';
import type { UndSnapPagingProps } from './und-snap-paging.js';
import type { UndSpinnerProps } from './und-spinner.js';
import type { UndStackProps } from './und-stack.js';
import type { UndStatusDotProps } from './und-status-dot.js';
import type { UndStepProps } from './und-step.js';
import type { UndStepperProps } from './und-stepper.js';
import type { UndSwipeProps } from './und-swipe.js';
import type { UndSwipeActionProps } from './und-swipe-action.js';
import type { UndSwitchProps } from './und-switch.js';
import type { UndTabProps } from './und-tab.js';
import type { UndTabMenuProps } from './und-tab-menu.js';
import type { UndTabPanelProps } from './und-tab-panel.js';
import type { UndTableProps } from './und-table.js';
import type { UndTabsProps } from './und-tabs.js';
import type { UndTextProps } from './und-text.js';
import type { UndTextFieldProps } from './und-text-field.js';
import type { UndTextareaProps } from './und-textarea.js';
import type { UndThumbnailProps } from './und-thumbnail.js';
import type { UndTimeInputProps } from './und-time-input.js';
import type { UndTimerProps } from './und-timer.js';
import type { UndTimestampProps } from './und-timestamp.js';
import type { UndToastProps } from './und-toast.js';
import type { UndToasterProps } from './und-toaster.js';
import type { UndToggleButtonProps } from './und-toggle-button.js';
import type { UndToggleButtonGroupProps } from './und-toggle-button-group.js';
import type { UndTokenProps } from './und-token.js';
import type { UndTokenizerProps } from './und-tokenizer.js';
import type { UndToolbarProps } from './und-toolbar.js';
import type { UndTooltipProps } from './und-tooltip.js';
import type { UndTopNavProps } from './und-top-nav.js';
import type { UndTopNavFeaturedCardProps } from './und-top-nav-featured-card.js';
import type { UndTopNavHeadingProps } from './und-top-nav-heading.js';
import type { UndTopNavItemProps } from './und-top-nav-item.js';
import type { UndTopNavMenuProps } from './und-top-nav-menu.js';
import type { UndTopNavMenuItemProps } from './und-top-nav-menu-item.js';
import type { UndTransferListProps } from './und-transfer-list.js';
import type { UndTreeItemProps } from './und-tree-item.js';
import type { UndTreeListProps } from './und-tree-list.js';
import type { UndTypeaheadProps } from './und-typeahead.js';
import type { UndVisuallyHiddenProps } from './und-visually-hidden.js';

/** Props of every raw `<und-*>` tag, merged into `React.JSX.IntrinsicElements`. */
export interface UndIntrinsicElements {
  'und-accordion': UndAccordionProps;
  'und-alert': Omit<UndAlertProps, 'onUndDismiss'> & {
    /** Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<unknown>, UndAlertElement>) => void;
  };
  'und-app-shell': Omit<UndAppShellProps, 'onUndPanelToggle'> & {
    /** The panel was opened or closed on a narrow layout. */
    'onund-panel-toggle'?: (event: UndEvent<CustomEvent<{open: boolean}>, UndAppShellElement>) => void;
  };
  'und-aspect-ratio': UndAspectRatioProps;
  'und-avatar': UndAvatarProps;
  'und-avatar-group': UndAvatarGroupProps;
  'und-avatar-group-overflow': UndAvatarGroupOverflowProps;
  'und-badge': UndBadgeProps;
  'und-banner': Omit<UndBannerProps, 'onUndOpenChange' | 'onUndDismiss'> & {
    /** The collapsible content was shown or hidden with the toggle. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndBannerElement>) => void;
    /** Before the banner hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<unknown>, UndBannerElement>) => void;
  };
  'und-blockquote': UndBlockquoteProps;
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
  'und-button-group': UndButtonGroupProps;
  'und-calendar': Omit<UndCalendarProps, 'onUndChange' | 'onUndViewChange'> & {
    /** A date was chosen. In range mode it fires after each of the two clicks. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndCalendarElement>) => void;
    /** The first visible month changed. */
    'onund-view-change'?: (event: UndEvent<CustomEvent<{ year: number; month: number }>, UndCalendarElement>) => void;
  };
  'und-card': UndCardProps;
  'und-carousel': Omit<UndCarouselProps, 'onUndSlideChange'> & {
    /** The current slide changed. */
    'onund-slide-change'?: (event: UndEvent<CustomEvent<{ index: number, count: number }>, UndCarouselElement>) => void;
  };
  'und-center': UndCenterProps;
  'und-chat-composer': Omit<UndChatComposerProps, 'onUndSend' | 'onUndInput' | 'onUndChatTrigger' | 'onUndChatSelect' | 'onUndChatPaste' | 'onUndChatFiles' | 'onUndStop' | 'onUndDictation'> & {
    /** The user sent a message (cancelable). */
    'onund-send'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** The user changed the text or tokens. */
    'onund-input'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** A trigger query changed; call `respond(items | Promise)` synchronously to supply the suggestions. */
    'onund-chat-trigger'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** A suggestion was picked (cancelable; edit `token` or `insert` to change what is inserted). */
    'onund-chat-select'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** A paste longer than `paste-as-token` becomes a token (cancelable: pastes as text). */
    'onund-chat-paste'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** Files were pasted or dropped on the token editor. */
    'onund-chat-files'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** The user pressed the stop-generation button. */
    'onund-stop'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
    /** The user toggled dictation; `listening` is the requested state (cancelable). */
    'onund-dictation'?: (event: UndEvent<CustomEvent<{ listening: boolean }>, UndChatComposerElement>) => void;
  };
  'und-chat-composer-drawer': Omit<UndChatComposerDrawerProps, 'onUndToggle'> & {
    /** The drawer was collapsed or expanded. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<{ collapsed: boolean }>, UndChatComposerDrawerElement>) => void;
  };
  'und-chat-dictation-button': Omit<UndChatDictationButtonProps, 'onUndDictationResult' | 'onUndDictation'> & {
    /** Speech was recognised. */
    'onund-dictation-result'?: (event: UndEvent<CustomEvent<{ text: string, final: boolean }>, UndChatDictationButtonElement>) => void;
    /** Listening started or stopped. */
    'onund-dictation'?: (event: UndEvent<CustomEvent<{ listening: boolean }>, UndChatDictationButtonElement>) => void;
  };
  'und-chat-layout': Omit<UndChatLayoutProps, 'onUndScrollState'> & {
    /** The reader scrolled away from or back to the bottom. */
    'onund-scroll-state'?: (event: UndEvent<CustomEvent<{ pinned: boolean }>, UndChatLayoutElement>) => void;
  };
  'und-chat-layout-scroll-button': Omit<UndChatLayoutScrollButtonProps, 'onUndScrollBottom'> & {
    /** The button was pressed. */
    'onund-scroll-bottom'?: (event: UndEvent<CustomEvent<unknown>, UndChatLayoutScrollButtonElement>) => void;
  };
  'und-chat-message': Omit<UndChatMessageProps, 'onUndMessageStreaming' | 'onUndMessageComplete'> & {
    /** `streaming` changed. */
    'onund-message-streaming'?: (event: UndEvent<CustomEvent<{ streaming: boolean }>, UndChatMessageElement>) => void;
    /** Streaming finished. */
    'onund-message-complete'?: (event: UndEvent<CustomEvent<{ author: string, text: string }>, UndChatMessageElement>) => void;
  };
  'und-chat-message-bubble': UndChatMessageBubbleProps;
  'und-chat-message-list': UndChatMessageListProps;
  'und-chat-message-metadata': UndChatMessageMetadataProps;
  'und-chat-send-button': Omit<UndChatSendButtonProps, 'onUndSend' | 'onUndStop'> & {
    /** The send button was pressed. */
    'onund-send'?: (event: UndEvent<CustomEvent<unknown>, UndChatSendButtonElement>) => void;
    /** The stop button was pressed. */
    'onund-stop'?: (event: UndEvent<CustomEvent<unknown>, UndChatSendButtonElement>) => void;
  };
  'und-chat-suggestions': UndChatSuggestionsProps;
  'und-chat-system-message': UndChatSystemMessageProps;
  'und-chat-tokenized-text': UndChatTokenizedTextProps;
  'und-chat-tool-calls': Omit<UndChatToolCallsProps, 'onUndToggle'> & {
    /** The group was expanded or collapsed. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<{ expanded: boolean }>, UndChatToolCallsElement>) => void;
  };
  'und-checkbox': Omit<UndCheckboxProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxElement>, 'onInput' | 'onChange'>;
  'und-checkbox-list': Omit<UndCheckboxListProps, 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxListElement>, 'onChange'>;
  'und-citation': UndCitationProps;
  'und-clickable-card': UndClickableCardProps;
  'und-code': UndCodeProps;
  'und-code-block': Omit<UndCodeBlockProps, 'onUndCopy' | 'onUndWrapChange'> & {
    /** The copy button was used; `success` tells whether the clipboard accepted the text. */
    'onund-copy'?: (event: UndEvent<CustomEvent<unknown>, UndCodeBlockElement>) => void;
    /** The wrap toggle changed `wrap`. */
    'onund-wrap-change'?: (event: UndEvent<CustomEvent<unknown>, UndCodeBlockElement>) => void;
  };
  'und-code-diff': Omit<UndCodeDiffProps, 'onUndToggle' | 'onUndLineClick'> & {
    /** The header chevron folded or unfolded the file. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<{ collapsed: boolean }>, UndCodeDiffElement>) => void;
    /** A line number was pressed (with `line-actions`). */
    'onund-line-click'?: (event: UndEvent<CustomEvent<unknown>, UndCodeDiffElement>) => void;
  };
  'und-collapsible': Omit<UndCollapsibleProps, 'onUndToggle'> & {
    /** The section opened or closed. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndCollapsibleElement>) => void;
  };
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
  'und-comment-pin': UndCommentPinProps;
  'und-complex-select': Omit<UndComplexSelectProps, 'onUndOpenChange'> & {
    /** The popup opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndComplexSelectElement>) => void;
  };
  'und-context-menu': Omit<UndContextMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndContextMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndContextMenuElement>) => void;
  };
  'und-date-input': Omit<UndDateInputProps, 'onUndChange' | 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndDateInputElement>, 'onInput' | 'onChange'> & {
    /** The date was committed (blur, Enter, or a calendar choice). `value` is `YYYY-MM-DD`, or empty. */
    'onund-change'?: (event: UndEvent<CustomEvent<{ value: string }>, UndDateInputElement>) => void;
  };
  'und-date-range-input': Omit<UndDateRangeInputProps, 'onUndChange' | 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndDateRangeInputElement>, 'onInput' | 'onChange'> & {
    /** The range was committed: both dates are set or both are empty. */
    'onund-change'?: (event: UndEvent<CustomEvent<{ start: string; end: string }>, UndDateRangeInputElement>) => void;
  };
  'und-date-time-input': Omit<UndDateTimeInputProps, 'onUndChange'> & {
    /** A part was committed and the combined value changed. `value` is `YYYY-MM-DDTHH:MM`, or empty. */
    'onund-change'?: (event: UndEvent<CustomEvent<{ value: string }>, UndDateTimeInputElement>) => void;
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
  'und-empty-state': UndEmptyStateProps;
  'und-file-input': Omit<UndFileInputProps, 'onChange' | 'onUndReject'> &
    Pick<HTMLAttributes<UndFileInputElement>, 'onChange'> & {
    /** Some files were left out; the detail names them and why. */
    'onund-reject'?: (event: UndEvent<CustomEvent<unknown>, UndFileInputElement>) => void;
  };
  'und-form-field': UndFormFieldProps;
  'und-form-layout': UndFormLayoutProps;
  'und-grid': UndGridProps;
  'und-grid-item': UndGridItemProps;
  'und-heading': UndHeadingProps;
  'und-hover-card': Omit<UndHoverCardProps, 'onUndOpenChange'> & {
    /** The card was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndHoverCardElement>) => void;
  };
  'und-icon': UndIconProps;
  'und-icon-button': Omit<UndIconButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable. */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndIconButtonElement>) => void;
  };
  'und-indicator': UndIndicatorProps;
  'und-info-tip': Omit<UndInfoTipProps, 'onUndOpenChange'> & {
    /** The popover is about to open or close (from `und-popover`). */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndInfoTipElement>) => void;
  };
  'und-input-group': Omit<UndInputGroupProps, 'onInput' | 'onChange' | 'onUndClear'> &
    Pick<HTMLAttributes<UndInputGroupElement>, 'onInput' | 'onChange'> & {
    /** The clear button emptied the input (an `input` event fires too). */
    'onund-clear'?: (event: UndEvent<CustomEvent<unknown>, UndInputGroupElement>) => void;
  };
  'und-item': UndItemProps;
  'und-kbd': UndKbdProps;
  'und-layout': UndLayoutProps;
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
  'und-list': UndListProps;
  'und-list-input': Omit<UndListInputProps, 'onChange'> &
    Pick<HTMLAttributes<UndListInputElement>, 'onChange'>;
  'und-list-item': UndListItemProps;
  'und-markdown': UndMarkdownProps;
  'und-menu': Omit<UndMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMenuElement>) => void;
  };
  'und-menu-group': UndMenuGroupProps;
  'und-menu-item': UndMenuItemProps;
  'und-menu-separator': UndMenuSeparatorProps;
  'und-metadata-item': UndMetadataItemProps;
  'und-metadata-list': UndMetadataListProps;
  'und-mobile-nav': Omit<UndMobileNavProps, 'onUndOpenChange'> & {
    /** The panel opened or closed. The toggle and navigation fire it from this element (cancelable); Escape and the close button fire it from the inner drawer. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndMobileNavElement>) => void;
  };
  'und-more-menu': Omit<UndMoreMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMoreMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMoreMenuElement>) => void;
  };
  'und-multi-select': Omit<UndMultiSelectProps, 'onInput' | 'onChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndMultiSelectElement>, 'onInput' | 'onChange'> & {
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndMultiSelectElement>) => void;
  };
  'und-nav-icon': UndNavIconProps;
  'und-nav-item': UndNavItemProps;
  'und-nav-menu': Omit<UndNavMenuProps, 'onUndClose'> & {
    /** An item was chosen or Escape was pressed. */
    'onund-close'?: (event: UndEvent<CustomEvent<{ reason: 'select' | 'escape' }>, UndNavMenuElement>) => void;
  };
  'und-nav-menu-item': UndNavMenuItemProps;
  'und-number-input': Omit<UndNumberInputProps, 'onInput' | 'onChange' | 'onUndValueChange' | 'onUndClear'> &
    Pick<HTMLAttributes<UndNumberInputElement>, 'onInput' | 'onChange'> & {
    /** The numeric value changed by user input. */
    'onund-value-change'?: (event: UndEvent<CustomEvent<unknown>, UndNumberInputElement>) => void;
    /** The clear button emptied the field (`input`, `change` and `und-value-change` fire too). */
    'onund-clear'?: (event: UndEvent<CustomEvent<unknown>, UndNumberInputElement>) => void;
  };
  'und-outline': Omit<UndOutlineProps, 'onUndCurrentChange'> & {
    /** The current section changed while reading or after choosing an entry. */
    'onund-current-change'?: (event: UndEvent<CustomEvent<unknown>, UndOutlineElement>) => void;
  };
  'und-overflow-list': Omit<UndOverflowListProps, 'onUndOverflowChange'> & {
    /** The number of collapsed items changed. */
    'onund-overflow-change'?: (event: UndEvent<CustomEvent<unknown>, UndOverflowListElement>) => void;
  };
  'und-overlay': UndOverlayProps;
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
  'und-power-search': Omit<UndPowerSearchProps, 'onInput' | 'onChange' | 'onUndChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndPowerSearchElement>, 'onInput' | 'onChange'> & {
    /** The filters changed; says how. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndPowerSearchElement>) => void;
    /** The suggestions opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndPowerSearchElement>) => void;
  };
  'und-progress': UndProgressProps;
  'und-radio': UndRadioProps;
  'und-radio-group': Omit<UndRadioGroupProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRadioGroupElement>, 'onInput' | 'onChange'>;
  'und-radio-list': Omit<UndRadioListProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRadioListElement>, 'onInput' | 'onChange'>;
  'und-resize-handle': Omit<UndResizeHandleProps, 'onUndResize'> & {
    /** The user changed the size, by keys or by dragging. */
    'onund-resize'?: (event: UndEvent<CustomEvent<unknown>, UndResizeHandleElement>) => void;
  };
  'und-scroll-area': UndScrollAreaProps;
  'und-section': UndSectionProps;
  'und-segmented-control': Omit<UndSegmentedControlProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSegmentedControlElement>, 'onInput' | 'onChange'>;
  'und-segmented-control-item': UndSegmentedControlItemProps;
  'und-select': Omit<UndSelectProps, 'onChange' | 'onInput' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndSelectElement>, 'onChange' | 'onInput'> & {
    /** The custom listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndSelectElement>) => void;
  };
  'und-selectable-card': Omit<UndSelectableCardProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSelectableCardElement>, 'onInput' | 'onChange'>;
  'und-selectable-card-group': Omit<UndSelectableCardGroupProps, 'onChange'> &
    Pick<HTMLAttributes<UndSelectableCardGroupElement>, 'onChange'>;
  'und-side-nav': Omit<UndSideNavProps, 'onUndCollapseChange'> & {
    /** The user collapsed or expanded the nav. */
    'onund-collapse-change'?: (event: UndEvent<CustomEvent<unknown>, UndSideNavElement>) => void;
  };
  'und-side-nav-heading': UndSideNavHeadingProps;
  'und-side-nav-item': UndSideNavItemProps;
  'und-side-nav-section': Omit<UndSideNavSectionProps, 'onUndToggle'> & {
    /** The user opened or closed the section. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<unknown>, UndSideNavSectionElement>) => void;
  };
  'und-skeleton': UndSkeletonProps;
  'und-slider': Omit<UndSliderProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSliderElement>, 'onInput' | 'onChange'>;
  'und-snap-paging': Omit<UndSnapPagingProps, 'onUndPageChange'> & {
    /** The settled page changed. */
    'onund-page-change'?: (event: UndEvent<CustomEvent<{ page: number; pages: number }>, UndSnapPagingElement>) => void;
  };
  'und-spinner': UndSpinnerProps;
  'und-stack': UndStackProps;
  'und-status-dot': UndStatusDotProps;
  'und-step': UndStepProps;
  'und-stepper': Omit<UndStepperProps, 'onUndStepSelect'> & {
    /** The user chose a step. Cancelable: `preventDefault()` keeps `current` where it is. */
    'onund-step-select'?: (event: UndEvent<CustomEvent<unknown>, UndStepperElement>) => void;
  };
  'und-swipe': Omit<UndSwipeProps, 'onUndSwipeChange' | 'onUndSwipeAction'> & {
    /** The open side changed. */
    'onund-swipe-change'?: (event: UndEvent<CustomEvent<unknown>, UndSwipeElement>) => void;
    /** An action was activated. */
    'onund-swipe-action'?: (event: UndEvent<CustomEvent<unknown>, UndSwipeElement>) => void;
  };
  'und-swipe-action': UndSwipeActionProps;
  'und-switch': Omit<UndSwitchProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSwitchElement>, 'onInput' | 'onChange'>;
  'und-tab': UndTabProps;
  'und-tab-menu': UndTabMenuProps;
  'und-tab-panel': UndTabPanelProps;
  'und-table': Omit<UndTableProps, 'onUndSort' | 'onUndSelectionChange' | 'onUndColumnResize' | 'onUndExpandChange' | 'onUndColumnsChange'> & {
    /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
    'onund-sort'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user changed the row selection. */
    'onund-selection-change'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user resized a column. */
    'onund-column-resize'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user expanded or collapsed a row. */
    'onund-expand-change'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** `setColumnHidden()` changed which columns are shown. */
    'onund-columns-change'?: (event: UndEvent<CustomEvent<{ hidden: number[] }>, UndTableElement>) => void;
  };
  'und-tabs': Omit<UndTabsProps, 'onUndChange'> & {
    /** The user selected another tab. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTabsElement>) => void;
  };
  'und-text': UndTextProps;
  'und-text-field': Omit<UndTextFieldProps, 'onUndClear' | 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextFieldElement>, 'onInput' | 'onChange'> & {
    /** The clear button emptied the input (an `input` event fires too). */
    'onund-clear'?: (event: UndEvent<CustomEvent<unknown>, UndTextFieldElement>) => void;
  };
  'und-textarea': Omit<UndTextareaProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextareaElement>, 'onInput' | 'onChange'>;
  'und-thumbnail': Omit<UndThumbnailProps, 'onUndLoad' | 'onUndError' | 'onUndRemove'> & {
    /** The image loaded. */
    'onund-load'?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
    /** The image failed; the fallback is shown. */
    'onund-error'?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
    /** The remove button was pressed (remove the thumbnail yourself). */
    'onund-remove'?: (event: UndEvent<CustomEvent<undefined>, UndThumbnailElement>) => void;
  };
  'und-time-input': Omit<UndTimeInputProps, 'onUndChange' | 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTimeInputElement>, 'onInput' | 'onChange'> & {
    /** The time was committed (blur, Enter, or a key step). `value` is `HH:MM`, or empty. */
    'onund-change'?: (event: UndEvent<CustomEvent<{ value: string }>, UndTimeInputElement>) => void;
  };
  'und-timer': Omit<UndTimerProps, 'onUndTick' | 'onUndComplete'> & {
    /** The displayed second changed. */
    'onund-tick'?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
    /** A countdown reached zero. */
    'onund-complete'?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
  };
  'und-timestamp': UndTimestampProps;
  'und-toast': Omit<UndToastProps, 'onUndDismiss'> & {
    /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<{ reason: string }>, UndToastElement>) => void;
  };
  'und-toaster': UndToasterProps;
  'und-toggle-button': Omit<UndToggleButtonProps, 'onUndPressedChange'> & {
    /** About to change the pressed state. Cancelable. */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndToggleButtonElement>) => void;
  };
  'und-toggle-button-group': Omit<UndToggleButtonGroupProps, 'onUndChange'> & {
    /** The user changed the selection. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndToggleButtonGroupElement>) => void;
  };
  'und-token': Omit<UndTokenProps, 'onUndRemove'> & {
    /** The remove button was activated. */
    'onund-remove'?: (event: UndEvent<CustomEvent<unknown>, UndTokenElement>) => void;
  };
  'und-tokenizer': Omit<UndTokenizerProps, 'onInput' | 'onChange' | 'onUndChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndTokenizerElement>, 'onInput' | 'onChange'> & {
    /** Tokens were added or removed; the detail says which. (`change` fires as well.) */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTokenizerElement>) => void;
    /** The suggestions opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndTokenizerElement>) => void;
  };
  'und-toolbar': UndToolbarProps;
  'und-tooltip': Omit<UndTooltipProps, 'onUndOpenChange'> & {
    /** The tooltip was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndTooltipElement>) => void;
  };
  'und-top-nav': UndTopNavProps;
  'und-top-nav-featured-card': UndTopNavFeaturedCardProps;
  'und-top-nav-heading': UndTopNavHeadingProps;
  'und-top-nav-item': UndTopNavItemProps;
  'und-top-nav-menu': Omit<UndTopNavMenuProps, 'onUndOpenChange'> & {
    /** The panel opened or closed (user action). */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndTopNavMenuElement>) => void;
  };
  'und-top-nav-menu-item': UndTopNavMenuItemProps;
  'und-transfer-list': Omit<UndTransferListProps, 'onInput' | 'onChange' | 'onUndChange'> &
    Pick<HTMLAttributes<UndTransferListElement>, 'onInput' | 'onChange'> & {
    /** The selection changed; says how. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTransferListElement>) => void;
  };
  'und-tree-item': Omit<UndTreeItemProps, 'onUndExpandChange' | 'onUndLoadChildren' | 'onUndActivate'> & {
    /** The user opened or closed the branch. */
    'onund-expand-change'?: (event: UndEvent<CustomEvent<unknown>, UndTreeItemElement>) => void;
    /** A lazy branch was opened and needs its children. Add the child items, or set `loading` to `false` (and `lazy` to `false` when there are none). */
    'onund-load-children'?: (event: UndEvent<CustomEvent<{ value: string }>, UndTreeItemElement>) => void;
    /** The user pressed Enter on the item. */
    'onund-activate'?: (event: UndEvent<CustomEvent<{ value: string }>, UndTreeItemElement>) => void;
  };
  'und-tree-list': Omit<UndTreeListProps, 'onUndSelect'> & {
    /** The user selected or deselected an item. */
    'onund-select'?: (event: UndEvent<CustomEvent<unknown>, UndTreeListElement>) => void;
  };
  'und-typeahead': Omit<UndTypeaheadProps, 'onUndSearch' | 'onChange' | 'onInput' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndTypeaheadElement>, 'onChange' | 'onInput'> & {
    /** The user typed; load options for `detail.query`. `detail.signal` aborts when the search is superseded. */
    'onund-search'?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
  };
  'und-visually-hidden': UndVisuallyHiddenProps;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndIntrinsicElements {}
  }
}
