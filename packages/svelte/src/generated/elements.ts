// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
// The import is aliased: inside the augmentation an unaliased name resolves to
// the augmented module, so tsc drops the import from the emitted .d.ts.
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAppShell as UndAppShellElement, UndAspectRatio as UndAspectRatioElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndAvatarGroupOverflow as UndAvatarGroupOverflowElement, UndBadge as UndBadgeElement, UndBanner as UndBannerElement, UndBlockquote as UndBlockquoteElement, UndBottomSheet as UndBottomSheetElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCalendar as UndCalendarElement, UndCard as UndCardElement, UndCarousel as UndCarouselElement, UndCenter as UndCenterElement, UndChatComposer as UndChatComposerElement, UndChatComposerDrawer as UndChatComposerDrawerElement, UndChatDictationButton as UndChatDictationButtonElement, UndChatLayout as UndChatLayoutElement, UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement, UndChatMessage as UndChatMessageElement, UndChatMessageBubble as UndChatMessageBubbleElement, UndChatMessageList as UndChatMessageListElement, UndChatMessageMetadata as UndChatMessageMetadataElement, UndChatSendButton as UndChatSendButtonElement, UndChatSuggestions as UndChatSuggestionsElement, UndChatSystemMessage as UndChatSystemMessageElement, UndChatTokenizedText as UndChatTokenizedTextElement, UndChatToolCalls as UndChatToolCallsElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndCitation as UndCitationElement, UndClickableCard as UndClickableCardElement, UndCode as UndCodeElement, UndCodeBlock as UndCodeBlockElement, UndCodeDiff as UndCodeDiffElement, UndCollapsible as UndCollapsibleElement, UndCombobox as UndComboboxElement, UndCommandPalette as UndCommandPaletteElement, UndCommentPin as UndCommentPinElement, UndComplexSelect as UndComplexSelectElement, UndContextMenu as UndContextMenuElement, UndDateInput as UndDateInputElement, UndDateRangeInput as UndDateRangeInputElement, UndDateTimeInput as UndDateTimeInputElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndEmptyState as UndEmptyStateElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndFormLayout as UndFormLayoutElement, UndGrid as UndGridElement, UndGridItem as UndGridItemElement, UndHeading as UndHeadingElement, UndHoverCard as UndHoverCardElement, UndIcon as UndIconElement, UndIconButton as UndIconButtonElement, UndIndicator as UndIndicatorElement, UndInfoTip as UndInfoTipElement, UndInputGroup as UndInputGroupElement, UndItem as UndItemElement, UndKbd as UndKbdElement, UndLayout as UndLayoutElement, UndLightbox as UndLightboxElement, UndLink as UndLinkElement, UndList as UndListElement, UndListInput as UndListInputElement, UndListItem as UndListItemElement, UndMarkdown as UndMarkdownElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMetadataItem as UndMetadataItemElement, UndMetadataList as UndMetadataListElement, UndMobileNav as UndMobileNavElement, UndMoreMenu as UndMoreMenuElement, UndMultiSelect as UndMultiSelectElement, UndNavIcon as UndNavIconElement, UndNavItem as UndNavItemElement, UndNavMenu as UndNavMenuElement, UndNavMenuItem as UndNavMenuItemElement, UndNumberInput as UndNumberInputElement, UndOutline as UndOutlineElement, UndOverflowList as UndOverflowListElement, UndOverlay as UndOverlayElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndPowerSearch as UndPowerSearchElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndResizeHandle as UndResizeHandleElement, UndScrollArea as UndScrollAreaElement, UndSection as UndSectionElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSelectableCardGroup as UndSelectableCardGroupElement, UndSideNav as UndSideNavElement, UndSideNavHeading as UndSideNavHeadingElement, UndSideNavItem as UndSideNavItemElement, UndSideNavSection as UndSideNavSectionElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSnapPaging as UndSnapPagingElement, UndSpinner as UndSpinnerElement, UndStack as UndStackElement, UndStatusDot as UndStatusDotElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwipe as UndSwipeElement, UndSwipeAction as UndSwipeActionElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabMenu as UndTabMenuElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndText as UndTextElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndThumbnail as UndThumbnailElement, UndTimeInput as UndTimeInputElement, UndTimer as UndTimerElement, UndTimestamp as UndTimestampElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButton as UndToggleButtonElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTopNav as UndTopNavElement, UndTopNavFeaturedCard as UndTopNavFeaturedCardElement, UndTopNavHeading as UndTopNavHeadingElement, UndTopNavItem as UndTopNavItemElement, UndTopNavMenu as UndTopNavMenuElement, UndTopNavMenuItem as UndTopNavMenuItemElement, UndTransferList as UndTransferListElement, UndTreeItem as UndTreeItemElement, UndTreeList as UndTreeListElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-accordion': Omit<SvelteHTMLAttributes<UndAccordionElement>, 'type' | 'variant' | 'density'> & {
      /** `single` keeps at most one item open; `multiple` lets items open independently. */
      type?: UndAccordionElement['type'];
      /** `divided` separates items with hairlines; `card` draws every item as its own card, 8px apart. */
      variant?: UndAccordionElement['variant'];
      /** Header spacing of divided rows: `compact` (4px), `balanced` (8px, the default) or `spacious` (12px). */
      density?: UndAccordionElement['density'];
    };
    'und-alert': Omit<SvelteHTMLAttributes<UndAlertElement>, 'tone' | 'live' | 'dismissible' | 'dismissLabel' | 'dismiss-label'> & {
      /** Color intent and default icon. */
      tone?: UndAlertElement['tone'];
      /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
      live?: UndAlertElement['live'];
      /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
      dismissible?: UndAlertElement['dismissible'];
      /** Accessible name of the dismiss button (localise it). */
      dismissLabel?: UndAlertElement['dismissLabel'];
      'dismiss-label'?: UndAlertElement['dismissLabel'];
      'onund-dismiss'?: (event: CustomEvent<unknown>) => void;
    };
    'und-app-shell': Omit<SvelteHTMLAttributes<UndAppShellElement>, 'open' | 'variant' | 'panelRole' | 'panel-role' | 'panelLabel' | 'panel-label' | 'skipLabel' | 'skip-label' | 'toggleLabel' | 'toggle-label' | 'mobileNav' | 'mobile-nav'> & {
      /** Whether the side panel is open on a narrow layout. Wide layouts always show it. */
      open?: UndAppShellElement['open'];
      /** Surface treatment: unset keeps the divided panel; `elevated` puts the panel on the page wash and raises the main area as a surface (rounded at its leading corner under a header bar on wide layouts). */
      variant?: UndAppShellElement['variant'];
      /** Role of the side panel: `navigation` (default) or `complementary`. */
      panelRole?: UndAppShellElement['panelRole'];
      /** Accessible name of the side panel landmark. */
      panelLabel?: UndAppShellElement['panelLabel'];
      /** Text of the skip link. */
      skipLabel?: UndAppShellElement['skipLabel'];
      /** Text of the button that opens the panel on narrow layouts. */
      toggleLabel?: UndAppShellElement['toggleLabel'];
      /** Narrow-layout presentation of the panel: `drawer` (default) opens it in a modal drawer from a hamburger in the top bar; `inline` keeps the earlier text toggle that shows it above the content. */
      mobileNav?: UndAppShellElement['mobileNav'];
      'panel-role'?: UndAppShellElement['panelRole'];
      'panel-label'?: UndAppShellElement['panelLabel'];
      'skip-label'?: UndAppShellElement['skipLabel'];
      'toggle-label'?: UndAppShellElement['toggleLabel'];
      'mobile-nav'?: UndAppShellElement['mobileNav'];
      'onund-panel-toggle'?: (event: CustomEvent<{open: boolean}>) => void;
    };
    'und-aspect-ratio': Omit<SvelteHTMLAttributes<UndAspectRatioElement>, 'ratio' | 'fit' | 'shape'> & {
      /** Width over height: `16/9`, `4:3` or a number such as `1.5`. */
      ratio?: UndAspectRatioElement['ratio'];
      /** How the child fills the box: `cover` (default), `contain`, `fill`, or `center` (natural size, centered). */
      fit?: UndAspectRatioElement['fit'];
      /** Shape of the box: `rectangle` (default) or `ellipse` (a circle at `1/1`). */
      shape?: UndAspectRatioElement['shape'];
    };
    'und-avatar': Omit<SvelteHTMLAttributes<UndAvatarElement>, 'src' | 'name' | 'size' | 'shape' | 'status' | 'statusLabel' | 'status-label' | 'decorative' | 'fallbackSrc' | 'fallback-src' | 'href' | 'target' | 'rel' | 'interactive' | 'tooltip' | 'loading' | 'referrerPolicy' | 'referrerpolicy' | 'drawInitials'> & {
      /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
      src?: UndAvatarElement['src'];
      /** Name of the person or entity: the accessible name and the source of the initials. */
      name?: UndAvatarElement['name'];
      /** Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px. */
      size?: UndAvatarElement['size'];
      /** Corner style: `circle`, `rounded` (8px corners) or `square`. */
      shape?: UndAvatarElement['shape'];
      /** Presence indicator. It is part of the accessible name, and each status has its own look besides colour (offline is a hollow ring, busy a minus bar). */
      status?: UndAvatarElement['status'];
      /** Spoken text for `status` (defaults to the status value). Localize it. */
      statusLabel?: UndAvatarElement['statusLabel'];
      /** Hides the avatar from assistive technology (it sits next to a visible name). */
      decorative?: UndAvatarElement['decorative'];
      /** Image tried when `src` fails to load; the initials show when it fails too. */
      fallbackSrc?: UndAvatarElement['fallbackSrc'];
      /** Makes the avatar a link to this URL (named by `name`). */
      href?: UndAvatarElement['href'];
      /** Link target (with `href`). A new-context target adds `noopener noreferrer`. */
      target?: UndAvatarElement['target'];
      /** Link `rel` (with `href`). */
      rel?: UndAvatarElement['rel'];
      /** Makes the avatar a button (named by `name`); listen for `click`. */
      interactive?: UndAvatarElement['interactive'];
      /** Tooltip on hover and keyboard focus: the name when the attribute is present and empty, otherwise its text. Omit it for no tooltip. */
      tooltip?: UndAvatarElement['tooltip'];
      /** Image loading strategy. */
      loading?: UndAvatarElement['loading'];
      /** Referrer policy for the image request. */
      referrerPolicy?: UndAvatarElement['referrerPolicy'];
      drawInitials?: UndAvatarElement['drawInitials'];
      'status-label'?: UndAvatarElement['statusLabel'];
      'fallback-src'?: UndAvatarElement['fallbackSrc'];
      referrerpolicy?: UndAvatarElement['referrerPolicy'];
    };
    'und-avatar-group': Omit<SvelteHTMLAttributes<UndAvatarGroupElement>, 'label' | 'max' | 'size' | 'shape' | 'moreLabel' | 'more-label'> & {
      /** Accessible name of the group, such as "Project members". */
      label?: UndAvatarGroupElement['label'];
      /** Maximum number of avatars shown before the "+N" counter. */
      max?: UndAvatarGroupElement['max'];
      /** Size of the overlap and of the "+N" counter; match it to the avatars. */
      size?: UndAvatarGroupElement['size'];
      /** Corner style of the rings and the "+N" counter; match it to the avatars. */
      shape?: UndAvatarGroupElement['shape'];
      /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
      moreLabel?: UndAvatarGroupElement['moreLabel'];
      'more-label'?: UndAvatarGroupElement['moreLabel'];
    };
    'und-avatar-group-overflow': Omit<SvelteHTMLAttributes<UndAvatarGroupOverflowElement>, 'count' | 'label' | 'interactive'> & {
      /** Number of people the group does not show. */
      count?: UndAvatarGroupOverflowElement['count'];
      /** Accessible name; `{count}` is replaced by the count (default `{count} more`). Localize it. */
      label?: UndAvatarGroupOverflowElement['label'];
      /** Renders the counter as a button (listen for `click`). */
      interactive?: UndAvatarGroupOverflowElement['interactive'];
    };
    'und-badge': Omit<SvelteHTMLAttributes<UndBadgeElement>, 'tone' | 'variant' | 'size' | 'dot' | 'color'> & {
      /** Color intent. */
      tone?: UndBadgeElement['tone'];
      /** Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are solid and every other badge is a soft tint. */
      variant?: UndBadgeElement['variant'];
      /** Size of the badge. */
      size?: UndBadgeElement['size'];
      /** Shows a status dot before the text (decorative; the text carries the meaning). */
      dot?: UndBadgeElement['dot'];
      /** Categorical colour (a tinted fill with dark text); overrides `tone`. */
      color?: UndBadgeElement['color'];
    };
    'und-banner': Omit<SvelteHTMLAttributes<UndBannerElement>, 'tone' | 'live' | 'dismissible' | 'sticky' | 'label' | 'dismissLabel' | 'dismiss-label' | 'heading' | 'container' | 'description' | 'collapsible' | 'open' | 'expandLabel' | 'expand-label' | 'elevation'> & {
      /** Color intent and default icon. */
      tone?: UndBannerElement['tone'];
      /** Live region behaviour. `off` for a banner that is there on load; `polite` (role `status`) or `assertive` (role `alert`) for one that appears or changes later. A live banner is not also a region. */
      live?: UndBannerElement['live'];
      /** Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner. */
      dismissible?: UndBannerElement['dismissible'];
      /** Keeps the banner at the top of its scroll container while scrolling. */
      sticky?: UndBannerElement['sticky'];
      /** Makes the banner a named region (`role="region"`) so it is listed among the page landmarks. Leave it out for a short-lived banner. */
      label?: UndBannerElement['label'];
      /** Accessible name of the dismiss button (localise it). */
      dismissLabel?: UndBannerElement['dismissLabel'];
      /** A short heading above the message (use the `heading` slot for rich content). With a heading, the message is set smaller, as its description. */
      heading?: UndBannerElement['heading'];
      /** `section` (default): square, for the top of a page or section. `card`: rounded, for a banner inside the page flow. */
      container?: UndBannerElement['container'];
      /** Secondary text under the heading (the default slot adds to it). */
      description?: UndBannerElement['description'];
      /** Adds a chevron button that shows and hides the `content` slot. */
      collapsible?: UndBannerElement['collapsible'];
      /** Whether the `content` slot is shown when `collapsible` (it always shows otherwise). */
      open?: UndBannerElement['open'];
      /** Accessible name of the expand and collapse button (localise it). */
      expandLabel?: UndBannerElement['expandLabel'];
      /** Shadow depth (`none`, `low`, `med`, `high`), for a floating banner. */
      elevation?: UndBannerElement['elevation'];
      'dismiss-label'?: UndBannerElement['dismissLabel'];
      'expand-label'?: UndBannerElement['expandLabel'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-dismiss'?: (event: CustomEvent<unknown>) => void;
    };
    'und-blockquote': Omit<SvelteHTMLAttributes<UndBlockquoteElement>, 'cite'> & {
      /** URL of the source, set on the `blockquote`. Only http(s), mailto, tel and relative URLs are used; anything else is dropped. */
      cite?: UndBlockquoteElement['cite'];
    };
    'und-bottom-sheet': Omit<SvelteHTMLAttributes<UndBottomSheetElement>, 'snapPoints' | 'snap-points' | 'snap' | 'height' | 'handleLabel' | 'handle-label' | 'placement' | 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'header-divider' | 'presentation' | 'width' | 'maxHeight' | 'max-height' | 'size' | 'closedBy' | 'closedby' | 'label' | 'description' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'labelHidden' | 'label-hidden' | 'returnValue'> & {
      /** Heights the sheet snaps to, as fractions of the viewport height (`0.4,0.9`), lowest first. Without snap points the sheet has one height (`--und-drawer-size`) and can only be dismissed by swiping. */
      snapPoints?: UndBottomSheetElement['snapPoints'];
      /** Index into `snap-points` of the current height. */
      snap?: UndBottomSheetElement['snap'];
      /** Height budget without snap points: `hug` (fits the content, at most 92% of the viewport), `capped` (62%), `tall` (92%) or any CSS length. Unset is `capped` (`--und-drawer-size` overrides it). */
      height?: UndBottomSheetElement['height'];
      /** Accessible name of the resize handle (shown only with several snap points). */
      handleLabel?: UndBottomSheetElement['handleLabel'];
      /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
      placement?: UndBottomSheetElement['placement'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndBottomSheetElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndBottomSheetElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
      variant?: UndBottomSheetElement['variant'];
      /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
      purpose?: UndBottomSheetElement['purpose'];
      /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
      inline?: UndBottomSheetElement['inline'];
      /** Draws a hairline between the header (title and description) and the body. */
      headerDivider?: UndBottomSheetElement['headerDivider'];
      /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
      presentation?: UndBottomSheetElement['presentation'];
      /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
      width?: UndBottomSheetElement['width'];
      /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
      maxHeight?: UndBottomSheetElement['maxHeight'];
      /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
      size?: UndBottomSheetElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndBottomSheetElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndBottomSheetElement['label'];
      /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
      description?: UndBottomSheetElement['description'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
      initialFocus?: UndBottomSheetElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndBottomSheetElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndBottomSheetElement['noCloseButton'];
      /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
      labelHidden?: UndBottomSheetElement['labelHidden'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndBottomSheetElement['returnValue'];
      'snap-points'?: UndBottomSheetElement['snapPoints'];
      'handle-label'?: UndBottomSheetElement['handleLabel'];
      'header-divider'?: boolean;
      'max-height'?: UndBottomSheetElement['maxHeight'];
      closedby?: UndBottomSheetElement['closedBy'];
      'initial-focus'?: UndBottomSheetElement['initialFocus'];
      'close-label'?: UndBottomSheetElement['closeLabel'];
      'no-close-button'?: boolean;
      'label-hidden'?: boolean;
      'onund-snap-change'?: (event: CustomEvent<{ index: number; fraction: number }>) => void;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-breadcrumb': Omit<SvelteHTMLAttributes<UndBreadcrumbElement>, 'variant' | 'separator' | 'label'> & {
      /** Text size and tone: `default` or `supporting` (smaller, secondary). */
      variant?: UndBreadcrumbElement['variant'];
      /** Glyph between the steps: `slash` (default), `chevron`, or any short text such as `→` or `·`. */
      separator?: UndBreadcrumbElement['separator'];
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndBreadcrumbElement['label'];
    };
    'und-breadcrumb-item': Omit<SvelteHTMLAttributes<UndBreadcrumbItemElement>, 'menu' | 'href' | 'current'> & {
      /** Turns the item into a menu button. Put `und-menu-item` children with `slot="menu"` inside the item; the label is the trigger. */
      menu?: UndBreadcrumbItemElement['menu'];
      /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
      href?: UndBreadcrumbItemElement['href'];
      /** Marks this item as the current page. By default the last item is current. */
      current?: UndBreadcrumbItemElement['current'];
    };
    'und-button': Omit<SvelteHTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'elevation' | 'iconOnly' | 'icon-only' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
      /** Visual style. */
      variant?: UndButtonElement['variant'];
      /** Color intent. */
      tone?: UndButtonElement['tone'];
      /** Size of the button. */
      size?: UndButtonElement['size'];
      /** Behaviour inside a form, as on a native button. Ignored in link mode. */
      type?: UndButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. */
      disabled?: UndButtonElement['disabled'];
      /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
      disabledFocusable?: UndButtonElement['disabledFocusable'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
      label?: UndButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndButtonElement['fullWidth'];
      /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
      elevation?: UndButtonElement['elevation'];
      /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
      iconOnly?: UndButtonElement['iconOnly'];
      /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
      toggle?: UndButtonElement['toggle'];
      /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
      pressed?: UndButtonElement['pressed'];
      /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndButtonElement['href'];
      /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndButtonElement['target'];
      /** Link relationship (link mode). */
      rel?: UndButtonElement['rel'];
      /** Downloads the linked resource, optionally under this file name (link mode). */
      download?: UndButtonElement['download'];
      /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
      command?: UndButtonElement['command'];
      /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
      commandFor?: UndButtonElement['commandFor'];
      'disabled-focusable'?: boolean;
      'loading-label'?: UndButtonElement['loadingLabel'];
      'full-width'?: boolean;
      'icon-only'?: boolean;
      commandfor?: UndButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-button-group': Omit<SvelteHTMLAttributes<UndButtonGroupElement>, 'label' | 'variant' | 'orientation' | 'elevation'> & {
      /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
      label?: UndButtonGroupElement['label'];
      /** `attached` joins the buttons into one strip; `separated` spaces them. */
      variant?: UndButtonGroupElement['variant'];
      /** Direction the buttons are laid out in. */
      orientation?: UndButtonGroupElement['orientation'];
      /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
      elevation?: UndButtonGroupElement['elevation'];
    };
    'und-calendar': Omit<SvelteHTMLAttributes<UndCalendarElement>, 'mode' | 'value' | 'start' | 'end' | 'min' | 'max' | 'months' | 'locale' | 'weekStart' | 'week-start' | 'hideOutsideDays' | 'hide-outside-days' | 'today' | 'focusDate' | 'focus-date' | 'isDateDisabled'> & {
      /** `single` selects one date, `range` selects a start and an end. */
      mode?: UndCalendarElement['mode'];
      /** Selected date in single mode, `YYYY-MM-DD`. */
      value?: UndCalendarElement['value'];
      /** Range start in range mode, `YYYY-MM-DD`. */
      start?: UndCalendarElement['start'];
      /** Range end in range mode, `YYYY-MM-DD`. */
      end?: UndCalendarElement['end'];
      /** Earliest selectable date, `YYYY-MM-DD`. */
      min?: UndCalendarElement['min'];
      /** Latest selectable date, `YYYY-MM-DD`. */
      max?: UndCalendarElement['max'];
      /** Number of months shown side by side (1 to 3). */
      months?: UndCalendarElement['months'];
      /** BCP 47 tag for names and week data. Defaults to the language of the page. */
      locale?: UndCalendarElement['locale'];
      /** First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's. */
      weekStart?: UndCalendarElement['weekStart'];
      /** Hides the days of neighbouring months. */
      hideOutsideDays?: UndCalendarElement['hideOutsideDays'];
      /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
      today?: UndCalendarElement['today'];
      /** Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today. */
      focusDate?: UndCalendarElement['focusDate'];
      /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
      isDateDisabled?: UndCalendarElement['isDateDisabled'];
      'week-start'?: UndCalendarElement['weekStart'];
      'hide-outside-days'?: boolean;
      'focus-date'?: UndCalendarElement['focusDate'];
      'onund-change'?: (event: CustomEvent<unknown>) => void;
      'onund-view-change'?: (event: CustomEvent<{ year: number; month: number }>) => void;
    };
    'und-card': Omit<SvelteHTMLAttributes<UndCardElement>, 'variant' | 'padding' | 'elevation' | 'headingLevel' | 'heading-level' | 'href' | 'target' | 'rel'> & {
      /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
      variant?: UndCardElement['variant'];
      /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
      padding?: UndCardElement['padding'];
      /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
      elevation?: UndCardElement['elevation'];
      /** Level of the heading (1 to 6), so the card fits the page outline. */
      headingLevel?: UndCardElement['headingLevel'];
      /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndCardElement['href'];
      /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndCardElement['target'];
      /** Link relationship (with `href`). */
      rel?: UndCardElement['rel'];
      'heading-level'?: UndCardElement['headingLevel'];
    };
    'und-carousel': Omit<SvelteHTMLAttributes<UndCarouselElement>, 'index' | 'label' | 'picker' | 'loop' | 'layout' | 'slidesPerView' | 'slides-per-view' | 'peek' | 'snap' | 'autoplay' | 'interval' | 'previousLabel' | 'previous-label' | 'nextLabel' | 'next-label' | 'pickerLabel' | 'picker-label' | 'pickLabel' | 'pick-label' | 'slideLabel' | 'slide-label' | 'playLabel' | 'play-label' | 'pauseLabel' | 'pause-label'> & {
      /** Zero-based index of the current slide. */
      index?: UndCarouselElement['index'];
      /** Accessible name of the carousel. */
      label?: UndCarouselElement['label'];
      /** How the reader picks a slide: `tabs` (tab list), `buttons` or `none`. */
      picker?: UndCarouselElement['picker'];
      /** Wrap from the last slide to the first and back. */
      loop?: UndCarouselElement['loop'];
      /** `slide` (default) shows one slide at a time; `scroll` shows a horizontal scroll strip of slides. */
      layout?: UndCarouselElement['layout'];
      /** With `layout="scroll"`: how many slides fill one view. Unset (0) keeps each slide at its own width. */
      slidesPerView?: UndCarouselElement['slidesPerView'];
      /** With `layout="scroll"` and `slides-per-view`: leave room so part of the next slide shows. */
      peek?: UndCarouselElement['peek'];
      /** With `layout="scroll"`: snap slides to the start edge. */
      snap?: UndCarouselElement['snap'];
      /** Rotate automatically. Off by default; see the class description. */
      autoplay?: UndCarouselElement['autoplay'];
      /** Milliseconds each slide shows while rotating. */
      interval?: UndCarouselElement['interval'];
      previousLabel?: UndCarouselElement['previousLabel'];
      nextLabel?: UndCarouselElement['nextLabel'];
      pickerLabel?: UndCarouselElement['pickerLabel'];
      /** Name of a picker button; `{n}` is the slide number. */
      pickLabel?: UndCarouselElement['pickLabel'];
      /** Label of each slide; `{n}` is the number and `{total}` the count. */
      slideLabel?: UndCarouselElement['slideLabel'];
      playLabel?: UndCarouselElement['playLabel'];
      pauseLabel?: UndCarouselElement['pauseLabel'];
      'slides-per-view'?: UndCarouselElement['slidesPerView'];
      'previous-label'?: UndCarouselElement['previousLabel'];
      'next-label'?: UndCarouselElement['nextLabel'];
      'picker-label'?: UndCarouselElement['pickerLabel'];
      'pick-label'?: UndCarouselElement['pickLabel'];
      'slide-label'?: UndCarouselElement['slideLabel'];
      'play-label'?: UndCarouselElement['playLabel'];
      'pause-label'?: UndCarouselElement['pauseLabel'];
      'onund-slide-change'?: (event: CustomEvent<{ index: number, count: number }>) => void;
    };
    'und-center': Omit<SvelteHTMLAttributes<UndCenterElement>, 'max' | 'intrinsic' | 'text' | 'axis' | 'inline' | 'padding' | 'paddingInline' | 'padding-inline' | 'paddingBlock' | 'padding-block' | 'paddingInlineStart' | 'padding-inline-start' | 'paddingInlineEnd' | 'padding-inline-end' | 'paddingBlockStart' | 'padding-block-start' | 'paddingBlockEnd' | 'padding-block-end'> & {
      /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
      max?: UndCenterElement['max'];
      /** Centers each child by its own width instead of stretching it. */
      intrinsic?: UndCenterElement['intrinsic'];
      /** Centers the text too. */
      text?: UndCenterElement['text'];
      /** Flex centering: `both`, `horizontal` or `vertical`. Unset keeps the max-width column. */
      axis?: UndCenterElement['axis'];
      /** An inline flex box that centers its content (both axes unless `axis` says otherwise). */
      inline?: UndCenterElement['inline'];
      /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Replaces the gutter. */
      padding?: UndCenterElement['padding'];
      /** Inline (start and end) padding, a space step. Wins over `padding`. */
      paddingInline?: UndCenterElement['paddingInline'];
      /** Block (top and bottom) padding, a space step. Wins over `padding`. */
      paddingBlock?: UndCenterElement['paddingBlock'];
      /** Inline-start padding, a space step. Wins over `padding-inline`. */
      paddingInlineStart?: UndCenterElement['paddingInlineStart'];
      /** Inline-end padding, a space step. Wins over `padding-inline`. */
      paddingInlineEnd?: UndCenterElement['paddingInlineEnd'];
      /** Block-start padding, a space step. Wins over `padding-block`. */
      paddingBlockStart?: UndCenterElement['paddingBlockStart'];
      /** Block-end padding, a space step. Wins over `padding-block`. */
      paddingBlockEnd?: UndCenterElement['paddingBlockEnd'];
      'padding-inline'?: UndCenterElement['paddingInline'];
      'padding-block'?: UndCenterElement['paddingBlock'];
      'padding-inline-start'?: UndCenterElement['paddingInlineStart'];
      'padding-inline-end'?: UndCenterElement['paddingInlineEnd'];
      'padding-block-start'?: UndCenterElement['paddingBlockStart'];
      'padding-block-end'?: UndCenterElement['paddingBlockEnd'];
    };
    'und-chat-composer': Omit<SvelteHTMLAttributes<UndChatComposerElement>, 'label' | 'placeholder' | 'name' | 'disabled' | 'loading' | 'generating' | 'sendKey' | 'send-key' | 'sendLabel' | 'send-label' | 'stopLabel' | 'stop-label' | 'maxLength' | 'maxlength' | 'elevation' | 'dictation' | 'listening' | 'dictationLabel' | 'dictation-label' | 'initialValue' | 'value' | 'status' | 'statusMessage' | 'status-message' | 'statusPosition' | 'status-position' | 'pasteAsToken' | 'paste-as-token' | 'strings'> & {
      /** Accessible name of the textarea (it has no visible label). */
      label?: UndChatComposerElement['label'];
      /** Placeholder hint. */
      placeholder?: UndChatComposerElement['placeholder'];
      /** Field name for form submission. */
      name?: UndChatComposerElement['name'];
      /** Disables the textarea and both buttons. */
      disabled?: UndChatComposerElement['disabled'];
      /** A send is in flight: the send button shows a spinner, reports `aria-busy` and ignores activation (it stays focusable). */
      loading?: UndChatComposerElement['loading'];
      /** A reply is being generated: the stop button replaces the send button and sending is blocked. */
      generating?: UndChatComposerElement['generating'];
      /** Which key sends the message. */
      sendKey?: UndChatComposerElement['sendKey'];
      /** Accessible name of the send button. */
      sendLabel?: UndChatComposerElement['sendLabel'];
      /** Accessible name of the stop button. */
      stopLabel?: UndChatComposerElement['stopLabel'];
      /** Maximum length of the message (UTF-16 code units, native). */
      maxLength?: UndChatComposerElement['maxLength'];
      /** `low` (default) floats the composer on a soft shadow; `none` flattens it and draws a text-field border. */
      elevation?: UndChatComposerElement['elevation'];
      /** Shows a microphone button that toggles dictation (`und-dictation`). */
      dictation?: UndChatComposerElement['dictation'];
      /** Dictation is on: the microphone button is pressed and pulses. */
      listening?: UndChatComposerElement['listening'];
      /** Accessible name of the dictation button. */
      dictationLabel?: UndChatComposerElement['dictationLabel'];
      /** Initial text of the message box (the `value` attribute). */
      initialValue?: UndChatComposerElement['initialValue'];
      /** Shows a status bar tucked behind the composer: `error` or `warning`. */
      status?: UndChatComposerElement['status'];
      /** Text of the status bar. */
      statusMessage?: UndChatComposerElement['statusMessage'];
      /** Where the status bar sits: `bottom` (default) or `top`. */
      statusPosition?: UndChatComposerElement['statusPosition'];
      /** Turns pastes longer than this many characters into a token chip (token editor). A bare attribute means 200. */
      pasteAsToken?: UndChatComposerElement['pasteAsToken'];
      /** Texts of the token editor (listbox name, empty and loading rows, announcements). */
      strings?: UndChatComposerElement['strings'];
      /** The current text; with the token editor, text plus each token's value. */
      value?: UndChatComposerElement['value'] | UndChatComposerElement['initialValue'];
      'send-key'?: UndChatComposerElement['sendKey'];
      'send-label'?: UndChatComposerElement['sendLabel'];
      'stop-label'?: UndChatComposerElement['stopLabel'];
      maxlength?: UndChatComposerElement['maxLength'];
      'dictation-label'?: UndChatComposerElement['dictationLabel'];
      'status-message'?: UndChatComposerElement['statusMessage'];
      'status-position'?: UndChatComposerElement['statusPosition'];
      'paste-as-token'?: UndChatComposerElement['pasteAsToken'];
      'onund-send'?: (event: CustomEvent<unknown>) => void;
      'onund-input'?: (event: CustomEvent<unknown>) => void;
      'onund-chat-trigger'?: (event: CustomEvent<unknown>) => void;
      'onund-chat-select'?: (event: CustomEvent<unknown>) => void;
      'onund-chat-paste'?: (event: CustomEvent<unknown>) => void;
      'onund-chat-files'?: (event: CustomEvent<unknown>) => void;
      'onund-stop'?: (event: CustomEvent<unknown>) => void;
      'onund-dictation'?: (event: CustomEvent<{ listening: boolean }>) => void;
    };
    'und-chat-composer-drawer': Omit<SvelteHTMLAttributes<UndChatComposerDrawerElement>, 'count' | 'label' | 'collapsed'> & {
      /** Number of items; makes the drawer collapsible and shows in the summary. */
      count?: UndChatComposerDrawerElement['count'];
      /** What the items are ("Attachments"), for the summary and the handle's name. */
      label?: UndChatComposerDrawerElement['label'];
      /** The drawer is collapsed to its summary. */
      collapsed?: UndChatComposerDrawerElement['collapsed'];
      'onund-toggle'?: (event: CustomEvent<{ collapsed: boolean }>) => void;
    };
    'und-chat-dictation-button': Omit<SvelteHTMLAttributes<UndChatDictationButtonElement>, 'size' | 'recognitionLang' | 'recognition-lang' | 'label' | 'startLabel' | 'start-label' | 'stopLabel' | 'stop-label' | 'showUnsupported' | 'show-unsupported' | 'listening'> & {
      /** `md` (default) or `sm`. */
      size?: UndChatDictationButtonElement['size'];
      /** Recognition language (BCP 47); defaults to the page language. */
      recognitionLang?: UndChatDictationButtonElement['recognitionLang'];
      /** Fixed accessible name (overrides the start and stop labels). */
      label?: UndChatDictationButtonElement['label'];
      startLabel?: UndChatDictationButtonElement['startLabel'];
      stopLabel?: UndChatDictationButtonElement['stopLabel'];
      /** Shows a disabled button where speech recognition is unsupported instead of hiding it. */
      showUnsupported?: UndChatDictationButtonElement['showUnsupported'];
      /** Listening now (read-only in practice; use `start()` and `stop()`). */
      listening?: UndChatDictationButtonElement['listening'];
      'recognition-lang'?: UndChatDictationButtonElement['recognitionLang'];
      'start-label'?: UndChatDictationButtonElement['startLabel'];
      'stop-label'?: UndChatDictationButtonElement['stopLabel'];
      'show-unsupported'?: boolean;
      'onund-dictation-result'?: (event: CustomEvent<{ text: string, final: boolean }>) => void;
      'onund-dictation'?: (event: CustomEvent<{ listening: boolean }>) => void;
    };
    'und-chat-layout': Omit<SvelteHTMLAttributes<UndChatLayoutElement>, 'label' | 'density' | 'jumpLabel' | 'jump-label' | 'newLabel' | 'new-label' | 'announceMaxLength' | 'announce-max-length' | 'noAnnounce' | 'no-announce'> & {
      /** Accessible name of the message log. */
      label?: UndChatLayoutElement['label'];
      /** Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`. */
      density?: UndChatLayoutElement['density'];
      /** Text of the jump button. */
      jumpLabel?: UndChatLayoutElement['jumpLabel'];
      /** Text the jump button widens to when new content arrives below the fold. */
      newLabel?: UndChatLayoutElement['newLabel'];
      /** Longest text announced when a streamed message completes (characters). */
      announceMaxLength?: UndChatLayoutElement['announceMaxLength'];
      /** Turns off the completion announcement (for apps that announce themselves). */
      noAnnounce?: UndChatLayoutElement['noAnnounce'];
      'jump-label'?: UndChatLayoutElement['jumpLabel'];
      'new-label'?: UndChatLayoutElement['newLabel'];
      'announce-max-length'?: UndChatLayoutElement['announceMaxLength'];
      'no-announce'?: boolean;
      'onund-scroll-state'?: (event: CustomEvent<{ pinned: boolean }>) => void;
    };
    'und-chat-layout-scroll-button': Omit<SvelteHTMLAttributes<UndChatLayoutScrollButtonElement>, 'visible' | 'label' | 'scrollLabel' | 'scroll-label'> & {
      /** Shows the button (the reader scrolled away from the latest message). */
      visible?: UndChatLayoutScrollButtonElement['visible'];
      /** Visible text; widens the button (for example "New messages"). */
      label?: UndChatLayoutScrollButtonElement['label'];
      /** Accessible name without a label. */
      scrollLabel?: UndChatLayoutScrollButtonElement['scrollLabel'];
      'scroll-label'?: UndChatLayoutScrollButtonElement['scrollLabel'];
      'onund-scroll-bottom'?: (event: CustomEvent<unknown>) => void;
    };
    'und-chat-message': Omit<SvelteHTMLAttributes<UndChatMessageElement>, 'variant' | 'sender' | 'name' | 'density' | 'author' | 'time' | 'status' | 'text' | 'format' | 'bubble' | 'group' | 'divider' | 'streaming' | 'citations' | 'toolCalls' | 'strings'> & {
      /** Who the message is from. System messages are centred and muted. */
      variant?: UndChatMessageElement['variant'];
      /** Alias of `variant`: who the message is from. */
      sender?: UndChatMessageElement['sender'];
      /** Name shown above a composed message. */
      name?: UndChatMessageElement['name'];
      /** Spacing preset; inherits the list's when unset. */
      density?: UndChatMessageElement['density'];
      /** Display name of the author, shown in the metadata row after the time. */
      author?: UndChatMessageElement['author'];
      /** When the message was sent: an ISO 8601 string or epoch milliseconds. Formatted with `Intl.DateTimeFormat` in the page language. */
      time?: UndChatMessageElement['time'];
      /** Delivery state, shown with an icon next to the time. */
      status?: UndChatMessageElement['status'];
      /** Message text. Use `appendText()` to add streamed chunks. */
      text?: UndChatMessageElement['text'];
      /** `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto` (default) is `plain` for user messages and `markdown` for the rest. */
      format?: UndChatMessageElement['format'];
      /** `filled` (default) draws the bubble; `ghost` keeps the padding without a background, for long answers that read better as page text. */
      bubble?: UndChatMessageElement['bubble'];
      /** Position in a run of consecutive messages from the same sender: tightens the sender-side corners so the bubbles read as one group. */
      group?: UndChatMessageElement['group'];
      /** System messages only: draws a rule on both sides (a date separator). */
      divider?: UndChatMessageElement['divider'];
      /** The message is still arriving: shows a typing indicator, then a cursor. */
      streaming?: UndChatMessageElement['streaming'];
      /** Sources listed under the message (links go through the URL allowlist). */
      citations?: UndChatMessageElement['citations'];
      /** Tool calls listed under the message; calls with input or output expand. */
      toolCalls?: UndChatMessageElement['toolCalls'];
      /** Overrides for the built-in English strings. */
      strings?: UndChatMessageElement['strings'];
      'onund-message-streaming'?: (event: CustomEvent<{ streaming: boolean }>) => void;
      'onund-message-complete'?: (event: CustomEvent<{ author: string, text: string }>) => void;
    };
    'und-chat-message-bubble': Omit<SvelteHTMLAttributes<UndChatMessageBubbleElement>, 'variant' | 'name' | 'group' | 'width' | 'sender' | 'data-sender'> & {
      /** `filled` (default) or `ghost` (no fill, same alignment padding). */
      variant?: UndChatMessageBubbleElement['variant'];
      /** Text of the name row above the bubble (use the `name` slot for rich content). */
      name?: UndChatMessageBubbleElement['name'];
      /** Position in a run of bubbles from one sender. */
      group?: UndChatMessageBubbleElement['group'];
      /** A fixed bubble width (any CSS length, for example `100%`); lifts the width cap. */
      width?: UndChatMessageBubbleElement['width'];
      /** The sender, read from the enclosing `und-chat-message`. */
      sender?: UndChatMessageBubbleElement['sender'];
      'data-sender'?: UndChatMessageBubbleElement['sender'];
    };
    'und-chat-message-list': Omit<SvelteHTMLAttributes<UndChatMessageListElement>, 'density' | 'gap' | 'align' | 'streaming' | 'label'> & {
      /** Spacing preset for the list and every message in it. */
      density?: UndChatMessageListElement['density'];
      /** Row gap override, a spacing step (`0`, `0.5`, `1` … `10`). */
      gap?: UndChatMessageListElement['gap'];
      /** `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top. */
      align?: UndChatMessageListElement['align'];
      /** A reply is streaming: the log reports `aria-busy`. */
      streaming?: UndChatMessageListElement['streaming'];
      /** Accessible name of the log. */
      label?: UndChatMessageListElement['label'];
    };
    'und-chat-message-metadata': Omit<SvelteHTMLAttributes<UndChatMessageMetadataElement>, 'timestamp' | 'status' | 'strings' | 'sender' | 'data-sender'> & {
      /** Plain-text time (use the `timestamp` slot for `und-timestamp`). */
      timestamp?: UndChatMessageMetadataElement['timestamp'];
      /** Delivery state, shown with an icon. */
      status?: UndChatMessageMetadataElement['status'];
      /** Overrides for the built-in English strings. */
      strings?: UndChatMessageMetadataElement['strings'];
      /** The sender, read from the enclosing `und-chat-message`. */
      sender?: UndChatMessageMetadataElement['sender'];
      'data-sender'?: UndChatMessageMetadataElement['sender'];
    };
    'und-chat-send-button': Omit<SvelteHTMLAttributes<UndChatSendButtonElement>, 'stop' | 'disabled' | 'size' | 'sendLabel' | 'send-label' | 'stopLabel' | 'stop-label'> & {
      /** Shows the stop-generating button instead of send. */
      stop?: UndChatSendButtonElement['stop'];
      /** Disables the send button (the stop button stays usable). */
      disabled?: UndChatSendButtonElement['disabled'];
      /** `md` (default, 32px) or `sm`. */
      size?: UndChatSendButtonElement['size'];
      /** Accessible name of the send button. */
      sendLabel?: UndChatSendButtonElement['sendLabel'];
      /** Accessible name of the stop button. */
      stopLabel?: UndChatSendButtonElement['stopLabel'];
      'send-label'?: UndChatSendButtonElement['sendLabel'];
      'stop-label'?: UndChatSendButtonElement['stopLabel'];
      'onund-send'?: (event: CustomEvent<unknown>) => void;
      'onund-stop'?: (event: CustomEvent<unknown>) => void;
    };
    'und-chat-suggestions': Omit<SvelteHTMLAttributes<UndChatSuggestionsElement>, 'trigger' | 'items' | 'color' | 'insert' | 'showTrigger' | 'show-trigger' | 'multiWord' | 'multi-word' | 'label' | 'emptyText' | 'empty-text' | 'loadingText' | 'loading-text' | 'debounce' | 'disabled' | 'source' | 'deserialize'> & {
      /** The character that opens the suggestions. */
      trigger?: UndChatSuggestionsElement['trigger'];
      /** Static suggestions (property, or JSON in the `items` attribute). */
      items?: UndChatSuggestionsElement['items'];
      /** Chip colour of the inserted tokens. */
      color?: UndChatSuggestionsElement['color'];
      /** `token` (default) inserts a chip; `text` inserts the value as plain text. */
      insert?: UndChatSuggestionsElement['insert'];
      /** Prefixes the chip label with the trigger (`/summarize`). */
      showTrigger?: UndChatSuggestionsElement['showTrigger'];
      /** The query continues past spaces (names with spaces). It ends at a line break or after 64 characters, and the listbox hides when nothing matches unless `empty-text` is set. */
      multiWord?: UndChatSuggestionsElement['multiWord'];
      /** Accessible name of the listbox (default "Suggestions"). */
      label?: UndChatSuggestionsElement['label'];
      /** Text shown when nothing matches (default "No results"; empty hides it). */
      emptyText?: UndChatSuggestionsElement['emptyText'];
      /** Text shown while an async search runs (default "Searching…"). */
      loadingText?: UndChatSuggestionsElement['loadingText'];
      /** Delay in ms before calling an async `source` (default 150). */
      debounce?: UndChatSuggestionsElement['debounce'];
      /** Turns this trigger off. */
      disabled?: UndChatSuggestionsElement['disabled'];
      /** Search function; takes precedence over `items`. */
      source?: UndChatSuggestionsElement['source'];
      /** Turns a serialised word back into a token when the composer `value` is set (editing a sent message). Default: matches trigger + item value. */
      deserialize?: UndChatSuggestionsElement['deserialize'];
      'show-trigger'?: boolean;
      'multi-word'?: boolean;
      'empty-text'?: UndChatSuggestionsElement['emptyText'];
      'loading-text'?: UndChatSuggestionsElement['loadingText'];
    };
    'und-chat-system-message': Omit<SvelteHTMLAttributes<UndChatSystemMessageElement>, 'variant'> & {
      /** `default` or `divider`. */
      variant?: UndChatSystemMessageElement['variant'];
    };
    'und-chat-tokenized-text': Omit<SvelteHTMLAttributes<UndChatTokenizedTextElement>, 'tokens'> & {
      /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
      tokens?: UndChatTokenizedTextElement['tokens'];
    };
    'und-chat-tool-calls': Omit<SvelteHTMLAttributes<UndChatToolCallsElement>, 'calls' | 'label' | 'expanded' | 'strings'> & {
      /** The calls, oldest first (property, or JSON in the `calls` attribute). */
      calls?: UndChatToolCallsElement['calls'];
      /** Group header text (default "{count} tool calls"). */
      label?: UndChatToolCallsElement['label'];
      /** The group starts (or is) expanded. */
      expanded?: UndChatToolCallsElement['expanded'];
      /** Overrides for the built-in English strings. */
      strings?: UndChatToolCallsElement['strings'];
      'onund-toggle'?: (event: CustomEvent<{ expanded: boolean }>) => void;
    };
    'und-checkbox': Omit<SvelteHTMLAttributes<UndCheckboxElement>, 'indeterminate' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
      indeterminate?: UndCheckboxElement['indeterminate'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndCheckboxElement['checked'];
      /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndCheckboxElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndCheckboxElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndCheckboxElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndCheckboxElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndCheckboxElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndCheckboxElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndCheckboxElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndCheckboxElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndCheckboxElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndCheckboxElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndCheckboxElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndCheckboxElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndCheckboxElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndCheckboxElement['labelTooltip'];
      'default-checked'?: UndCheckboxElement['defaultChecked'];
      'status-message'?: UndCheckboxElement['statusMessage'];
      'status-variant'?: UndCheckboxElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndCheckboxElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-checkbox-list': Omit<SvelteHTMLAttributes<UndCheckboxListElement>, 'dividers' | 'label' | 'description' | 'error' | 'name' | 'required' | 'disabled' | 'value'> & {
      /** Draws a hairline between rows. */
      dividers?: UndCheckboxListElement['dividers'];
      /** Visible group label (referenced by `aria-labelledby`). */
      label?: UndCheckboxListElement['label'];
      /** Help text for the group, referenced by `aria-describedby`. */
      description?: UndCheckboxListElement['description'];
      /** Error message for the group. Setting it marks the options invalid. */
      error?: UndCheckboxListElement['error'];
      /** Name shared by the options and submitted with the form data (one entry per checked option). */
      name?: UndCheckboxListElement['name'];
      /** Requires at least one checked option before the form submits. */
      required?: UndCheckboxListElement['required'];
      /** Disables every option. */
      disabled?: UndCheckboxListElement['disabled'];
      /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
      value?: UndCheckboxListElement['value'];
      'onchange'?: (event: Event) => void;
    };
    'und-citation': Omit<SvelteHTMLAttributes<UndCitationElement>, 'index' | 'href' | 'target' | 'label' | 'sourceTitle' | 'source-title' | 'variant' | 'src'> & {
      /** The citation number (1-based). */
      index?: UndCitationElement['index'];
      /** Link to the source. Only http, https, mailto, tel and relative URLs render as a link. */
      href?: UndCitationElement['href'];
      /** Link target (default `_blank`). */
      target?: UndCitationElement['target'];
      /** Accessible name of the link, with `{n}` for the number (default `Source {n}`). The source title is appended when set. */
      label?: UndCitationElement['label'];
      /** Title of the source, used in the accessible name. */
      sourceTitle?: UndCitationElement['sourceTitle'];
      /** `number` (default) shows a small numbered badge; `label` shows a pill with the source title (or the number) and an optional `src` icon. */
      variant?: UndCitationElement['variant'];
      /** Image URL of a favicon or logo for the `label` variant. Only safe image URLs are used. */
      src?: UndCitationElement['src'];
      'source-title'?: UndCitationElement['sourceTitle'];
    };
    'und-clickable-card': Omit<SvelteHTMLAttributes<UndClickableCardElement>, 'disabled' | 'variant' | 'padding' | 'elevation' | 'headingLevel' | 'heading-level' | 'href' | 'target' | 'rel'> & {
      /** Disables the card. A button is disabled natively; a link is not rendered. */
      disabled?: UndClickableCardElement['disabled'];
      /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
      variant?: UndClickableCardElement['variant'];
      /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
      padding?: UndClickableCardElement['padding'];
      /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
      elevation?: UndClickableCardElement['elevation'];
      /** Level of the heading (1 to 6), so the card fits the page outline. */
      headingLevel?: UndClickableCardElement['headingLevel'];
      /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndClickableCardElement['href'];
      /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndClickableCardElement['target'];
      /** Link relationship (with `href`). */
      rel?: UndClickableCardElement['rel'];
      'heading-level'?: UndClickableCardElement['headingLevel'];
    };
    'und-code': Omit<SvelteHTMLAttributes<UndCodeElement>, 'tone' | 'size'> & {
      /** Text color: `default`, `muted` or `inherit` (the surrounding color). */
      tone?: UndCodeElement['tone'];
      /** `inherit` adopts the surrounding font size instead of the code size. */
      size?: UndCodeElement['size'];
    };
    'und-code-block': Omit<SvelteHTMLAttributes<UndCodeBlockElement>, 'code' | 'language' | 'hideLanguage' | 'hide-language' | 'heading' | 'size' | 'container' | 'highlightLines' | 'highlight-lines' | 'diff' | 'lineNumbers' | 'line-numbers' | 'startLine' | 'start-line' | 'wrap' | 'wrapToggle' | 'wrap-toggle' | 'copyable' | 'label' | 'copyLabel' | 'copy-label' | 'copiedLabel' | 'copied-label' | 'copyFailedLabel' | 'copy-failed-label' | 'wrapLabel' | 'wrap-label'> & {
      /** The code as a string. Wins over the element's text. */
      code?: UndCodeBlockElement['code'];
      /** Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar and used by the built-in highlighter (unknown languages stay plain text). */
      language?: UndCodeBlockElement['language'];
      /** Hides the language name in the header (the code is still highlighted). */
      hideLanguage?: UndCodeBlockElement['hideLanguage'];
      /** Title shown in the header (a file name, "Example"), before the language (which is not added again when the title already ends with it). */
      heading?: UndCodeBlockElement['heading'];
      /** Code size: `md` (default, 14 px) or `sm` (12 px). */
      size?: UndCodeBlockElement['size'];
      /** `card` (default) draws a border and a muted background; `section` blends into the surface around it. */
      container?: UndCodeBlockElement['container'];
      /** Lines to highlight, by number as shown: "3", "2, 4-6". */
      highlightLines?: UndCodeBlockElement['highlightLines'];
      /** Treats the code as a unified diff: lines starting with `+` and `-` are tinted, hunk headers are muted. The text is unchanged. */
      diff?: UndCodeBlockElement['diff'];
      /** Shows line numbers (not part of the copied text). */
      lineNumbers?: UndCodeBlockElement['lineNumbers'];
      /** Number of the first line with `line-numbers`. */
      startLine?: UndCodeBlockElement['startLine'];
      /** Wraps long lines instead of scrolling sideways. */
      wrap?: UndCodeBlockElement['wrap'];
      /** Shows a button that toggles `wrap`. */
      wrapToggle?: UndCodeBlockElement['wrapToggle'];
      /** Shows a copy button. */
      copyable?: UndCodeBlockElement['copyable'];
      /** Accessible name of the scrolling code area (localise it). */
      label?: UndCodeBlockElement['label'];
      /** Text of the copy button (localise it). */
      copyLabel?: UndCodeBlockElement['copyLabel'];
      /** Text shown and announced after a successful copy (localise it). */
      copiedLabel?: UndCodeBlockElement['copiedLabel'];
      /** Message announced when the clipboard refuses the text (localise it). */
      copyFailedLabel?: UndCodeBlockElement['copyFailedLabel'];
      /** Text of the wrap toggle (localise it). */
      wrapLabel?: UndCodeBlockElement['wrapLabel'];
      'hide-language'?: boolean;
      'highlight-lines'?: UndCodeBlockElement['highlightLines'];
      'line-numbers'?: boolean;
      'start-line'?: UndCodeBlockElement['startLine'];
      'wrap-toggle'?: boolean;
      'copy-label'?: UndCodeBlockElement['copyLabel'];
      'copied-label'?: UndCodeBlockElement['copiedLabel'];
      'copy-failed-label'?: UndCodeBlockElement['copyFailedLabel'];
      'wrap-label'?: UndCodeBlockElement['wrapLabel'];
      'onund-copy'?: (event: CustomEvent<unknown>) => void;
      'onund-wrap-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-code-diff': Omit<SvelteHTMLAttributes<UndCodeDiffElement>, 'original' | 'modified' | 'path' | 'oldPath' | 'old-path' | 'language' | 'viewMode' | 'view-mode' | 'contextLines' | 'context-lines' | 'collapsed' | 'lineActions' | 'line-actions' | 'wrap' | 'toggleLabel' | 'toggle-label' | 'strings'> & {
      /** The original text. Leave it out (`null`) for an added file. */
      original?: UndCodeDiffElement['original'];
      /** The changed text. Leave it out (`null`) for a deleted file. */
      modified?: UndCodeDiffElement['modified'];
      /** File path shown in the header; its extension picks the highlighter. */
      path?: UndCodeDiffElement['path'];
      /** Path before a rename (shown as `old → new`). */
      oldPath?: UndCodeDiffElement['oldPath'];
      /** Highlighter language, when the path does not tell (`ts`, `json`, `bash`...). */
      language?: UndCodeDiffElement['language'];
      /** `unified` (default) or `split` (old and new side by side). */
      viewMode?: UndCodeDiffElement['viewMode'];
      /** Unchanged lines shown around each change (default 3). */
      contextLines?: UndCodeDiffElement['contextLines'];
      /** Folds the file to its header. */
      collapsed?: UndCodeDiffElement['collapsed'];
      /** Makes line numbers buttons that fire `und-line-click`. */
      lineActions?: UndCodeDiffElement['lineActions'];
      /** Wraps long lines instead of scrolling sideways. */
      wrap?: UndCodeDiffElement['wrap'];
      /** Accessible name of the fold button when there is no path (localize it). */
      toggleLabel?: UndCodeDiffElement['toggleLabel'];
      /** Built-in labels; set any of them to localize. */
      strings?: UndCodeDiffElement['strings'];
      'old-path'?: UndCodeDiffElement['oldPath'];
      'view-mode'?: UndCodeDiffElement['viewMode'];
      'context-lines'?: UndCodeDiffElement['contextLines'];
      'line-actions'?: boolean;
      'toggle-label'?: UndCodeDiffElement['toggleLabel'];
      'onund-toggle'?: (event: CustomEvent<{ collapsed: boolean }>) => void;
      'onund-line-click'?: (event: CustomEvent<unknown>) => void;
    };
    'und-collapsible': Omit<SvelteHTMLAttributes<UndCollapsibleElement>, 'open'> & {
      /** Whether the content is shown. */
      open?: UndCollapsibleElement['open'];
      'onund-toggle'?: (event: CustomEvent<{ open: boolean }>) => void;
    };
    'und-combobox': Omit<SvelteHTMLAttributes<UndComboboxElement>, 'openOnFocus' | 'open-on-focus' | 'maxResults' | 'max-results' | 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'filter' | 'allowCustomValue' | 'allow-custom-value' | 'loading' | 'debounce' | 'noResultsText' | 'no-results-text' | 'loadingText' | 'loading-text' | 'options' | 'inputValue' | 'resultsMessage'> & {
      /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
      openOnFocus?: UndComboboxElement['openOnFocus'];
      /** Most options shown at once (0: no limit). */
      maxResults?: UndComboboxElement['maxResults'];
      /** Hides the label (and description) visually; the label stays the accessible name. */
      labelHidden?: UndComboboxElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndComboboxElement['optional'];
      /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
      status?: UndComboboxElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndComboboxElement['statusMessage'];
      /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
      statusVariant?: UndComboboxElement['statusVariant'];
      /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
      value?: UndComboboxElement['value'];
      /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
      label?: UndComboboxElement['label'];
      /** Help text under the label, announced as the input's description. */
      description?: UndComboboxElement['description'];
      /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
      error?: UndComboboxElement['error'];
      /** Placeholder text of the input. */
      placeholder?: UndComboboxElement['placeholder'];
      /** Form field name. */
      name?: UndComboboxElement['name'];
      /** Size of the control. */
      size?: UndComboboxElement['size'];
      /** Disables the control. */
      disabled?: UndComboboxElement['disabled'];
      /** Requires a non-empty value. */
      required?: UndComboboxElement['required'];
      /** Whether the listbox is open. */
      open?: UndComboboxElement['open'];
      /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
      filter?: UndComboboxElement['filter'];
      /** Accept free text as the value instead of only listed options. */
      allowCustomValue?: UndComboboxElement['allowCustomValue'];
      /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
      loading?: UndComboboxElement['loading'];
      /** Delay in ms before `und-search` fires after typing (0 fires at once). */
      debounce?: UndComboboxElement['debounce'];
      /** Text shown (and announced) when no option matches. */
      noResultsText?: UndComboboxElement['noResultsText'];
      /** Text shown while `loading`. */
      loadingText?: UndComboboxElement['loadingText'];
      /** Options as data. When set, light-DOM options are ignored. */
      options?: UndComboboxElement['options'];
      /** The text currently in the input. */
      inputValue?: UndComboboxElement['inputValue'];
      /** Builds the polite announcement for the number of visible options. Override it to localise. */
      resultsMessage?: UndComboboxElement['resultsMessage'];
      'open-on-focus'?: boolean;
      'max-results'?: UndComboboxElement['maxResults'];
      'label-hidden'?: boolean;
      'status-message'?: UndComboboxElement['statusMessage'];
      'status-variant'?: UndComboboxElement['statusVariant'];
      'allow-custom-value'?: boolean;
      'no-results-text'?: UndComboboxElement['noResultsText'];
      'loading-text'?: UndComboboxElement['loadingText'];
      'onchange'?: (event: Event) => void;
      'oninput'?: (event: Event) => void;
      'onund-search'?: (event: CustomEvent<unknown>) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-command-palette': Omit<SvelteHTMLAttributes<UndCommandPaletteElement>, 'highlightFirst' | 'highlight-first' | 'inline' | 'value' | 'commands' | 'filter' | 'hints' | 'hintItems' | 'resultCountLabel' | 'placeholder' | 'searchLabel' | 'search-label' | 'emptyLabel' | 'empty-label' | 'hotkey' | 'hotkeyCombo' | 'hotkey-combo' | 'label' | 'open' | 'modal' | 'variant' | 'purpose' | 'headerDivider' | 'header-divider' | 'presentation' | 'width' | 'maxHeight' | 'max-height' | 'size' | 'closedBy' | 'closedby' | 'description' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'labelHidden' | 'label-hidden' | 'returnValue'> & {
      /** Inline: starts with the first command active, so Enter runs it straight away (a modal palette always does). */
      highlightFirst?: UndCommandPaletteElement['highlightFirst'];
      /** Renders the palette in the page flow, always open, instead of as a modal dialog. Choosing a command fires `und-select` and keeps it open. */
      inline?: UndCommandPaletteElement['inline'];
      /** The current choice in picker mode: the command with this value shows a check mark and is active when the palette opens. */
      value?: UndCommandPaletteElement['value'];
      /** The commands, instead of `<option>` children. */
      commands?: UndCommandPaletteElement['commands'];
      /** Decides which commands match the typed text. Defaults to defaultPaletteFilter. */
      filter?: UndCommandPaletteElement['filter'];
      /** Texts of the footer hints. */
      hints?: UndCommandPaletteElement['hints'];
      /** Replaces the footer hints with your own key caps and labels, such as `[{ keys: ['↵'], label: 'Ask' }]`. */
      hintItems?: UndCommandPaletteElement['hintItems'];
      /** Builds the spoken result count ("3 results"), announced as the search text changes. */
      resultCountLabel?: UndCommandPaletteElement['resultCountLabel'];
      /** Placeholder of the search field. */
      placeholder?: UndCommandPaletteElement['placeholder'];
      /** Accessible name of the search field. */
      searchLabel?: UndCommandPaletteElement['searchLabel'];
      /** Text shown (and announced) when nothing matches. */
      emptyLabel?: UndCommandPaletteElement['emptyLabel'];
      /** Opens and closes the palette with a keyboard shortcut anywhere on the page. Off unless set. */
      hotkey?: UndCommandPaletteElement['hotkey'];
      /** The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd. */
      hotkeyCombo?: UndCommandPaletteElement['hotkeyCombo'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndCommandPaletteElement['label'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndCommandPaletteElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndCommandPaletteElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
      variant?: UndCommandPaletteElement['variant'];
      /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
      purpose?: UndCommandPaletteElement['purpose'];
      /** Draws a hairline between the header (title and description) and the body. */
      headerDivider?: UndCommandPaletteElement['headerDivider'];
      /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
      presentation?: UndCommandPaletteElement['presentation'];
      /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
      width?: UndCommandPaletteElement['width'];
      /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
      maxHeight?: UndCommandPaletteElement['maxHeight'];
      /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
      size?: UndCommandPaletteElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndCommandPaletteElement['closedBy'];
      /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
      description?: UndCommandPaletteElement['description'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
      initialFocus?: UndCommandPaletteElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndCommandPaletteElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndCommandPaletteElement['noCloseButton'];
      /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
      labelHidden?: UndCommandPaletteElement['labelHidden'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndCommandPaletteElement['returnValue'];
      'highlight-first'?: boolean;
      'search-label'?: UndCommandPaletteElement['searchLabel'];
      'empty-label'?: UndCommandPaletteElement['emptyLabel'];
      'hotkey-combo'?: UndCommandPaletteElement['hotkeyCombo'];
      'header-divider'?: boolean;
      'max-height'?: UndCommandPaletteElement['maxHeight'];
      closedby?: UndCommandPaletteElement['closedBy'];
      'initial-focus'?: UndCommandPaletteElement['initialFocus'];
      'close-label'?: UndCommandPaletteElement['closeLabel'];
      'no-close-button'?: boolean;
      'label-hidden'?: boolean;
      'onund-select'?: (event: CustomEvent<{ value: string; label: string }>) => void;
      'onund-query-change'?: (event: CustomEvent<{ query: string }>) => void;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-comment-pin': Omit<SvelteHTMLAttributes<UndCommentPinElement>, 'label' | 'size' | 'threadCount' | 'thread-count' | 'unreadCount' | 'unread-count' | 'highlighted' | 'disabled' | 'participants'> & {
      /** Accessible name of the button and its tooltip ("Open comment from Maya Chen"). */
      label?: UndCommentPinElement['label'];
      /** Pin height: `sm` 28px (default), `md` 32px, `lg` 36px. */
      size?: UndCommentPinElement['size'];
      /** Threads this pin stands for; above one, the grouped look with the total. */
      threadCount?: UndCommentPinElement['threadCount'];
      /** Threads with unread activity; above zero, an accent dot (capped at `thread-count`). */
      unreadCount?: UndCommentPinElement['unreadCount'];
      /** Draws the pin as the current target (a 2px accent ring). Visual only. */
      highlighted?: UndCommentPinElement['highlighted'];
      /** Makes the pin unavailable (it stays focusable and is announced as disabled). */
      disabled?: UndCommentPinElement['disabled'];
      /** Participants, lead first; when unset, the `und-avatar` children are read. */
      participants?: UndCommentPinElement['participants'];
      'thread-count'?: UndCommentPinElement['threadCount'];
      'unread-count'?: UndCommentPinElement['unreadCount'];
    };
    'und-complex-select': Omit<SvelteHTMLAttributes<UndComplexSelectElement>, 'presentation' | 'label' | 'description' | 'error' | 'placeholder' | 'triggerLabel' | 'trigger-label' | 'size' | 'disabled' | 'required' | 'open' | 'placement' | 'variant' | 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant'> & {
      /** Where the content opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
      presentation?: UndComplexSelectElement['presentation'];
      /** Visible label text; also names the trigger and the popup. */
      label?: UndComplexSelectElement['label'];
      /** Help text under the label. */
      description?: UndComplexSelectElement['description'];
      /** Error message shown under the trigger. */
      error?: UndComplexSelectElement['error'];
      /** Trigger text while `trigger-label` is empty. */
      placeholder?: UndComplexSelectElement['placeholder'];
      /** What the trigger shows: the current value in words. */
      triggerLabel?: UndComplexSelectElement['triggerLabel'];
      /** Size of the trigger. */
      size?: UndComplexSelectElement['size'];
      /** Disables the trigger. */
      disabled?: UndComplexSelectElement['disabled'];
      /** Shows the "required" marker after the label. */
      required?: UndComplexSelectElement['required'];
      /** Whether the popup is open. */
      open?: UndComplexSelectElement['open'];
      /** Where the popup opens relative to the trigger. */
      placement?: UndComplexSelectElement['placement'];
      /** Look of the trigger: `default` or `ghost`. */
      variant?: UndComplexSelectElement['variant'];
      /** Hides the label visually; it stays the accessible name. */
      labelHidden?: UndComplexSelectElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndComplexSelectElement['optional'];
      /** Non-blocking status: `warning` or `success`. */
      status?: UndComplexSelectElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndComplexSelectElement['statusMessage'];
      /** Where the status or error message sits: `attached`, `detached` or `tooltip`. */
      statusVariant?: UndComplexSelectElement['statusVariant'];
      'trigger-label'?: UndComplexSelectElement['triggerLabel'];
      'label-hidden'?: boolean;
      'status-message'?: UndComplexSelectElement['statusMessage'];
      'status-variant'?: UndComplexSelectElement['statusVariant'];
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-context-menu': Omit<SvelteHTMLAttributes<UndContextMenuElement>, 'htmlFor' | 'for' | 'disabled' | 'label' | 'open' | 'placement' | 'presentation'> & {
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
      for?: UndContextMenuElement['htmlFor'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
    };
    'und-date-input': Omit<SvelteHTMLAttributes<UndDateInputElement>, 'value' | 'defaultValue' | 'default-value' | 'min' | 'max' | 'locale' | 'clearable' | 'formatDate' | 'format' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'weekStart' | 'week-start' | 'months' | 'isDateDisabled' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** The date, `YYYY-MM-DD`, or empty. */
      value?: UndDateInputElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndDateInputElement['defaultValue'];
      /** Earliest allowed date, `YYYY-MM-DD`. */
      min?: UndDateInputElement['min'];
      /** Latest allowed date, `YYYY-MM-DD`. */
      max?: UndDateInputElement['max'];
      /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
      locale?: UndDateInputElement['locale'];
      /** Shows a clear button while the field has a value. */
      clearable?: UndDateInputElement['clearable'];
      /** Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`. Typing still uses the locale text. */
      formatDate?: UndDateInputElement['formatDate'];
      /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`) and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not focused and switches to the editable locale text on focus. */
      format?: UndDateInputElement['format'];
      /** Size of the field. */
      size?: UndDateInputElement['size'];
      /** Makes the value read-only (the calendar button is disabled). */
      readOnly?: UndDateInputElement['readOnly'];
      /** Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`. */
      placeholder?: UndDateInputElement['placeholder'];
      /** Autofill hint, for example `bday`. Off by default. */
      autocomplete?: UndDateInputElement['autocomplete'];
      /** First day of the week in the calendar, 0 (Sunday) to 6. */
      weekStart?: UndDateInputElement['weekStart'];
      /** Months shown side by side in the calendar (1 to 3). */
      months?: UndDateInputElement['months'];
      /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
      isDateDisabled?: UndDateInputElement['isDateDisabled'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndDateInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndDateInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndDateInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndDateInputElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndDateInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndDateInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndDateInputElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndDateInputElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndDateInputElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndDateInputElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndDateInputElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndDateInputElement['labelTooltip'];
      'default-value'?: UndDateInputElement['defaultValue'];
      readonly?: boolean;
      'week-start'?: UndDateInputElement['weekStart'];
      'status-message'?: UndDateInputElement['statusMessage'];
      'status-variant'?: UndDateInputElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndDateInputElement['labelTooltip'];
      'onund-change'?: (event: CustomEvent<{ value: string }>) => void;
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-date-range-input': Omit<SvelteHTMLAttributes<UndDateRangeInputElement>, 'clearable' | 'start' | 'end' | 'defaultStart' | 'default-start' | 'defaultEnd' | 'default-end' | 'min' | 'max' | 'locale' | 'format' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'weekStart' | 'week-start' | 'months' | 'isDateDisabled' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Shows a clear button while the range is set. */
      clearable?: UndDateRangeInputElement['clearable'];
      /** Range start, `YYYY-MM-DD`, or empty. */
      start?: UndDateRangeInputElement['start'];
      /** Range end, `YYYY-MM-DD`, or empty. */
      end?: UndDateRangeInputElement['end'];
      /** Start restored on form reset (defaults to the initial `start`). */
      defaultStart?: UndDateRangeInputElement['defaultStart'];
      /** End restored on form reset (defaults to the initial `end`). */
      defaultEnd?: UndDateRangeInputElement['defaultEnd'];
      /** Earliest allowed date, `YYYY-MM-DD`. */
      min?: UndDateRangeInputElement['min'];
      /** Latest allowed date, `YYYY-MM-DD`. */
      max?: UndDateRangeInputElement['max'];
      /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
      locale?: UndDateRangeInputElement['locale'];
      /** `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`. */
      format?: UndDateRangeInputElement['format'];
      /** Size of the field. */
      size?: UndDateRangeInputElement['size'];
      /** Makes the values read-only. */
      readOnly?: UndDateRangeInputElement['readOnly'];
      /** Prompt shown while the range is empty and the field is not being edited. Defaults to "Select date range". */
      placeholder?: UndDateRangeInputElement['placeholder'];
      /** First day of the week in the calendar, 0 (Sunday) to 6. */
      weekStart?: UndDateRangeInputElement['weekStart'];
      /** Months shown side by side in the calendar (1 to 3). Two is the default. */
      months?: UndDateRangeInputElement['months'];
      /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
      isDateDisabled?: UndDateRangeInputElement['isDateDisabled'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndDateRangeInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndDateRangeInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndDateRangeInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndDateRangeInputElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndDateRangeInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndDateRangeInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndDateRangeInputElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndDateRangeInputElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndDateRangeInputElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndDateRangeInputElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndDateRangeInputElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndDateRangeInputElement['labelTooltip'];
      'default-start'?: UndDateRangeInputElement['defaultStart'];
      'default-end'?: UndDateRangeInputElement['defaultEnd'];
      readonly?: boolean;
      'week-start'?: UndDateRangeInputElement['weekStart'];
      'status-message'?: UndDateRangeInputElement['statusMessage'];
      'status-variant'?: UndDateRangeInputElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndDateRangeInputElement['labelTooltip'];
      'onund-change'?: (event: CustomEvent<{ start: string; end: string }>) => void;
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-date-time-input': Omit<SvelteHTMLAttributes<UndDateTimeInputElement>, 'value' | 'defaultValue' | 'default-value' | 'status' | 'statusMessage' | 'status-message' | 'clearable' | 'format' | 'label' | 'description' | 'error' | 'required' | 'disabled' | 'readOnly' | 'readonly' | 'name' | 'min' | 'max' | 'locale' | 'hourCycle' | 'hour-cycle' | 'size' | 'weekStart' | 'week-start' | 'isDateDisabled'> & {
      /** The local date and time, `YYYY-MM-DDTHH:MM`, or empty. */
      value?: UndDateTimeInputElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndDateTimeInputElement['defaultValue'];
      /** Validation status that does not block submission: `error`, `warning` or `success`. Both parts take the status colour and the message shows in a box under the row. */
      status?: UndDateTimeInputElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndDateTimeInputElement['statusMessage'];
      /** Shows a clear button in the date part while there is a value; it clears both parts. */
      clearable?: UndDateTimeInputElement['clearable'];
      /** Display format of the date part (`locale`, `iso`, `date`, `date_long`, `date_weekday`, `system_date`). */
      format?: UndDateTimeInputElement['format'];
      /** Visible label of the group. */
      label?: UndDateTimeInputElement['label'];
      /** Help text, referenced by `aria-describedby`. */
      description?: UndDateTimeInputElement['description'];
      /** Error message shown under the group, after a visually hidden "Error:". */
      error?: UndDateTimeInputElement['error'];
      /** Requires both parts. */
      required?: UndDateTimeInputElement['required'];
      /** Disables both parts. */
      disabled?: UndDateTimeInputElement['disabled'];
      /** Makes both parts read-only. */
      readOnly?: UndDateTimeInputElement['readOnly'];
      /** Name submitted with the form data (`YYYY-MM-DDTHH:MM`). */
      name?: UndDateTimeInputElement['name'];
      /** Earliest allowed date-time, `YYYY-MM-DDTHH:MM`. */
      min?: UndDateTimeInputElement['min'];
      /** Latest allowed date-time, `YYYY-MM-DDTHH:MM`. */
      max?: UndDateTimeInputElement['max'];
      /** BCP 47 tag for both parts. Defaults to the page language. */
      locale?: UndDateTimeInputElement['locale'];
      /** `auto`, `12` or `24` for the time part. */
      hourCycle?: UndDateTimeInputElement['hourCycle'];
      /** Size of both parts. */
      size?: UndDateTimeInputElement['size'];
      /** First day of the week in the calendar. */
      weekStart?: UndDateTimeInputElement['weekStart'];
      /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
      isDateDisabled?: UndDateTimeInputElement['isDateDisabled'];
      'default-value'?: UndDateTimeInputElement['defaultValue'];
      'status-message'?: UndDateTimeInputElement['statusMessage'];
      readonly?: boolean;
      'hour-cycle'?: UndDateTimeInputElement['hourCycle'];
      'week-start'?: UndDateTimeInputElement['weekStart'];
      'onund-change'?: (event: CustomEvent<{ value: string }>) => void;
    };
    'und-dialog': Omit<SvelteHTMLAttributes<UndDialogElement>, 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'header-divider' | 'presentation' | 'width' | 'maxHeight' | 'max-height' | 'size' | 'closedBy' | 'closedby' | 'label' | 'description' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'labelHidden' | 'label-hidden' | 'returnValue'> & {
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDialogElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDialogElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
      variant?: UndDialogElement['variant'];
      /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
      purpose?: UndDialogElement['purpose'];
      /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
      inline?: UndDialogElement['inline'];
      /** Draws a hairline between the header (title and description) and the body. */
      headerDivider?: UndDialogElement['headerDivider'];
      /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
      presentation?: UndDialogElement['presentation'];
      /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
      width?: UndDialogElement['width'];
      /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
      maxHeight?: UndDialogElement['maxHeight'];
      /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
      size?: UndDialogElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDialogElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDialogElement['label'];
      /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
      description?: UndDialogElement['description'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
      initialFocus?: UndDialogElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDialogElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDialogElement['noCloseButton'];
      /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
      labelHidden?: UndDialogElement['labelHidden'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDialogElement['returnValue'];
      'header-divider'?: boolean;
      'max-height'?: UndDialogElement['maxHeight'];
      closedby?: UndDialogElement['closedBy'];
      'initial-focus'?: UndDialogElement['initialFocus'];
      'close-label'?: UndDialogElement['closeLabel'];
      'no-close-button'?: boolean;
      'label-hidden'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-divider': Omit<SvelteHTMLAttributes<UndDividerElement>, 'orientation' | 'variant' | 'fullBleed' | 'full-bleed' | 'decorative'> & {
      /** Direction of the line. */
      orientation?: UndDividerElement['orientation'];
      /** Weight of the line: `subtle` (default) or `strong`. */
      variant?: UndDividerElement['variant'];
      /** Reaches past the container padding to its edges (`--und-divider-bleed`). */
      fullBleed?: UndDividerElement['fullBleed'];
      /** Purely visual: hides the divider from assistive technology. */
      decorative?: UndDividerElement['decorative'];
      'full-bleed'?: boolean;
    };
    'und-drawer': Omit<SvelteHTMLAttributes<UndDrawerElement>, 'placement' | 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'header-divider' | 'presentation' | 'width' | 'maxHeight' | 'max-height' | 'size' | 'closedBy' | 'closedby' | 'label' | 'description' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'labelHidden' | 'label-hidden' | 'returnValue'> & {
      /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
      placement?: UndDrawerElement['placement'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDrawerElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDrawerElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
      variant?: UndDrawerElement['variant'];
      /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
      purpose?: UndDrawerElement['purpose'];
      /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
      inline?: UndDrawerElement['inline'];
      /** Draws a hairline between the header (title and description) and the body. */
      headerDivider?: UndDrawerElement['headerDivider'];
      /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
      presentation?: UndDrawerElement['presentation'];
      /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
      width?: UndDrawerElement['width'];
      /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
      maxHeight?: UndDrawerElement['maxHeight'];
      /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
      size?: UndDrawerElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDrawerElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDrawerElement['label'];
      /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
      description?: UndDrawerElement['description'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
      initialFocus?: UndDrawerElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDrawerElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDrawerElement['noCloseButton'];
      /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
      labelHidden?: UndDrawerElement['labelHidden'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDrawerElement['returnValue'];
      'header-divider'?: boolean;
      'max-height'?: UndDrawerElement['maxHeight'];
      closedby?: UndDrawerElement['closedBy'];
      'initial-focus'?: UndDrawerElement['initialFocus'];
      'close-label'?: UndDrawerElement['closeLabel'];
      'no-close-button'?: boolean;
      'label-hidden'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-empty-state': Omit<SvelteHTMLAttributes<UndEmptyStateElement>, 'heading' | 'headingLevel' | 'heading-level' | 'compact'> & {
      /** Heading text (use the `heading` slot for rich content). */
      heading?: UndEmptyStateElement['heading'];
      /** Outline level of the heading, 1 to 6. */
      headingLevel?: UndEmptyStateElement['headingLevel'];
      /** Tighter spacing and smaller text for a panel, a table cell or a popover; the actions stack. */
      compact?: UndEmptyStateElement['compact'];
      'heading-level'?: UndEmptyStateElement['headingLevel'];
    };
    'und-file-input': Omit<SvelteHTMLAttributes<UndFileInputElement>, 'accept' | 'multiple' | 'maxSize' | 'max-size' | 'maxFiles' | 'max-files' | 'placeholder' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
      accept?: UndFileInputElement['accept'];
      /** Allows choosing and dropping several files. */
      multiple?: UndFileInputElement['multiple'];
      /** Largest accepted size of one file, in bytes. */
      maxSize?: UndFileInputElement['maxSize'];
      /** Largest number of files (with `multiple`). */
      maxFiles?: UndFileInputElement['maxFiles'];
      /** Prompt text in the drop zone, replacing the built-in "Drag a file here or click to browse". */
      placeholder?: UndFileInputElement['placeholder'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndFileInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFileInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndFileInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndFileInputElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndFileInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndFileInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndFileInputElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndFileInputElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndFileInputElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndFileInputElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndFileInputElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndFileInputElement['labelTooltip'];
      'max-size'?: UndFileInputElement['maxSize'];
      'max-files'?: UndFileInputElement['maxFiles'];
      'status-message'?: UndFileInputElement['statusMessage'];
      'status-variant'?: UndFileInputElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndFileInputElement['labelTooltip'];
      'onchange'?: (event: Event) => void;
      'onund-reject'?: (event: CustomEvent<unknown>) => void;
    };
    'und-form-field': Omit<SvelteHTMLAttributes<UndFormFieldElement>, 'label' | 'description' | 'error' | 'required' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip' | 'disabled'> & {
      /** Visible label text. */
      label?: UndFormFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFormFieldElement['description'];
      /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
      error?: UndFormFieldElement['error'];
      /** Marks the control required (also sets `required` on a native control). */
      required?: UndFormFieldElement['required'];
      /** Shows an "Optional" marker after the label. */
      optional?: UndFormFieldElement['optional'];
      /** Non-blocking status: `warning` or `success` (or `error`, which marks the control invalid without a custom validity message). A non-empty `error` always wins. */
      status?: UndFormFieldElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndFormFieldElement['statusMessage'];
      /** `detached` (default: its own box with an icon) or `attached` (tucked under a bordered control such as a native input styled as a text field). */
      statusVariant?: UndFormFieldElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree. */
      labelHidden?: UndFormFieldElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader). */
      labelTooltip?: UndFormFieldElement['labelTooltip'];
      /** Shows the label as disabled (and disables a native control inside). */
      disabled?: UndFormFieldElement['disabled'];
      'status-message'?: UndFormFieldElement['statusMessage'];
      'status-variant'?: UndFormFieldElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndFormFieldElement['labelTooltip'];
    };
    'und-form-layout': Omit<SvelteHTMLAttributes<UndFormLayoutElement>, 'direction' | 'labels'> & {
      /** Field arrangement: `vertical` (stacked, labels on top), `horizontal` (one equal column per field) or `horizontal-labels` (a label column, stacking when narrow; same as the default). Overrides `labels`. */
      direction?: UndFormLayoutElement['direction'];
      /** Label position: `side` (default, a label column) or `top` (always stacked). */
      labels?: UndFormLayoutElement['labels'];
    };
    'und-grid': Omit<SvelteHTMLAttributes<UndGridElement>, 'columns' | 'min' | 'gap' | 'rowGap' | 'row-gap' | 'columnGap' | 'column-gap' | 'alignItems' | 'align-items' | 'justifyItems' | 'justify-items' | 'dense' | 'maxColumns' | 'max-columns' | 'repeat' | 'rowHeight' | 'row-height'> & {
      /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
      columns?: UndGridElement['columns'];
      /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`, or a number of pixels such as `240`. */
      min?: UndGridElement['min'];
      /** Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
      gap?: UndGridElement['gap'];
      /** Gap between rows, a space step. Wins over `gap` for rows. */
      rowGap?: UndGridElement['rowGap'];
      /** Gap between columns, a space step. Wins over `gap` for columns. */
      columnGap?: UndGridElement['columnGap'];
      /** Cross-axis alignment of the items. */
      alignItems?: UndGridElement['alignItems'];
      /** Inline-axis alignment of the items in their cells. */
      justifyItems?: UndGridElement['justifyItems'];
      /** Back-fills holes left by wide items (visual order may differ from DOM order). */
      dense?: UndGridElement['dense'];
      /** Caps the number of responsive columns (1 to 12). The columns that are present still fill the row, so a single column on a phone is full width. Ignored when `columns` is set. */
      maxColumns?: UndGridElement['maxColumns'];
      /** Responsive tracks: `fit` (default) stretches the items to fill the row, `fill` keeps empty tracks so every column has the same width. */
      repeat?: UndGridElement['repeat'];
      /** Height of every implicit row in pixels (`grid-auto-rows`), for masonry-like layouts with `und-grid-item row-span`. */
      rowHeight?: UndGridElement['rowHeight'];
      'row-gap'?: UndGridElement['rowGap'];
      'column-gap'?: UndGridElement['columnGap'];
      'align-items'?: UndGridElement['alignItems'];
      'justify-items'?: UndGridElement['justifyItems'];
      'max-columns'?: UndGridElement['maxColumns'];
      'row-height'?: UndGridElement['rowHeight'];
    };
    'und-grid-item': Omit<SvelteHTMLAttributes<UndGridItemElement>, 'span' | 'rowSpan' | 'row-span'> & {
      /** Columns to span (1 to 12), or `full` for the whole row. */
      span?: UndGridItemElement['span'];
      /** Rows to span (1 to 6). */
      rowSpan?: UndGridItemElement['rowSpan'];
      'row-span'?: UndGridItemElement['rowSpan'];
    };
    'und-heading': Omit<SvelteHTMLAttributes<UndHeadingElement>, 'level' | 'size' | 'type' | 'tone' | 'weight' | 'align' | 'textWrap' | 'text-wrap' | 'lines' | 'strikethrough'> & {
      /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
      level?: UndHeadingElement['level'];
      /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`, 6 `2xs`). */
      size?: UndHeadingElement['size'];
      /** Display type (`display-1` largest to `display-3`); wins over `size`. */
      type?: UndHeadingElement['type'];
      /** Color intent. */
      tone?: UndHeadingElement['tone'];
      /** Font weight. Unset keeps the weight of the size (semibold, or regular for display types). */
      weight?: UndHeadingElement['weight'];
      /** Text alignment (logical: `start`, `center`, `end`). */
      align?: UndHeadingElement['align'];
      /** Line wrapping (default `balance`). */
      textWrap?: UndHeadingElement['textWrap'];
      /** Clamps the heading to this many lines with an ellipsis (visual only). */
      lines?: UndHeadingElement['lines'];
      /** Draws a line through the text. */
      strikethrough?: UndHeadingElement['strikethrough'];
      'text-wrap'?: UndHeadingElement['textWrap'];
    };
    'und-hover-card': Omit<SvelteHTMLAttributes<UndHoverCardElement>, 'open' | 'htmlFor' | 'for' | 'placement' | 'offset' | 'openDelay' | 'open-delay' | 'closeDelay' | 'close-delay' | 'disabled' | 'label' | 'indication'> & {
      /** Whether the card is visible. Set it to show or hide the card from code. */
      open?: UndHoverCardElement['open'];
      /** Id of the trigger element, in the same tree. Defaults to the previous sibling element. */
      htmlFor?: UndHoverCardElement['htmlFor'];
      /** Preferred side; flips when there is not enough room. */
      placement?: UndHoverCardElement['placement'];
      /** Gap between the trigger and the card, in pixels. */
      offset?: UndHoverCardElement['offset'];
      /** Hover delay before showing, in ms. Keyboard focus shows it after the same delay. */
      openDelay?: UndHoverCardElement['openDelay'];
      /** Delay before hiding after the pointer or focus leaves, in ms. */
      closeDelay?: UndHoverCardElement['closeDelay'];
      /** Stops the card from showing. */
      disabled?: UndHoverCardElement['disabled'];
      /** Accessible name of the card (for example "Asha Rao, profile preview"). */
      label?: UndHoverCardElement['label'];
      /** Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone. */
      indication?: UndHoverCardElement['indication'];
      for?: UndHoverCardElement['htmlFor'];
      'open-delay'?: UndHoverCardElement['openDelay'];
      'close-delay'?: UndHoverCardElement['closeDelay'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
    };
    'und-icon': Omit<SvelteHTMLAttributes<UndIconElement>, 'name' | 'definition' | 'label' | 'size' | 'tone' | 'flipRtl' | 'flip-rtl' | 'filled'> & {
      /** Name of a registered icon. */
      name?: UndIconElement['name'];
      /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
      definition?: UndIconElement['definition'];
      /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
      label?: UndIconElement['label'];
      /** Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`). */
      size?: UndIconElement['size'];
      /** Color from the theme: primary, secondary, tertiary, disabled, accent, info, success, warning, danger (or error), or a hue (blue, red, green, gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text color. */
      tone?: UndIconElement['tone'];
      /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
      flipRtl?: UndIconElement['flipRtl'];
      /** Fills the shapes with the icon color as well as stroking them, for solid glyphs (a filled star in a rating, a filled heart). */
      filled?: UndIconElement['filled'];
      'flip-rtl'?: boolean;
    };
    'und-icon-button': Omit<SvelteHTMLAttributes<UndIconButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'elevation' | 'iconOnly' | 'icon-only' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
      /** Visual style. */
      variant?: UndIconButtonElement['variant'];
      /** Color intent. */
      tone?: UndIconButtonElement['tone'];
      /** Size of the button. */
      size?: UndIconButtonElement['size'];
      /** Behaviour inside a form, as on a native button. Ignored in link mode. */
      type?: UndIconButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. */
      disabled?: UndIconButtonElement['disabled'];
      /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
      disabledFocusable?: UndIconButtonElement['disabledFocusable'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndIconButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndIconButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
      label?: UndIconButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndIconButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndIconButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndIconButtonElement['fullWidth'];
      /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
      elevation?: UndIconButtonElement['elevation'];
      /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
      iconOnly?: UndIconButtonElement['iconOnly'];
      /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
      toggle?: UndIconButtonElement['toggle'];
      /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
      pressed?: UndIconButtonElement['pressed'];
      /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndIconButtonElement['href'];
      /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndIconButtonElement['target'];
      /** Link relationship (link mode). */
      rel?: UndIconButtonElement['rel'];
      /** Downloads the linked resource, optionally under this file name (link mode). */
      download?: UndIconButtonElement['download'];
      /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
      command?: UndIconButtonElement['command'];
      /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
      commandFor?: UndIconButtonElement['commandFor'];
      'disabled-focusable'?: boolean;
      'loading-label'?: UndIconButtonElement['loadingLabel'];
      'full-width'?: boolean;
      'icon-only'?: boolean;
      commandfor?: UndIconButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-indicator': Omit<SvelteHTMLAttributes<UndIndicatorElement>, 'type' | 'state' | 'size' | 'disabled'> & {
      /** The picture: `checkbox` (a box with a check or a bar), `radio` (a circle with a dot) or `check` (a bare check mark, drawn only when checked). */
      type?: UndIndicatorElement['type'];
      /** The state to draw. `indeterminate` is a checkbox-only state; the other types treat it as checked. */
      state?: UndIndicatorElement['state'];
      /** Size: `sm` (20px) or `md` (24px). */
      size?: UndIndicatorElement['size'];
      /** Draws the disabled look. Purely visual: the owning control keeps the real disabled semantics. */
      disabled?: UndIndicatorElement['disabled'];
    };
    'und-info-tip': Omit<SvelteHTMLAttributes<UndInfoTipElement>, 'label' | 'placement' | 'size' | 'open'> & {
      /** Accessible name of the button and the popover (localise it). */
      label?: UndInfoTipElement['label'];
      /** Preferred side of the bubble relative to the button (default `top`). */
      placement?: UndInfoTipElement['placement'];
      /** Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px). The hit area stays at least 24px. */
      size?: UndInfoTipElement['size'];
      /** Whether the popover is open. */
      open?: UndInfoTipElement['open'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
    };
    'und-input-group': Omit<SvelteHTMLAttributes<UndInputGroupElement>, 'clearable' | 'loading' | 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Shows a clear button while the input has a value. */
      clearable?: UndInputGroupElement['clearable'];
      /** Shows a spinner at the end of the input (async validation, search). */
      loading?: UndInputGroupElement['loading'];
      /** Input type. */
      type?: UndInputGroupElement['type'];
      /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
      value?: UndInputGroupElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndInputGroupElement['defaultValue'];
      /** Size of the field. */
      size?: UndInputGroupElement['size'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndInputGroupElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndInputGroupElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
      autocomplete?: UndInputGroupElement['autocomplete'];
      /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
      inputMode?: UndInputGroupElement['inputMode'];
      /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
      enterKeyHint?: UndInputGroupElement['enterKeyHint'];
      /** Minimum length (native validation). */
      minLength?: UndInputGroupElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndInputGroupElement['maxLength'];
      /** Pattern the value must match (native validation). */
      pattern?: UndInputGroupElement['pattern'];
      /** Minimum for `type="number"`. */
      min?: UndInputGroupElement['min'];
      /** Maximum for `type="number"`. */
      max?: UndInputGroupElement['max'];
      /** Step for `type="number"`. */
      step?: UndInputGroupElement['step'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndInputGroupElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndInputGroupElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndInputGroupElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndInputGroupElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndInputGroupElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndInputGroupElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndInputGroupElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndInputGroupElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndInputGroupElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndInputGroupElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndInputGroupElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndInputGroupElement['labelTooltip'];
      'default-value'?: UndInputGroupElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndInputGroupElement['inputMode'];
      enterkeyhint?: UndInputGroupElement['enterKeyHint'];
      minlength?: UndInputGroupElement['minLength'];
      maxlength?: UndInputGroupElement['maxLength'];
      'status-message'?: UndInputGroupElement['statusMessage'];
      'status-variant'?: UndInputGroupElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndInputGroupElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
      'onund-clear'?: (event: CustomEvent<unknown>) => void;
    };
    'und-item': Omit<SvelteHTMLAttributes<UndItemElement>, 'align' | 'density' | 'layout' | 'labelLines' | 'label-lines' | 'descriptionLines' | 'description-lines' | 'interactive' | 'href' | 'target' | 'rel' | 'highlighted' | 'selected' | 'disabled'> & {
      /** Vertical alignment of the start and end slots: `center` on the whole text block, `start` on its top, `first-line` on the label's first line. */
      align?: UndItemElement['align'];
      /** Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px, and 12px inline). */
      density?: UndItemElement['density'];
      /** `stacked` puts the description under the label; `inline` keeps both on one line, with the description ellipsizing first. */
      layout?: UndItemElement['layout'];
      /** Lines before the label truncates with an ellipsis. */
      labelLines?: UndItemElement['labelLines'];
      /** Lines before the description truncates with an ellipsis. */
      descriptionLines?: UndItemElement['descriptionLines'];
      /** Makes the whole row one button. Listen for `click` on the element. Ignored with `href`. */
      interactive?: UndItemElement['interactive'];
      /** Makes the whole row one link. Only http(s), mailto, tel and relative URLs are linked. */
      href?: UndItemElement['href'];
      /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndItemElement['target'];
      /** Link relationship. */
      rel?: UndItemElement['rel'];
      /** Draws the hover or keyboard-focus look (for a parent that drives highlight, such as a listbox). */
      highlighted?: UndItemElement['highlighted'];
      /** Draws the selected look and exposes the state to assistive technology. */
      selected?: UndItemElement['selected'];
      /** Disabled. An interactive row stays focusable but cannot activate. */
      disabled?: UndItemElement['disabled'];
      'label-lines'?: UndItemElement['labelLines'];
      'description-lines'?: UndItemElement['descriptionLines'];
    };
    'und-kbd': Omit<SvelteHTMLAttributes<UndKbdElement>, 'keys'> & {
      /** A whole shortcut, keys joined by `+` (`mod+k`, `shift+plus`, `esc`). Special keys: mod (Command on Apple, Ctrl elsewhere), ctrl, alt, shift, meta, enter, backspace, escape, tab, up, down, left, right, plus. */
      keys?: UndKbdElement['keys'];
    };
    'und-layout': Omit<SvelteHTMLAttributes<UndLayoutElement>, 'height' | 'contentWidth' | 'content-width' | 'padding' | 'contentPadding' | 'content-padding' | 'dividers' | 'startLabel' | 'start-label' | 'endLabel' | 'end-label' | 'startResizable' | 'start-resizable' | 'endResizable' | 'end-resizable'> & {
      /** `fill` fits the container and scrolls the content inside; `auto` grows with the content and lets the page scroll. */
      height?: UndLayoutElement['height'];
      /** Maximum width the header, content and footer children align to, as any CSS length (`60ch`, `960px`). */
      contentWidth?: UndLayoutElement['contentWidth'];
      /** Inset of the regions, a space token step (`0` is full bleed). */
      padding?: UndLayoutElement['padding'];
      /** Inset of the content region only (a space step). `0` lets children such as `und-section` run edge to edge while the header and footer keep `padding`. */
      contentPadding?: UndLayoutElement['contentPadding'];
      /** Draws a divider between the header, the footer and the panels and the rest. */
      dividers?: UndLayoutElement['dividers'];
      /** Names the start panel and exposes it as a region. */
      startLabel?: UndLayoutElement['startLabel'];
      /** Names the end panel and exposes it as a region. */
      endLabel?: UndLayoutElement['endLabel'];
      /** Adds a draggable, keyboard-operable handle that resizes the start panel. */
      startResizable?: UndLayoutElement['startResizable'];
      /** Adds a draggable, keyboard-operable handle that resizes the end panel. */
      endResizable?: UndLayoutElement['endResizable'];
      'content-width'?: UndLayoutElement['contentWidth'];
      'content-padding'?: UndLayoutElement['contentPadding'];
      'start-label'?: UndLayoutElement['startLabel'];
      'end-label'?: UndLayoutElement['endLabel'];
      'start-resizable'?: boolean;
      'end-resizable'?: boolean;
    };
    'und-lightbox': Omit<SvelteHTMLAttributes<UndLightboxElement>, 'images' | 'index' | 'zoomable' | 'zoomed' | 'previousLabel' | 'previous-label' | 'nextLabel' | 'next-label' | 'zoomLabel' | 'zoom-label' | 'errorLabel' | 'error-label' | 'counterLabel' | 'size' | 'label' | 'noCloseButton' | 'no-close-button' | 'open' | 'modal' | 'variant' | 'purpose' | 'inline' | 'headerDivider' | 'header-divider' | 'presentation' | 'width' | 'maxHeight' | 'max-height' | 'closedBy' | 'closedby' | 'description' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'labelHidden' | 'label-hidden' | 'returnValue'> & {
      /** The images, instead of `<img>` children. */
      images?: UndLightboxElement['images'];
      /** Index of the shown image. */
      index?: UndLightboxElement['index'];
      /** Adds the zoom button and click-to-zoom. */
      zoomable?: UndLightboxElement['zoomable'];
      /** Whether the image is shown at 200%. */
      zoomed?: UndLightboxElement['zoomed'];
      /** Accessible name of the Previous button. */
      previousLabel?: UndLightboxElement['previousLabel'];
      /** Accessible name of the Next button. */
      nextLabel?: UndLightboxElement['nextLabel'];
      /** Accessible name of the zoom button. */
      zoomLabel?: UndLightboxElement['zoomLabel'];
      /** Text shown when an image cannot be loaded. */
      errorLabel?: UndLightboxElement['errorLabel'];
      /** Builds the position text ("2 of 5"), shown and announced on every change. */
      counterLabel?: UndLightboxElement['counterLabel'];
      /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
      size?: UndLightboxElement['size'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndLightboxElement['label'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndLightboxElement['noCloseButton'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndLightboxElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndLightboxElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
      variant?: UndLightboxElement['variant'];
      /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
      purpose?: UndLightboxElement['purpose'];
      /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
      inline?: UndLightboxElement['inline'];
      /** Draws a hairline between the header (title and description) and the body. */
      headerDivider?: UndLightboxElement['headerDivider'];
      /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
      presentation?: UndLightboxElement['presentation'];
      /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
      width?: UndLightboxElement['width'];
      /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
      maxHeight?: UndLightboxElement['maxHeight'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndLightboxElement['closedBy'];
      /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
      description?: UndLightboxElement['description'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
      initialFocus?: UndLightboxElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndLightboxElement['closeLabel'];
      /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
      labelHidden?: UndLightboxElement['labelHidden'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndLightboxElement['returnValue'];
      'previous-label'?: UndLightboxElement['previousLabel'];
      'next-label'?: UndLightboxElement['nextLabel'];
      'zoom-label'?: UndLightboxElement['zoomLabel'];
      'error-label'?: UndLightboxElement['errorLabel'];
      'no-close-button'?: boolean;
      'header-divider'?: boolean;
      'max-height'?: UndLightboxElement['maxHeight'];
      closedby?: UndLightboxElement['closedBy'];
      'initial-focus'?: UndLightboxElement['initialFocus'];
      'close-label'?: UndLightboxElement['closeLabel'];
      'label-hidden'?: boolean;
      'onund-index-change'?: (event: CustomEvent<{ index: number }>) => void;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-link': Omit<SvelteHTMLAttributes<UndLinkElement>, 'href' | 'target' | 'rel' | 'download' | 'variant' | 'underline' | 'newTabLabel' | 'new-tab-label'> & {
      /** Destination URL. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndLinkElement['href'];
      /** Browsing context. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`; `_blank` also adds an icon and a "(opens in new tab)" note for assistive technology. */
      target?: UndLinkElement['target'];
      /** Link relationship tokens. */
      rel?: UndLinkElement['rel'];
      /** Downloads the resource, optionally under this file name. */
      download?: UndLinkElement['download'];
      /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
      variant?: UndLinkElement['variant'];
      /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
      underline?: UndLinkElement['underline'];
      /** Text appended for assistive technology when `target="_blank"`. Localize it. */
      newTabLabel?: UndLinkElement['newTabLabel'];
      'new-tab-label'?: UndLinkElement['newTabLabel'];
    };
    'und-list': Omit<SvelteHTMLAttributes<UndListElement>, 'type' | 'start' | 'marker' | 'density' | 'edge' | 'dividers'> & {
      /** Marker kind: bullets, numbers or none. */
      type?: UndListElement['type'];
      /** Number of the first item when `type` is `ordered`. */
      start?: UndListElement['start'];
      /** Marker shape: `disc`, `circle` or `square` bullets for an unordered list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered one. Unset: `disc` and `decimal`. */
      marker?: UndListElement['marker'];
      /** Row height: `compact`, `balanced` (default) or `spacious`. */
      density?: UndListElement['density'];
      /** Where the row text sits: `padded` (default) inside the row padding, `flush` on the list's edge, `outset` on the edge with row fills reaching past it. */
      edge?: UndListElement['edge'];
      /** Draws a rule between rows. */
      dividers?: UndListElement['dividers'];
    };
    'und-list-input': Omit<SvelteHTMLAttributes<UndListInputElement>, 'label' | 'description' | 'itemName' | 'item-name' | 'required' | 'disabled' | 'reorderable' | 'maxItems' | 'max-items' | 'status' | 'statusMessage' | 'status-message' | 'initialValue' | 'value'> & {
      /** Visible label; names the list. */
      label?: UndListInputElement['label'];
      /** Hint under the label. */
      description?: UndListInputElement['description'];
      /** Singular noun for one record, used in button names and announcements ("tag", "guest"). */
      itemName?: UndListInputElement['itemName'];
      /** Shows the "Required" marker after the label. */
      required?: UndListInputElement['required'];
      /** Disables Add, Remove, reordering and every control. */
      disabled?: UndListInputElement['disabled'];
      /** Adds a reorder handle to each record. */
      reorderable?: UndListInputElement['reorderable'];
      /** Most records allowed; Add hides at the limit. */
      maxItems?: UndListInputElement['maxItems'];
      /** List status: `error`, `warning` or `success`, shown with `status-message` under the list. */
      status?: UndListInputElement['status'];
      /** Message for the list `status`. */
      statusMessage?: UndListInputElement['statusMessage'];
      /** Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`. */
      initialValue?: UndListInputElement['initialValue'];
      /** The records: one object per row, field name to control value. */
      value?: UndListInputElement['value'] | UndListInputElement['initialValue'];
      'item-name'?: UndListInputElement['itemName'];
      'max-items'?: UndListInputElement['maxItems'];
      'status-message'?: UndListInputElement['statusMessage'];
      'onchange'?: (event: Event) => void;
    };
    'und-list-item': Omit<SvelteHTMLAttributes<UndListItemElement>, 'href' | 'target' | 'rel' | 'interactive' | 'selected' | 'disabled' | 'context'> & {
      /** Makes the row a link to this URL (checked against the safe URL schemes). */
      href?: UndListItemElement['href'];
      /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
      target?: UndListItemElement['target'];
      /** Link relationship. */
      rel?: UndListItemElement['rel'];
      /** Makes the row a button (when it has no `href`); listen for `click`. */
      interactive?: UndListItemElement['interactive'];
      /** Highlights the row as the current or chosen one. */
      selected?: UndListItemElement['selected'];
      /** Dims the row and turns its link or button off. */
      disabled?: UndListItemElement['disabled'];
      context?: UndListItemElement['context'];
    };
    'und-markdown': Omit<SvelteHTMLAttributes<UndMarkdownElement>, 'value' | 'linkTarget' | 'link-target' | 'headingOffset' | 'heading-offset' | 'headingScale' | 'heading-scale' | 'maxLength' | 'max-length' | 'streaming' | 'sources' | 'density' | 'codeLabel' | 'code-label' | 'tableLabel' | 'table-label'> & {
      /** The Markdown source. */
      value?: UndMarkdownElement['value'];
      /** `target` for links. `_blank` (default) also adds `noopener noreferrer`. */
      linkTarget?: UndMarkdownElement['linkTarget'];
      /** Added to heading levels so a `#` does not compete with the page's own `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`). */
      headingOffset?: UndMarkdownElement['headingOffset'];
      /** What sets a heading's size: `markdown` (default) keeps the Markdown level (`#` is always the largest), `tag` follows the rendered tag, so with `heading-offset="2"` a `##` looks like the page's `h4`. */
      headingScale?: UndMarkdownElement['headingScale'];
      /** Longest input rendered, in UTF-16 code units. The rest is dropped. */
      maxLength?: UndMarkdownElement['maxLength'];
      /** Shows a typing cursor and batches re-renders to one per frame. */
      streaming?: UndMarkdownElement['streaming'];
      /** Sources for citation markers: `[key]` in the text becomes a source pill (`und-citation`) with the title, linked to the URL. Set it as a property. Markers whose key is not listed stay plain text. */
      sources?: UndMarkdownElement['sources'];
      /** Space between blocks: `default`, or `compact` for chat bubbles and other tight places. */
      density?: UndMarkdownElement['density'];
      /** Accessible name of scrollable code blocks. */
      codeLabel?: UndMarkdownElement['codeLabel'];
      /** Accessible name of scrollable tables. */
      tableLabel?: UndMarkdownElement['tableLabel'];
      'link-target'?: UndMarkdownElement['linkTarget'];
      'heading-offset'?: UndMarkdownElement['headingOffset'];
      'heading-scale'?: UndMarkdownElement['headingScale'];
      'max-length'?: UndMarkdownElement['maxLength'];
      'code-label'?: UndMarkdownElement['codeLabel'];
      'table-label'?: UndMarkdownElement['tableLabel'];
    };
    'und-menu': Omit<SvelteHTMLAttributes<UndMenuElement>, 'open' | 'placement' | 'label' | 'presentation'> & {
      /** Whether the menu is open. */
      open?: UndMenuElement['open'];
      /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
      placement?: UndMenuElement['placement'];
      /** Accessible name of the menu. Defaults to the trigger's name. */
      label?: UndMenuElement['label'];
      /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
      presentation?: UndMenuElement['presentation'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
    };
    'und-menu-group': Omit<SvelteHTMLAttributes<UndMenuGroupElement>, 'label'> & {
      /** The group label, shown above the items and used as the group's name. */
      label?: UndMenuGroupElement['label'];
    };
    'und-menu-item': Omit<SvelteHTMLAttributes<UndMenuItemElement>, 'type' | 'value' | 'checked' | 'disabled' | 'name' | 'keepOpen' | 'keep-open' | 'description' | 'variant'> & {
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
      'keep-open'?: boolean;
    };
    'und-menu-separator': Omit<SvelteHTMLAttributes<UndMenuSeparatorElement>, never> & {
    };
    'und-metadata-item': Omit<SvelteHTMLAttributes<UndMetadataItemElement>, 'label'> & {
      /** The term (plain text). */
      label?: UndMetadataItemElement['label'];
    };
    'und-metadata-list': Omit<SvelteHTMLAttributes<UndMetadataListElement>, 'layout' | 'divided' | 'columns' | 'maxItems' | 'max-items' | 'showMoreLabel' | 'show-more-label' | 'showLessLabel' | 'show-less-label' | 'heading'> & {
      /** Label placement: `stacked` puts the label above the value, `inline` puts it beside the value and `horizontal` flows stacked pairs in a wrapping row. */
      layout?: UndMetadataListElement['layout'];
      /** Draws a rule between rows. */
      divided?: UndMetadataListElement['divided'];
      /** `multi` fills the width with columns at least `--und-metadata-list-column-min` wide. */
      columns?: UndMetadataListElement['columns'];
      /** Shows only this many rows, plus a button to reveal the rest. 0 shows all. */
      maxItems?: UndMetadataListElement['maxItems'];
      /** Text of the button that reveals the hidden rows (localise it). */
      showMoreLabel?: UndMetadataListElement['showMoreLabel'];
      /** Text of the button that hides the extra rows again (localise it). */
      showLessLabel?: UndMetadataListElement['showLessLabel'];
      /** A title above the list; it also names the list. */
      heading?: UndMetadataListElement['heading'];
      'max-items'?: UndMetadataListElement['maxItems'];
      'show-more-label'?: UndMetadataListElement['showMoreLabel'];
      'show-less-label'?: UndMetadataListElement['showLessLabel'];
    };
    'und-mobile-nav': Omit<SvelteHTMLAttributes<UndMobileNavElement>, 'open' | 'label' | 'toggleLabel' | 'toggle-label' | 'closeLabel' | 'close-label' | 'placement'> & {
      /** Whether the panel is open. */
      open?: UndMobileNavElement['open'];
      /** The panel title. */
      label?: UndMobileNavElement['label'];
      /** Accessible name of the toggle button (localise it). */
      toggleLabel?: UndMobileNavElement['toggleLabel'];
      /** Accessible name of the panel's close button. */
      closeLabel?: UndMobileNavElement['closeLabel'];
      /** The edge the panel slides from; follows the text direction. Defaults to `end` (the side of the toggle in a top bar). */
      placement?: UndMobileNavElement['placement'];
      'toggle-label'?: UndMobileNavElement['toggleLabel'];
      'close-label'?: UndMobileNavElement['closeLabel'];
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-more-menu': Omit<SvelteHTMLAttributes<UndMoreMenuElement>, 'variant' | 'triggerLabel' | 'trigger-label' | 'placement' | 'open' | 'label' | 'presentation'> & {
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
      'trigger-label'?: UndMoreMenuElement['triggerLabel'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
    };
    'und-multi-select': Omit<SvelteHTMLAttributes<UndMultiSelectElement>, 'presentation' | 'variant' | 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'selectAll' | 'select-all' | 'selectAllLabel' | 'select-all-label' | 'search' | 'searchLabel' | 'search-label' | 'searchPlaceholder' | 'search-placeholder' | 'noResultsText' | 'no-results-text' | 'triggerDisplay' | 'trigger-display' | 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'tokens' | 'summaryMax' | 'summary-max' | 'selectedMessage' | 'selected-message' | 'removeLabel' | 'remove-label'> & {
      /** Where the list opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list or the search field owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
      presentation?: UndMultiSelectElement['presentation'];
      /** Look of the trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
      variant?: UndMultiSelectElement['variant'];
      /** Hides the label (and description) visually; the label stays the accessible name. */
      labelHidden?: UndMultiSelectElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndMultiSelectElement['optional'];
      /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
      status?: UndMultiSelectElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndMultiSelectElement['statusMessage'];
      /** Where the status or error message sits: `attached` (default), `detached`, or `tooltip` (only the icon; the message is its tooltip and part of the trigger's description). */
      statusVariant?: UndMultiSelectElement['statusVariant'];
      /** Adds a "Select all" option at the top of the list. It is checked when every enabled option is chosen and mixed when some are. */
      selectAll?: UndMultiSelectElement['selectAll'];
      /** Text of the "Select all" option. */
      selectAllLabel?: UndMultiSelectElement['selectAllLabel'];
      /** Adds a search field at the top of the popup that filters the options by label. Focus moves into it when the popup opens. */
      search?: UndMultiSelectElement['search'];
      /** Accessible name of the search field. */
      searchLabel?: UndMultiSelectElement['searchLabel'];
      /** Placeholder of the search field. */
      searchPlaceholder?: UndMultiSelectElement['searchPlaceholder'];
      /** Text shown when the search matches no option. */
      noResultsText?: UndMultiSelectElement['noResultsText'];
      /** What the trigger shows: `auto` (labels up to `summary-max`, then a count), `count`, `labels` (every label, truncated) or `badges`. */
      triggerDisplay?: UndMultiSelectElement['triggerDisplay'];
      /** The chosen values. Until it is set, options marked `selected` are the chosen ones. */
      value?: UndMultiSelectElement['value'];
      /** Options as data. When set, light-DOM options are ignored. */
      options?: UndMultiSelectElement['options'];
      /** Visible label text, shown above the trigger and used as its accessible name. */
      label?: UndMultiSelectElement['label'];
      /** Help text under the label, announced as the trigger's description. */
      description?: UndMultiSelectElement['description'];
      /** Error message. Marks the control invalid and shows the message with a visually hidden "Error:" prefix. */
      error?: UndMultiSelectElement['error'];
      /** Text shown in the trigger while nothing is chosen. */
      placeholder?: UndMultiSelectElement['placeholder'];
      /** Form field name; each chosen value is submitted as its own entry. */
      name?: UndMultiSelectElement['name'];
      /** Size of the control. */
      size?: UndMultiSelectElement['size'];
      /** Disables the control. */
      disabled?: UndMultiSelectElement['disabled'];
      /** Requires at least one choice. */
      required?: UndMultiSelectElement['required'];
      /** Whether the listbox is open. */
      open?: UndMultiSelectElement['open'];
      /** Shows the choices as removable tokens below the trigger; the trigger then only shows the count. */
      tokens?: UndMultiSelectElement['tokens'];
      /** Most labels listed in the trigger before it switches to "N selected". */
      summaryMax?: UndMultiSelectElement['summaryMax'];
      /** Trigger text for a count; `{count}` is replaced. */
      selectedMessage?: UndMultiSelectElement['selectedMessage'];
      /** Accessible name of each token's remove button; `{label}` is replaced. */
      removeLabel?: UndMultiSelectElement['removeLabel'];
      'label-hidden'?: boolean;
      'status-message'?: UndMultiSelectElement['statusMessage'];
      'status-variant'?: UndMultiSelectElement['statusVariant'];
      'select-all'?: boolean;
      'select-all-label'?: UndMultiSelectElement['selectAllLabel'];
      'search-label'?: UndMultiSelectElement['searchLabel'];
      'search-placeholder'?: UndMultiSelectElement['searchPlaceholder'];
      'no-results-text'?: UndMultiSelectElement['noResultsText'];
      'trigger-display'?: UndMultiSelectElement['triggerDisplay'];
      'summary-max'?: UndMultiSelectElement['summaryMax'];
      'selected-message'?: UndMultiSelectElement['selectedMessage'];
      'remove-label'?: UndMultiSelectElement['removeLabel'];
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-nav-icon': Omit<SvelteHTMLAttributes<UndNavIconElement>, 'label'> & {
      /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
      label?: UndNavIconElement['label'];
    };
    'und-nav-item': Omit<SvelteHTMLAttributes<UndNavItemElement>, 'size' | 'current' | 'disabled' | 'href' | 'target' | 'rel' | 'label'> & {
      /** Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px). */
      size?: UndNavItemElement['size'];
      /** Marks the current page (`aria-current="page"`). */
      current?: UndNavItemElement['current'];
      /** Disables the item. A disabled link has no destination. */
      disabled?: UndNavItemElement['disabled'];
      /** Renders a native link. Only http(s), mailto, tel and relative URLs are linked. */
      href?: UndNavItemElement['href'];
      /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndNavItemElement['target'];
      /** Link relationship. */
      rel?: UndNavItemElement['rel'];
      /** Accessible name for an icon-only item. */
      label?: UndNavItemElement['label'];
    };
    'und-nav-menu': Omit<SvelteHTMLAttributes<UndNavMenuElement>, 'size' | 'label' | 'heading'> & {
      /** Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items take their padding from it. */
      size?: UndNavMenuElement['size'];
      /** Accessible name of the menu, when its heading does not name it through `aria-labelledby`. */
      label?: UndNavMenuElement['label'];
      /** A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content. */
      heading?: UndNavMenuElement['heading'];
      'onund-close'?: (event: CustomEvent<{ reason: 'select' | 'escape' }>) => void;
    };
    'und-nav-menu-item': Omit<SvelteHTMLAttributes<UndNavMenuItemElement>, 'href' | 'target' | 'rel' | 'disabled'> & {
      /** Follows this address when chosen. Only http(s), mailto, tel and relative URLs are followed. */
      href?: UndNavMenuItemElement['href'];
      /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndNavMenuItemElement['target'];
      /** Link relationship. */
      rel?: UndNavMenuItemElement['rel'];
      /** Disables the item. It takes focus but cannot be chosen. */
      disabled?: UndNavMenuItemElement['disabled'];
    };
    'und-number-input': Omit<SvelteHTMLAttributes<UndNumberInputElement>, 'value' | 'defaultValue' | 'default-value' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'locale' | 'currency' | 'minimumFractionDigits' | 'minimum-fraction-digits' | 'maximumFractionDigits' | 'maximum-fraction-digits' | 'noGrouping' | 'no-grouping' | 'noSteppers' | 'no-steppers' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'clearable' | 'units' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** The numeric value, or `null` when empty. The `value` attribute also sets the default that a form reset restores. */
      value?: UndNumberInputElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndNumberInputElement['defaultValue'];
      /** Smallest allowed value. Typed values are clamped to it on commit. */
      min?: UndNumberInputElement['min'];
      /** Largest allowed value. Typed values are clamped to it on commit. */
      max?: UndNumberInputElement['max'];
      /** Amount of Up, Down and the stepper buttons. */
      step?: UndNumberInputElement['step'];
      /** Amount of Page Up and Page Down (default: ten steps). */
      largeStep?: UndNumberInputElement['largeStep'];
      /** BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`, `hi-IN-u-nu-deva`). Defaults to the page language. */
      locale?: UndNumberInputElement['locale'];
      /** ISO 4217 currency code (`INR`): formats as money. */
      currency?: UndNumberInputElement['currency'];
      /** Fewest fraction digits shown. */
      minimumFractionDigits?: UndNumberInputElement['minimumFractionDigits'];
      /** Most fraction digits shown (default 3, or the digits of `step`). */
      maximumFractionDigits?: UndNumberInputElement['maximumFractionDigits'];
      /** Turns thousands grouping off. */
      noGrouping?: UndNumberInputElement['noGrouping'];
      /** Hides the stepper buttons (keyboard and wheel-free stepping still work). */
      noSteppers?: UndNumberInputElement['noSteppers'];
      /** Size of the field. */
      size?: UndNumberInputElement['size'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndNumberInputElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndNumberInputElement['placeholder'];
      /** Shows a clear button while the field has a value. */
      clearable?: UndNumberInputElement['clearable'];
      /** Unit text shown after the number ("kg", "%"), outside the value. */
      units?: UndNumberInputElement['units'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndNumberInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndNumberInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndNumberInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndNumberInputElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndNumberInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndNumberInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndNumberInputElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndNumberInputElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndNumberInputElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndNumberInputElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndNumberInputElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndNumberInputElement['labelTooltip'];
      'default-value'?: UndNumberInputElement['defaultValue'];
      'large-step'?: UndNumberInputElement['largeStep'];
      'minimum-fraction-digits'?: UndNumberInputElement['minimumFractionDigits'];
      'maximum-fraction-digits'?: UndNumberInputElement['maximumFractionDigits'];
      'no-grouping'?: boolean;
      'no-steppers'?: boolean;
      readonly?: boolean;
      'status-message'?: UndNumberInputElement['statusMessage'];
      'status-variant'?: UndNumberInputElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndNumberInputElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
      'onund-value-change'?: (event: CustomEvent<unknown>) => void;
      'onund-clear'?: (event: CustomEvent<unknown>) => void;
    };
    'und-outline': Omit<SvelteHTMLAttributes<UndOutlineElement>, 'label' | 'heading' | 'target' | 'minLevel' | 'min-level' | 'maxLevel' | 'max-level' | 'current' | 'items' | 'targetElement' | 'density'> & {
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
      /** Row spacing: `default` or `compact` (half the block padding). */
      density?: UndOutlineElement['density'];
      'min-level'?: UndOutlineElement['minLevel'];
      'max-level'?: UndOutlineElement['maxLevel'];
      'onund-current-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-overflow-list': Omit<SvelteHTMLAttributes<UndOverflowListElement>, 'maxRows' | 'max-rows' | 'maxVisible' | 'max-visible' | 'collapseFrom' | 'collapse-from' | 'indicator' | 'moreLabel' | 'more-label' | 'open'> & {
      /** Wrap items across up to this many rows before collapsing the rest (rows of equal height). 1 keeps one line. */
      maxRows?: UndOverflowListElement['maxRows'];
      /** Show at most this many items even when more fit; the rest collapse. */
      maxVisible?: UndOverflowListElement['maxVisible'];
      /** Which end items collapse from: `end` (default) or `start` (the button then comes first). */
      collapseFrom?: UndOverflowListElement['collapseFrom'];
      /** How the button reads: `more` ("+N more", default), `count` (a "+N" chip, for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible name always includes `more-label`. */
      indicator?: UndOverflowListElement['indicator'];
      /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
      moreLabel?: UndOverflowListElement['moreLabel'];
      /** Whether the panel of collapsed items is open. */
      open?: UndOverflowListElement['open'];
      'max-rows'?: UndOverflowListElement['maxRows'];
      'max-visible'?: UndOverflowListElement['maxVisible'];
      'collapse-from'?: UndOverflowListElement['collapseFrom'];
      'more-label'?: UndOverflowListElement['moreLabel'];
      'onund-overflow-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-overlay': Omit<SvelteHTMLAttributes<UndOverlayElement>, 'scrim' | 'position' | 'align' | 'showOn' | 'show-on' | 'open'> & {
      /** The scrim behind the content: `dark` (default; content in the dark scheme), `light` (content in the light scheme) or `none`. */
      scrim?: UndOverlayElement['scrim'];
      /** Where the content layer sits: `fill` (default, the whole media), `bottom` or `top` (a strip that hugs its content). */
      position?: UndOverlayElement['position'];
      /** Horizontal alignment of the content: `start`, `center` or `end` (default). `center` also centres it vertically in a `fill` layer. */
      align?: UndOverlayElement['align'];
      /** When the content shows: `always` (default), `hover` (pointer over the media, or focus inside it), `hover-or-focus` (the same) or `focus`. */
      showOn?: UndOverlayElement['showOn'];
      /** Controls visibility from code: `open` shows the content, `open="false"` hides it (and makes it inert). Unset follows `show-on`. */
      open?: UndOverlayElement['open'];
      'show-on'?: UndOverlayElement['showOn'];
    };
    'und-pagination': Omit<SvelteHTMLAttributes<UndPaginationElement>, 'page' | 'total' | 'siblings' | 'boundaries' | 'hrefTemplate' | 'href-template' | 'label' | 'previousLabel' | 'previous-label' | 'nextLabel' | 'next-label' | 'pageLabel' | 'page-label' | 'variant' | 'pageSize' | 'page-size' | 'pageSizeOptions' | 'page-size-options' | 'size' | 'pageSizeLabel' | 'page-size-label' | 'itemCount' | 'item-count' | 'compactLabel' | 'compact-label' | 'countLabel' | 'count-label'> & {
      /** The current page (1-based). */
      page?: UndPaginationElement['page'];
      /** Number of pages. */
      total?: UndPaginationElement['total'];
      /** Pages shown on each side of the current page. */
      siblings?: UndPaginationElement['siblings'];
      /** Pages always shown at the start and the end. */
      boundaries?: UndPaginationElement['boundaries'];
      /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
      hrefTemplate?: UndPaginationElement['hrefTemplate'];
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndPaginationElement['label'];
      /** Accessible name of the previous-page control (localise it). */
      previousLabel?: UndPaginationElement['previousLabel'];
      /** Accessible name of the next-page control (localise it). */
      nextLabel?: UndPaginationElement['nextLabel'];
      /** Accessible name of each page; `{page}` is replaced by the formatted number. */
      pageLabel?: UndPaginationElement['pageLabel'];
      /** What sits between the previous and next controls: numbered `pages` (default), a row of `dots` (one per page), `compact` text such as "Page 5 of 10", or `count` text such as "21–40 of 200" (needs `page-size` and `item-count`). */
      variant?: UndPaginationElement['variant'];
      /** Items per page, for the `count` variant. */
      pageSize?: UndPaginationElement['pageSize'];
      /** Comma-separated page sizes (`10,25,50`). Shows a page-size select; choosing a size fires `und-page-size-change` and resets to page 1. */
      pageSizeOptions?: UndPaginationElement['pageSizeOptions'];
      /** Control size: `md` (default) or `sm`. */
      size?: UndPaginationElement['size'];
      /** Accessible name of the page-size select. */
      pageSizeLabel?: UndPaginationElement['pageSizeLabel'];
      /** Total items, for the `count` variant. */
      itemCount?: UndPaginationElement['itemCount'];
      /** Text of the `compact` variant; `{page}` and `{total}` are replaced. */
      compactLabel?: UndPaginationElement['compactLabel'];
      /** Text of the `count` variant; `{start}`, `{end}` and `{count}` are replaced. */
      countLabel?: UndPaginationElement['countLabel'];
      'href-template'?: UndPaginationElement['hrefTemplate'];
      'previous-label'?: UndPaginationElement['previousLabel'];
      'next-label'?: UndPaginationElement['nextLabel'];
      'page-label'?: UndPaginationElement['pageLabel'];
      'page-size'?: UndPaginationElement['pageSize'];
      'page-size-options'?: UndPaginationElement['pageSizeOptions'];
      'page-size-label'?: UndPaginationElement['pageSizeLabel'];
      'item-count'?: UndPaginationElement['itemCount'];
      'compact-label'?: UndPaginationElement['compactLabel'];
      'count-label'?: UndPaginationElement['countLabel'];
      'onund-page-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-popover': Omit<SvelteHTMLAttributes<UndPopoverElement>, 'open' | 'placement' | 'offset' | 'htmlFor' | 'for' | 'mode' | 'label' | 'padding' | 'width'> & {
      /** Whether the popover is open. Mirrors the native popover state. */
      open?: UndPopoverElement['open'];
      /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. A bare side (`bottom`) lines the popover up with the trigger's start edge, `-end` with its end edge and `-center` centres it; start and end follow the text direction. */
      placement?: UndPopoverElement['placement'];
      /** Gap between the trigger and the popover, in pixels. */
      offset?: UndPopoverElement['offset'];
      /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
      htmlFor?: UndPopoverElement['htmlFor'];
      /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
      mode?: UndPopoverElement['mode'];
      /** Accessible name of the popover (it is exposed as a non-modal dialog). */
      label?: UndPopoverElement['label'];
      /** Inner padding as a spacing-scale step: `0`, `1`, `2`, `3` (default, 0.75rem), `4`, `5`, `6` or `8`. Use `0` for edge-to-edge content. */
      padding?: UndPopoverElement['padding'];
      /** Fixed inline size: a CSS length (`18rem`) or a number of pixels. It is still capped to the viewport. Without it the popover fits its content. */
      width?: UndPopoverElement['width'];
      for?: UndPopoverElement['htmlFor'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-power-search': Omit<SvelteHTMLAttributes<UndPowerSearchElement>, 'fields' | 'filters' | 'label' | 'placeholder' | 'name' | 'size' | 'disabled' | 'readOnly' | 'readonly' | 'strict' | 'noClear' | 'no-clear' | 'contentField' | 'content-field' | 'maxResults' | 'max-results' | 'resultCount' | 'result-count' | 'editMode' | 'edit-mode' | 'open' | 'inputValue' | 'value'> & {
      /** The fields the user can filter by. */
      fields?: UndPowerSearchElement['fields'];
      /** The applied filters. Set it to replace them. */
      filters?: UndPowerSearchElement['filters'];
      /** Accessible name of the search input. Default "Search". */
      label?: UndPowerSearchElement['label'];
      /** Placeholder shown while there are no filters. */
      placeholder?: UndPowerSearchElement['placeholder'];
      /** Form field name; the form receives the query text. */
      name?: UndPowerSearchElement['name'];
      /** Size of the control. */
      size?: UndPowerSearchElement['size'];
      /** Disables the control. */
      disabled?: UndPowerSearchElement['disabled'];
      /** Shows the filters without letting the user change them. */
      readOnly?: UndPowerSearchElement['readOnly'];
      /** Only structured filters: free text is not accepted. */
      strict?: UndPowerSearchElement['strict'];
      /** Hides the clear-all button. */
      noClear?: UndPowerSearchElement['noClear'];
      /** Field key that free text is stored under (default `''`, a plain text search). */
      contentField?: UndPowerSearchElement['contentField'];
      /** Maximum suggestions for typed text (the empty input lists every field). */
      maxResults?: UndPowerSearchElement['maxResults'];
      /** Number of results the current filters match, shown at the end of the field ("5 results"). Unset: nothing is shown. */
      resultCount?: UndPowerSearchElement['resultCount'];
      /** How a token is edited when activated: `popover` (default) opens a filter editor with field, operator and value selectors and Delete, Cancel and Apply; `inline` puts the filter back into the input to retype it. Free-text filters are always edited inline. */
      editMode?: UndPowerSearchElement['editMode'];
      /** Whether the suggestions are open. */
      open?: UndPowerSearchElement['open'];
      /** The text currently in the input. */
      inputValue?: UndPowerSearchElement['inputValue'];
      /** The filters as query text (for example `status:open "road repair"`). Setting it parses the text with the current `fields`; invalid terms are dropped. */
      value?: UndPowerSearchElement['value'];
      readonly?: boolean;
      'no-clear'?: boolean;
      'content-field'?: UndPowerSearchElement['contentField'];
      'max-results'?: UndPowerSearchElement['maxResults'];
      'result-count'?: UndPowerSearchElement['resultCount'];
      'edit-mode'?: UndPowerSearchElement['editMode'];
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-change'?: (event: CustomEvent<unknown>) => void;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
    };
    'und-progress': Omit<SvelteHTMLAttributes<UndProgressElement>, 'value' | 'max' | 'variant' | 'tone' | 'size' | 'label' | 'valueText' | 'value-text' | 'showLabel' | 'show-label' | 'showValue' | 'show-value' | 'disabled'> & {
      /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
      value?: UndProgressElement['value'];
      /** Value at completion. */
      max?: UndProgressElement['max'];
      /** A horizontal bar or a ring. */
      variant?: UndProgressElement['variant'];
      /** Color intent of the indicator (`neutral` is the secondary text colour). */
      tone?: UndProgressElement['tone'];
      /** Thickness (linear) or diameter (circular). */
      size?: UndProgressElement['size'];
      /** Accessible name, such as "Uploading photo". Required. */
      label?: UndProgressElement['label'];
      /** Overrides the spoken value, such as "3 of 10 files". */
      valueText?: UndProgressElement['valueText'];
      /** Shows the label above the bar. */
      showLabel?: UndProgressElement['showLabel'];
      /** Shows the value text above the bar, at the inline end (not when indeterminate). */
      showValue?: UndProgressElement['showValue'];
      /** Dims the bar and its text, for a cancelled or paused task. */
      disabled?: UndProgressElement['disabled'];
      'value-text'?: UndProgressElement['valueText'];
      'show-label'?: boolean;
      'show-value'?: boolean;
    };
    'und-radio': Omit<SvelteHTMLAttributes<UndRadioElement>, 'value' | 'label' | 'description' | 'checked' | 'disabled'> & {
      /** Value submitted, and the group's `value`, when this option is checked. */
      value?: UndRadioElement['value'];
      /** Visible label text (or pass the label as children). */
      label?: UndRadioElement['label'];
      /** Help text under the option label. */
      description?: UndRadioElement['description'];
      /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
      checked?: UndRadioElement['checked'];
      /** Disables this option only. */
      disabled?: UndRadioElement['disabled'];
    };
    'und-radio-group': Omit<SvelteHTMLAttributes<UndRadioGroupElement>, 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled' | 'orientation'> & {
      /** Visible group label (referenced by `aria-labelledby`). */
      label?: UndRadioGroupElement['label'];
      /** Help text for the group, referenced by `aria-describedby`. */
      description?: UndRadioGroupElement['description'];
      /** Error message for the group. Setting it marks the group invalid. */
      error?: UndRadioGroupElement['error'];
      /** Value of the checked option (`''` when none is checked). */
      value?: UndRadioGroupElement['value'];
      /** Value checked after a form reset (defaults to the initial value). */
      defaultValue?: UndRadioGroupElement['defaultValue'];
      /** Name shared by the options and submitted with the form data. */
      name?: UndRadioGroupElement['name'];
      /** Requires a choice before the form submits. */
      required?: UndRadioGroupElement['required'];
      /** Disables every option. */
      disabled?: UndRadioGroupElement['disabled'];
      /** Layout of the options. Arrow keys work in both directions either way. */
      orientation?: UndRadioGroupElement['orientation'];
      'default-value'?: UndRadioGroupElement['defaultValue'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-radio-list': Omit<SvelteHTMLAttributes<UndRadioListElement>, 'dividers' | 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled' | 'orientation'> & {
      /** Draws a hairline between rows. */
      dividers?: UndRadioListElement['dividers'];
      /** Visible group label (referenced by `aria-labelledby`). */
      label?: UndRadioListElement['label'];
      /** Help text for the group, referenced by `aria-describedby`. */
      description?: UndRadioListElement['description'];
      /** Error message for the group. Setting it marks the group invalid. */
      error?: UndRadioListElement['error'];
      /** Value of the checked option (`''` when none is checked). */
      value?: UndRadioListElement['value'];
      /** Value checked after a form reset (defaults to the initial value). */
      defaultValue?: UndRadioListElement['defaultValue'];
      /** Name shared by the options and submitted with the form data. */
      name?: UndRadioListElement['name'];
      /** Requires a choice before the form submits. */
      required?: UndRadioListElement['required'];
      /** Disables every option. */
      disabled?: UndRadioListElement['disabled'];
      /** Layout of the options. Arrow keys work in both directions either way. */
      orientation?: UndRadioListElement['orientation'];
      'default-value'?: UndRadioListElement['defaultValue'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-resize-handle': Omit<SvelteHTMLAttributes<UndResizeHandleElement>, 'orientation' | 'value' | 'min' | 'max' | 'step' | 'collapsible' | 'collapsed' | 'for' | 'reverse' | 'hoverPill' | 'hover-pill' | 'label'> & {
      /** `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height. */
      orientation?: UndResizeHandleElement['orientation'];
      /** Size of the resized element as a percentage of its container. Unset: measured from the layout. */
      value?: UndResizeHandleElement['value'];
      /** Smallest size, in percent. */
      min?: UndResizeHandleElement['min'];
      /** Largest size, in percent. */
      max?: UndResizeHandleElement['max'];
      /** Percent moved by one arrow key press. */
      step?: UndResizeHandleElement['step'];
      /** Lets Enter collapse the element to nothing and restore it. */
      collapsible?: UndResizeHandleElement['collapsible'];
      /** The element is collapsed (size zero). */
      collapsed?: UndResizeHandleElement['collapsed'];
      /** Id of the element to resize. Default: the previous sibling (the next one with `reverse`; with `for`, add `reverse` when the named element comes after the handle). */
      for?: UndResizeHandleElement['for'];
      /** The element to resize sits after the handle (an end panel), so dragging toward it shrinks it. */
      reverse?: UndResizeHandleElement['reverse'];
      /** Shows the grab pill only on hover, keyboard focus and drag instead of at rest. */
      hoverPill?: UndResizeHandleElement['hoverPill'];
      /** Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins. */
      label?: UndResizeHandleElement['label'];
      'hover-pill'?: boolean;
      'onund-resize'?: (event: CustomEvent<unknown>) => void;
    };
    'und-scroll-area': Omit<SvelteHTMLAttributes<UndScrollAreaElement>, 'orientation' | 'label'> & {
      /** Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`). */
      orientation?: UndScrollAreaElement['orientation'];
      /** Accessible name. With it, an overflowing area is exposed as a region landmark. */
      label?: UndScrollAreaElement['label'];
    };
    'und-section': Omit<SvelteHTMLAttributes<UndSectionElement>, 'label' | 'padding' | 'paddingInline' | 'padding-inline' | 'paddingBlock' | 'padding-block' | 'paddingInlineStart' | 'padding-inline-start' | 'paddingInlineEnd' | 'padding-inline-end' | 'paddingBlockStart' | 'padding-block-start' | 'paddingBlockEnd' | 'padding-block-end' | 'variant' | 'tone' | 'dividers'> & {
      /** Accessible name of the region. Takes precedence over the heading text. */
      label?: UndSectionElement['label'];
      /** Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `5` (20 px). */
      padding?: UndSectionElement['padding'];
      /** Inline (start and end) padding, a space step. Wins over `padding`. */
      paddingInline?: UndSectionElement['paddingInline'];
      /** Block (top and bottom) padding, a space step. Wins over `padding`. */
      paddingBlock?: UndSectionElement['paddingBlock'];
      /** Inline-start padding, a space step. Wins over `padding-inline`. */
      paddingInlineStart?: UndSectionElement['paddingInlineStart'];
      /** Inline-end padding, a space step. Wins over `padding-inline`. */
      paddingInlineEnd?: UndSectionElement['paddingInlineEnd'];
      /** Block-start padding, a space step. Wins over `padding-block`. */
      paddingBlockStart?: UndSectionElement['paddingBlockStart'];
      /** Block-end padding, a space step. Wins over `padding-block`. */
      paddingBlockEnd?: UndSectionElement['paddingBlockEnd'];
      /** Background: `section` (default, the surface colour), `transparent` or `muted`. */
      variant?: UndSectionElement['variant'];
      /** Legacy background, wins over `variant`: `default` (none) or `subtle`. */
      tone?: UndSectionElement['tone'];
      /** Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`. */
      dividers?: UndSectionElement['dividers'];
      'padding-inline'?: UndSectionElement['paddingInline'];
      'padding-block'?: UndSectionElement['paddingBlock'];
      'padding-inline-start'?: UndSectionElement['paddingInlineStart'];
      'padding-inline-end'?: UndSectionElement['paddingInlineEnd'];
      'padding-block-start'?: UndSectionElement['paddingBlockStart'];
      'padding-block-end'?: UndSectionElement['paddingBlockEnd'];
    };
    'und-segmented-control': Omit<SvelteHTMLAttributes<UndSegmentedControlElement>, 'orientation' | 'size' | 'layout' | 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled'> & {
      /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
      orientation?: UndSegmentedControlElement['orientation'];
      /** `md` (default) or `sm` (20px segments, 12px text). */
      size?: UndSegmentedControlElement['size'];
      /** `hug` (default) sizes segments to their content; `fill` stretches the control to its container and shares the width equally. */
      layout?: UndSegmentedControlElement['layout'];
      /** Visible group label (referenced by `aria-labelledby`). */
      label?: UndSegmentedControlElement['label'];
      /** Help text for the group, referenced by `aria-describedby`. */
      description?: UndSegmentedControlElement['description'];
      /** Error message for the group. Setting it marks the group invalid. */
      error?: UndSegmentedControlElement['error'];
      /** Value of the checked option (`''` when none is checked). */
      value?: UndSegmentedControlElement['value'];
      /** Value checked after a form reset (defaults to the initial value). */
      defaultValue?: UndSegmentedControlElement['defaultValue'];
      /** Name shared by the options and submitted with the form data. */
      name?: UndSegmentedControlElement['name'];
      /** Requires a choice before the form submits. */
      required?: UndSegmentedControlElement['required'];
      /** Disables every option. */
      disabled?: UndSegmentedControlElement['disabled'];
      'default-value'?: UndSegmentedControlElement['defaultValue'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-segmented-control-item': Omit<SvelteHTMLAttributes<UndSegmentedControlItemElement>, 'labelHidden' | 'label-hidden' | 'value' | 'label' | 'description' | 'checked' | 'disabled'> & {
      /** Shows only the icon; the label still names the segment for assistive technology. */
      labelHidden?: UndSegmentedControlItemElement['labelHidden'];
      /** Value submitted, and the group's `value`, when this option is checked. */
      value?: UndSegmentedControlItemElement['value'];
      /** Visible label text (or pass the label as children). */
      label?: UndSegmentedControlItemElement['label'];
      /** Help text under the option label. */
      description?: UndSegmentedControlItemElement['description'];
      /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
      checked?: UndSegmentedControlItemElement['checked'];
      /** Disables this option only. */
      disabled?: UndSegmentedControlItemElement['disabled'];
      'label-hidden'?: boolean;
    };
    'und-select': Omit<SvelteHTMLAttributes<UndSelectElement>, 'presentation' | 'variant' | 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'clearable' | 'clearLabel' | 'clear-label' | 'valueLayout' | 'value-layout' | 'mode' | 'size' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'disabled' | 'required' | 'open' | 'value'> & {
      /** Where the custom listbox opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
      presentation?: UndSelectElement['presentation'];
      /** Look of the custom trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
      variant?: UndSelectElement['variant'];
      /** Hides the label (and description) visually; the label stays the accessible name. */
      labelHidden?: UndSelectElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndSelectElement['optional'];
      /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
      status?: UndSelectElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndSelectElement['statusMessage'];
      /** Where the status or error message sits: `attached` (default, tucked under the trigger), `detached`, or `tooltip` (only the icon; the status message is its tooltip and part of the trigger's description). */
      statusVariant?: UndSelectElement['statusVariant'];
      /** Shows a clear button while a non-empty option is selected (custom mode). Clearing selects the option with an empty value, or none. */
      clearable?: UndSelectElement['clearable'];
      /** Accessible name of the clear button. */
      clearLabel?: UndSelectElement['clearLabel'];
      /** How the custom trigger shows an option with a `data-description`: `label` (default, the label only), `inline` (label and description on one line) or `stacked` (the description on a second line). */
      valueLayout?: UndSelectElement['valueLayout'];
      /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
      mode?: UndSelectElement['mode'];
      /** Size of the control. */
      size?: UndSelectElement['size'];
      /** Visible label text, shown above the select as on `und-text-field`. It is also the accessible name; a `<label for>` on the inner select, `aria-labelledby` or `aria-label` works too. */
      label?: UndSelectElement['label'];
      /** Help text under the label, announced as the select's description. */
      description?: UndSelectElement['description'];
      /** Error message. Marks the select invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
      error?: UndSelectElement['error'];
      /** Text shown in the custom trigger while the value is empty. */
      placeholder?: UndSelectElement['placeholder'];
      /** Form field name in custom mode. Defaults to the inner select's `name`. */
      name?: UndSelectElement['name'];
      /** Disables the control. */
      disabled?: UndSelectElement['disabled'];
      /** Requires a non-empty value (the inner select's `required` also counts). */
      required?: UndSelectElement['required'];
      /** Whether the custom listbox is open. */
      open?: UndSelectElement['open'];
      /** The current value: the `value` of the selected option. */
      value?: UndSelectElement['value'];
      'label-hidden'?: boolean;
      'status-message'?: UndSelectElement['statusMessage'];
      'status-variant'?: UndSelectElement['statusVariant'];
      'clear-label'?: UndSelectElement['clearLabel'];
      'value-layout'?: UndSelectElement['valueLayout'];
      'onchange'?: (event: Event) => void;
      'oninput'?: (event: Event) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-selectable-card': Omit<SvelteHTMLAttributes<UndSelectableCardElement>, 'elevation' | 'color' | 'type' | 'hideIndicator' | 'hide-indicator' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top. */
      elevation?: UndSelectableCardElement['elevation'];
      /** Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour. */
      color?: UndSelectableCardElement['color'];
      /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
      type?: UndSelectableCardElement['type'];
      /** Hides the check circle or box: the selected ring alone shows the state. The native input stays for keyboard, forms and assistive technology. */
      hideIndicator?: UndSelectableCardElement['hideIndicator'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSelectableCardElement['checked'];
      /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndSelectableCardElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndSelectableCardElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSelectableCardElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSelectableCardElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSelectableCardElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSelectableCardElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndSelectableCardElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSelectableCardElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSelectableCardElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndSelectableCardElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndSelectableCardElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndSelectableCardElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndSelectableCardElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndSelectableCardElement['labelTooltip'];
      'hide-indicator'?: boolean;
      'default-checked'?: UndSelectableCardElement['defaultChecked'];
      'status-message'?: UndSelectableCardElement['statusMessage'];
      'status-variant'?: UndSelectableCardElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndSelectableCardElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-selectable-card-group': Omit<SvelteHTMLAttributes<UndSelectableCardGroupElement>, 'label' | 'description' | 'error' | 'name' | 'type' | 'orientation' | 'disabled' | 'required' | 'labelHidden' | 'label-hidden' | 'initialValue' | 'value'> & {
      /** Visible group label; names the group. */
      label?: UndSelectableCardGroupElement['label'];
      /** Hint under the label, referenced by `aria-describedby`. */
      description?: UndSelectableCardGroupElement['description'];
      /** Error message under the cards; marks every card's input invalid. */
      error?: UndSelectableCardGroupElement['error'];
      /** Form name given to every card's input (a generated one when unset). */
      name?: UndSelectableCardGroupElement['name'];
      /** `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics. */
      type?: UndSelectableCardGroupElement['type'];
      /** `horizontal` (default): cards in a wrapping row. `vertical`: one column. */
      orientation?: UndSelectableCardGroupElement['orientation'];
      /** Disables every card. */
      disabled?: UndSelectableCardGroupElement['disabled'];
      /** Shows the "Required" marker after the label. */
      required?: UndSelectableCardGroupElement['required'];
      /** Hides the label and description visually (they still name the group). */
      labelHidden?: UndSelectableCardGroupElement['labelHidden'];
      /** Initial choice: the `value` of the card to check (comma-separated for `multiple`). Read the live selection with the `value` property. */
      initialValue?: UndSelectableCardGroupElement['initialValue'];
      /** The chosen value (`single`, `''` when none) or values (`multiple`). */
      value?: UndSelectableCardGroupElement['value'] | UndSelectableCardGroupElement['initialValue'];
      'label-hidden'?: boolean;
      'onchange'?: (event: Event) => void;
    };
    'und-side-nav': Omit<SvelteHTMLAttributes<UndSideNavElement>, 'inDrawer' | 'in-drawer' | 'label' | 'collapsed' | 'collapsible' | 'collapseLabel' | 'collapse-label' | 'expandLabel' | 'expand-label'> & {
      /** Set by `und-app-shell` while the nav is shown in its narrow-layout drawer: the nav fills the panel and its `title` heading moves to the drawer header. */
      inDrawer?: UndSideNavElement['inDrawer'];
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndSideNavElement['label'];
      /** Collapsed to an icon rail. */
      collapsed?: UndSideNavElement['collapsed'];
      /** Shows the button that collapses and expands the nav. */
      collapsible?: UndSideNavElement['collapsible'];
      /** Name of the collapse button while the nav is expanded. */
      collapseLabel?: UndSideNavElement['collapseLabel'];
      /** Name of the collapse button while the nav is collapsed. */
      expandLabel?: UndSideNavElement['expandLabel'];
      'in-drawer'?: boolean;
      'collapse-label'?: UndSideNavElement['collapseLabel'];
      'expand-label'?: UndSideNavElement['expandLabel'];
      'onund-collapse-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-side-nav-heading': Omit<SvelteHTMLAttributes<UndSideNavHeadingElement>, 'subheading' | 'menuLabel' | 'menu-label' | 'rail' | 'variant'> & {
      /** Smaller text under a `title` heading (an account name, a plan). */
      subheading?: UndSideNavHeadingElement['subheading'];
      /** Accessible name of the chevron button that opens the `menu` slot. */
      menuLabel?: UndSideNavHeadingElement['menuLabel'];
      /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
      rail?: UndSideNavHeadingElement['rail'];
      /** `group` (default) is a small group label; `title` is the app heading. */
      variant?: UndSideNavHeadingElement['variant'];
      'menu-label'?: UndSideNavHeadingElement['menuLabel'];
    };
    'und-side-nav-item': Omit<SvelteHTMLAttributes<UndSideNavItemElement>, 'href' | 'current' | 'disabled' | 'label' | 'target' | 'rail'> & {
      /** Link target. Without it the item renders as a button. */
      href?: UndSideNavItemElement['href'];
      /** Marks the item as the current page (`aria-current="page"`). */
      current?: UndSideNavItemElement['current'];
      /** Disables the item. */
      disabled?: UndSideNavItemElement['disabled'];
      /** Accessible name when it differs from the text content (icon-only items). */
      label?: UndSideNavItemElement['label'];
      /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
      target?: UndSideNavItemElement['target'];
      /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
      rail?: UndSideNavItemElement['rail'];
    };
    'und-side-nav-section': Omit<SvelteHTMLAttributes<UndSideNavSectionElement>, 'label' | 'expanded' | 'rail'> & {
      /** The text of the section button. */
      label?: UndSideNavSectionElement['label'];
      /** Whether the nested items are shown. */
      expanded?: UndSideNavSectionElement['expanded'];
      /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
      rail?: UndSideNavSectionElement['rail'];
      'onund-toggle'?: (event: CustomEvent<unknown>) => void;
    };
    'und-skeleton': Omit<SvelteHTMLAttributes<UndSkeletonElement>, 'shape' | 'lines' | 'radius' | 'effect' | 'index'> & {
      /** Placeholder shape. */
      shape?: UndSkeletonElement['shape'];
      /** Number of text lines (`text` shape). The last of several lines is shorter. */
      lines?: UndSkeletonElement['lines'];
      /** Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px (the default), `rounded` a pill. A circle stays round. */
      radius?: UndSkeletonElement['radius'];
      /** Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or `none`. */
      effect?: UndSkeletonElement['effect'];
      /** Position in a group of skeletons; each step delays the fade by 100ms so the group fades in a wave. */
      index?: UndSkeletonElement['index'];
    };
    'und-slider': Omit<SvelteHTMLAttributes<UndSliderElement>, 'valueDisplay' | 'value-display' | 'unit' | 'marks' | 'value' | 'valueEnd' | 'value-end' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'range' | 'startLabel' | 'start-label' | 'endLabel' | 'end-label' | 'formatOptions' | 'valueText' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** `text` shows the formatted value after the track (`none`, the default, shows nothing). */
      valueDisplay?: UndSliderElement['valueDisplay'];
      /** Unit for the shown and announced value, as an `Intl.NumberFormat` unit (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set. */
      unit?: UndSliderElement['unit'];
      /** Tick marks along the track: comma-separated values, each optionally `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`). */
      marks?: UndSliderElement['marks'];
      /** The value (single mode) or the start of the range (range mode). */
      value?: UndSliderElement['value'];
      /** The end of the range (range mode). Defaults to `max`. */
      valueEnd?: UndSliderElement['valueEnd'];
      /** Smallest value. */
      min?: UndSliderElement['min'];
      /** Largest value. */
      max?: UndSliderElement['max'];
      /** Granularity of the value (arrow keys move one step). */
      step?: UndSliderElement['step'];
      /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
      largeStep?: UndSliderElement['largeStep'];
      /** Two thumbs: `value` is the start and `value-end` the end of the range. */
      range?: UndSliderElement['range'];
      /** Accessible name suffix of the start thumb in range mode. */
      startLabel?: UndSliderElement['startLabel'];
      /** Accessible name suffix of the end thumb in range mode. */
      endLabel?: UndSliderElement['endLabel'];
      /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
      formatOptions?: UndSliderElement['formatOptions'];
      /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
      valueText?: UndSliderElement['valueText'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSliderElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSliderElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSliderElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSliderElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndSliderElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSliderElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSliderElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndSliderElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndSliderElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndSliderElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndSliderElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndSliderElement['labelTooltip'];
      'value-display'?: UndSliderElement['valueDisplay'];
      'value-end'?: UndSliderElement['valueEnd'];
      'large-step'?: UndSliderElement['largeStep'];
      'start-label'?: UndSliderElement['startLabel'];
      'end-label'?: UndSliderElement['endLabel'];
      'status-message'?: UndSliderElement['statusMessage'];
      'status-variant'?: UndSliderElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndSliderElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-snap-paging': Omit<SvelteHTMLAttributes<UndSnapPagingElement>, 'pages' | 'label'> & {
      /** What one flick moves: `view` lands on the item start nearest one viewport on; `item` moves one item. */
      pages?: UndSnapPagingElement['pages'];
      /** Accessible name of the scrolling row. */
      label?: UndSnapPagingElement['label'];
      'onund-page-change'?: (event: CustomEvent<{ page: number; pages: number }>) => void;
    };
    'und-spinner': Omit<SvelteHTMLAttributes<UndSpinnerElement>, 'size' | 'shade' | 'label' | 'decorative' | 'showLabel' | 'show-label'> & {
      /** Size of the spinner. */
      size?: UndSpinnerElement['size'];
      /** Colour: `default` (accent), `subtle` (secondary text colour), `on-media` (white, for dark or photo backgrounds) or `inherit` (the current text colour, such as inside a button). */
      shade?: UndSpinnerElement['shade'];
      /** Accessible name. Localize it. */
      label?: UndSpinnerElement['label'];
      /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
      decorative?: UndSpinnerElement['decorative'];
      /** Shows the `label` text under the ring. Rich content (a title and a hint) can be slotted instead; the `label` attribute stays the spoken name. */
      showLabel?: UndSpinnerElement['showLabel'];
      'show-label'?: boolean;
    };
    'und-stack': Omit<SvelteHTMLAttributes<UndStackElement>, 'direction' | 'gap' | 'alignItems' | 'align-items' | 'justifyContent' | 'justify-content' | 'hAlign' | 'h-align' | 'vAlign' | 'v-align' | 'wrap' | 'inline' | 'scrollable' | 'padding' | 'paddingInline' | 'padding-inline' | 'paddingBlock' | 'padding-block' | 'paddingInlineStart' | 'padding-inline-start' | 'paddingInlineEnd' | 'padding-inline-end' | 'paddingBlockStart' | 'padding-block-start' | 'paddingBlockEnd' | 'padding-block-end'> & {
      /** Main axis: `column` (default) or `vertical`, `row` or `horizontal`. */
      direction?: UndStackElement['direction'];
      /** Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
      gap?: UndStackElement['gap'];
      /** Cross-axis alignment. */
      alignItems?: UndStackElement['alignItems'];
      /** Main-axis distribution. */
      justifyContent?: UndStackElement['justifyContent'];
      /** Horizontal alignment whatever the direction: the main axis of a row (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross axis of a column (`start`, `center`, `end`, `stretch`). Wins over `align-items` and `justify-content`. */
      hAlign?: UndStackElement['hAlign'];
      /** Vertical alignment whatever the direction: the cross axis of a row (`start`, `center`, `end`, `stretch`), the main axis of a column (`start`, `center`, `end`, `between`, `around`, `evenly`). */
      vAlign?: UndStackElement['vAlign'];
      /** Lets items wrap onto further lines. A bare attribute wraps; the values `wrap`, `wrap-reverse` and `nowrap` are accepted too. */
      wrap?: UndStackElement['wrap'];
      /** Shrinks to its content instead of filling the line. */
      inline?: UndStackElement['inline'];
      /** Scrolls its own overflow (`overflow: auto`). Give it a size, and an `aria-label` plus `tabindex="0"` when the content has nothing focusable. */
      scrollable?: UndStackElement['scrollable'];
      /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). */
      padding?: UndStackElement['padding'];
      /** Inline (start and end) padding, a space step. Wins over `padding`. */
      paddingInline?: UndStackElement['paddingInline'];
      /** Block (top and bottom) padding, a space step. Wins over `padding`. */
      paddingBlock?: UndStackElement['paddingBlock'];
      /** Inline-start padding, a space step. Wins over `padding-inline`. */
      paddingInlineStart?: UndStackElement['paddingInlineStart'];
      /** Inline-end padding, a space step. Wins over `padding-inline`. */
      paddingInlineEnd?: UndStackElement['paddingInlineEnd'];
      /** Block-start padding, a space step. Wins over `padding-block`. */
      paddingBlockStart?: UndStackElement['paddingBlockStart'];
      /** Block-end padding, a space step. Wins over `padding-block`. */
      paddingBlockEnd?: UndStackElement['paddingBlockEnd'];
      'align-items'?: UndStackElement['alignItems'];
      'justify-content'?: UndStackElement['justifyContent'];
      'h-align'?: UndStackElement['hAlign'];
      'v-align'?: UndStackElement['vAlign'];
      'padding-inline'?: UndStackElement['paddingInline'];
      'padding-block'?: UndStackElement['paddingBlock'];
      'padding-inline-start'?: UndStackElement['paddingInlineStart'];
      'padding-inline-end'?: UndStackElement['paddingInlineEnd'];
      'padding-block-start'?: UndStackElement['paddingBlockStart'];
      'padding-block-end'?: UndStackElement['paddingBlockEnd'];
    };
    'und-status-dot': Omit<SvelteHTMLAttributes<UndStatusDotElement>, 'tone' | 'label' | 'shape' | 'pulse'> & {
      /** Color intent and shape. */
      tone?: UndStatusDotElement['tone'];
      /** Accessible name of a dot that has no visible text ("Online"). Ignored when the element has text. */
      label?: UndStatusDotElement['label'];
      /** `auto` draws a different shape per tone; `dot` a round dot for every tone (only next to visible text). */
      shape?: UndStatusDotElement['shape'];
      /** Pulses the dot to show ongoing activity (still under reduced motion). */
      pulse?: UndStatusDotElement['pulse'];
    };
    'und-step': Omit<SvelteHTMLAttributes<UndStepElement>, 'label' | 'description' | 'status' | 'indicator' | 'optional' | 'optionalLabel' | 'optional-label' | 'state' | 'orientation' | 'onTrack' | 'on-track' | 'index' | 'total' | 'clickable'> & {
      /** Visible label (or pass the label as children). */
      label?: UndStepElement['label'];
      /** Supporting text under the label. */
      description?: UndStepElement['description'];
      /** Flags the step: `error` (red cross), `success` (green check) or `accent` (current-step mark). Otherwise the stepper derives the look from `current`. */
      status?: UndStepElement['status'];
      /** The indicator: `auto` (check, current mark or number), `number`, or `none`. Put an icon in `slot="indicator"` for a custom one. */
      indicator?: UndStepElement['indicator'];
      /** Marks the step as optional and shows `optional-label` next to the label. */
      optional?: UndStepElement['optional'];
      /** Text shown next to the label of an optional step. */
      optionalLabel?: UndStepElement['optionalLabel'];
      /** The step's state, managed by `und-stepper`. */
      state?: UndStepElement['state'];
      /** Layout, managed by `und-stepper`. */
      orientation?: UndStepElement['orientation'];
      onTrack?: UndStepElement['onTrack'];
      index?: UndStepElement['index'];
      total?: UndStepElement['total'];
      clickable?: UndStepElement['clickable'];
      'optional-label'?: UndStepElement['optionalLabel'];
      'on-track'?: boolean;
    };
    'und-stepper': Omit<SvelteHTMLAttributes<UndStepperElement>, 'indicatorPosition' | 'indicator-position' | 'minimumStepWidth' | 'minimum-step-width' | 'collapsed' | 'current' | 'orientation' | 'label' | 'clickable' | 'nonLinear' | 'non-linear'> & {
      /** Where the indicator sits: `inline` (default, a rail above or beside each step) or `on-track` (indicators joined by a connector line). */
      indicatorPosition?: UndStepperElement['indicatorPosition'];
      /** Horizontal only: when the steps would each get less than this width (px), the stepper collapses to the current step with previous and next buttons. */
      minimumStepWidth?: UndStepperElement['minimumStepWidth'];
      /** Set while the horizontal stepper is collapsed to the current step. */
      collapsed?: UndStepperElement['collapsed'];
      /** Zero-based position of the current step. A value past the last step marks every step completed. */
      current?: UndStepperElement['current'];
      /** Layout of the steps. */
      orientation?: UndStepperElement['orientation'];
      /** Accessible name of the list (`aria-label`), for example "Checkout progress". */
      label?: UndStepperElement['label'];
      /** Makes the steps the user can go to buttons. */
      clickable?: UndStepperElement['clickable'];
      /** With `clickable`, lets the user go to any step, not only completed ones. */
      nonLinear?: UndStepperElement['nonLinear'];
      'indicator-position'?: UndStepperElement['indicatorPosition'];
      'minimum-step-width'?: UndStepperElement['minimumStepWidth'];
      'non-linear'?: boolean;
      'onund-step-select'?: (event: CustomEvent<unknown>) => void;
    };
    'und-swipe': Omit<SvelteHTMLAttributes<UndSwipeElement>, 'behavior' | 'open' | 'disabled'> & {
      /** What a swipe does: `reveal` rests the row open with every action a real button; `commit` runs the outermost action when the swipe goes far enough. */
      behavior?: UndSwipeElement['behavior'];
      /** The side currently open (`leading` or `trailing`), if any. Set it to open a side from code, or remove it to close. */
      open?: UndSwipeElement['open'];
      /** Turns the gesture off. The actions stay in the DOM. */
      disabled?: UndSwipeElement['disabled'];
      'onund-swipe-change'?: (event: CustomEvent<unknown>) => void;
      'onund-swipe-action'?: (event: CustomEvent<unknown>) => void;
    };
    'und-swipe-action': Omit<SvelteHTMLAttributes<UndSwipeActionElement>, 'variant' | 'disabled' | 'label'> & {
      /** Color: `accent`, `neutral`, `danger`, `success` or `warning`. */
      variant?: UndSwipeActionElement['variant'];
      /** Disables the action. */
      disabled?: UndSwipeActionElement['disabled'];
      /** Accessible name when the visible label is an icon only. */
      label?: UndSwipeActionElement['label'];
    };
    'und-switch': Omit<SvelteHTMLAttributes<UndSwitchElement>, 'labelPosition' | 'label-position' | 'labelSpacing' | 'label-spacing' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Which side of the switch the label sits on: `end` (default) or `start`. */
      labelPosition?: UndSwitchElement['labelPosition'];
      /** `hug` (default) keeps the label next to the switch; `spread` pushes the label and the switch to opposite ends of the row (settings lists). */
      labelSpacing?: UndSwitchElement['labelSpacing'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSwitchElement['checked'];
      /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndSwitchElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndSwitchElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSwitchElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSwitchElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSwitchElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSwitchElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndSwitchElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSwitchElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSwitchElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndSwitchElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndSwitchElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndSwitchElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndSwitchElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndSwitchElement['labelTooltip'];
      'label-position'?: UndSwitchElement['labelPosition'];
      'label-spacing'?: UndSwitchElement['labelSpacing'];
      'default-checked'?: UndSwitchElement['defaultChecked'];
      'status-message'?: UndSwitchElement['statusMessage'];
      'status-variant'?: UndSwitchElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndSwitchElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-tab': Omit<SvelteHTMLAttributes<UndTabElement>, 'menu' | 'label' | 'value' | 'disabled' | 'selected' | 'selectedLabel' | 'pattern' | 'boldText'> & {
      /** Makes the tab a menu button: `und-menu-item` children with `slot="menu"` become its options. The tab is selected while the tabs' `value` is one of the item values, and then shows that item's label. */
      menu?: UndTabElement['menu'];
      /** Label of a `menu` tab while none of its items is selected. */
      label?: UndTabElement['label'];
      /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
      value?: UndTabElement['value'];
      /** Disables the tab. Arrow keys skip it and it cannot be selected. */
      disabled?: UndTabElement['disabled'];
      /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
      selected?: UndTabElement['selected'];
      selectedLabel?: UndTabElement['selectedLabel'];
      pattern?: UndTabElement['pattern'];
      boldText?: UndTabElement['boldText'];
    };
    'und-tab-menu': Omit<SvelteHTMLAttributes<UndTabMenuElement>, 'label' | 'orientation' | 'divider'> & {
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndTabMenuElement['label'];
      /** Layout of the links. */
      orientation?: UndTabMenuElement['orientation'];
      /** Draws a rail under horizontal links (vertical links always have one). */
      divider?: UndTabMenuElement['divider'];
    };
    'und-tab-panel': Omit<SvelteHTMLAttributes<UndTabPanelElement>, 'value'> & {
      /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
      value?: UndTabPanelElement['value'];
    };
    'und-table': Omit<SvelteHTMLAttributes<UndTableElement>, 'label' | 'density' | 'striped' | 'hoverable' | 'columnDividers' | 'column-dividers' | 'stickyHeader' | 'sticky-header' | 'bare' | 'framed' | 'stickyFirstColumn' | 'sticky-first-column' | 'resizable' | 'hiddenColumns' | 'hidden-columns' | 'selectionBarHidden' | 'selection-bar-hidden' | 'selectionMessage' | 'selection-message' | 'resizeLabel' | 'resize-label' | 'sortMessage' | 'sort-message' | 'ascendingLabel' | 'ascending-label' | 'descendingLabel' | 'descending-label'> & {
      /** Accessible name of the scroll region. Defaults to the caption text. */
      label?: UndTableElement['label'];
      /** Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the default) and `spacious` (12/16 px). */
      density?: UndTableElement['density'];
      /** Shades every other body row. */
      striped?: UndTableElement['striped'];
      /** Tints the body row under the pointer. */
      hoverable?: UndTableElement['hoverable'];
      /** Draws a divider between columns. */
      columnDividers?: UndTableElement['columnDividers'];
      /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
      stickyHeader?: UndTableElement['stickyHeader'];
      /** Keeps the table without a card even when `framed` is set (the default look since 0.5). */
      bare?: UndTableElement['bare'];
      /** Draws a rounded card (border, radius, surface) around the table. Off by default: the table sits on its container. */
      framed?: UndTableElement['framed'];
      /** Keeps the first column visible while the region scrolls horizontally. */
      stickyFirstColumn?: UndTableElement['stickyFirstColumn'];
      /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
      resizable?: UndTableElement['resizable'];
      /** Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless. */
      hiddenColumns?: UndTableElement['hiddenColumns'];
      /** Hides the built-in selection bar, for a table whose bulk actions live in your own toolbar. Rows still get `data-selected` and the count is still announced. */
      selectionBarHidden?: UndTableElement['selectionBarHidden'];
      /** Text of the selected-count status; `{count}` is replaced. */
      selectionMessage?: UndTableElement['selectionMessage'];
      /** Accessible name of a resize handle; `{column}` is replaced by the header text. */
      resizeLabel?: UndTableElement['resizeLabel'];
      /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
      sortMessage?: UndTableElement['sortMessage'];
      /** Word used for `{direction}` when sorting ascending. */
      ascendingLabel?: UndTableElement['ascendingLabel'];
      /** Word used for `{direction}` when sorting descending. */
      descendingLabel?: UndTableElement['descendingLabel'];
      'column-dividers'?: boolean;
      'sticky-header'?: boolean;
      'sticky-first-column'?: boolean;
      'hidden-columns'?: UndTableElement['hiddenColumns'];
      'selection-bar-hidden'?: boolean;
      'selection-message'?: UndTableElement['selectionMessage'];
      'resize-label'?: UndTableElement['resizeLabel'];
      'sort-message'?: UndTableElement['sortMessage'];
      'ascending-label'?: UndTableElement['ascendingLabel'];
      'descending-label'?: UndTableElement['descendingLabel'];
      'onund-sort'?: (event: CustomEvent<unknown>) => void;
      'onund-selection-change'?: (event: CustomEvent<unknown>) => void;
      'onund-column-resize'?: (event: CustomEvent<unknown>) => void;
      'onund-expand-change'?: (event: CustomEvent<unknown>) => void;
      'onund-columns-change'?: (event: CustomEvent<{ hidden: number[] }>) => void;
    };
    'und-tabs': Omit<SvelteHTMLAttributes<UndTabsElement>, 'pattern' | 'layout' | 'size' | 'value' | 'orientation' | 'activation' | 'label' | 'divider'> & {
      /** `nav`: a navigation landmark of buttons marked with `aria-current` (the default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs` when the element has `und-tab-panel` children, otherwise `nav`. */
      pattern?: UndTabsElement['pattern'];
      /** `hug` (default) sizes tabs to their content; `fill` shares the width equally. */
      layout?: UndTabsElement['layout'];
      /** Tab size: `md` (default) or `lg`. */
      size?: UndTabsElement['size'];
      /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
      value?: UndTabsElement['value'];
      /** Layout and arrow-key axis of the tab list. */
      orientation?: UndTabsElement['orientation'];
      /** `manual` (default) waits for Enter, Space or a click; `automatic` selects a tab as soon as it receives focus (the behaviour before 0.5). */
      activation?: UndTabsElement['activation'];
      /** Accessible name of the tab list. The `nav` pattern defaults to "Tabs". */
      label?: UndTabsElement['label'];
      /** Draws a rail under a horizontal tab list (a vertical list always has one). */
      divider?: UndTabsElement['divider'];
      'onund-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-text': Omit<SvelteHTMLAttributes<UndTextElement>, 'size' | 'type' | 'weight' | 'tone' | 'align' | 'textWrap' | 'text-wrap' | 'strikethrough' | 'tabular' | 'lines' | 'block'> & {
      /** Type scale step. `inherit` keeps the surrounding font size and line height. */
      size?: UndTextElement['size'];
      /** Type role from the type scale; wins over `size`. `body` 14/20, `large` 17/24 semibold, `label` 14/20 medium, `supporting` 12/20, `code` 14/20 monospace, `display-1` to `display-3` 42, 35 and 29 px regular. */
      type?: UndTextElement['type'];
      /** Font weight. Unset keeps the weight of the size. */
      weight?: UndTextElement['weight'];
      /** Color intent. */
      tone?: UndTextElement['tone'];
      /** Text alignment (logical: `start`, `center`, `end`). */
      align?: UndTextElement['align'];
      /** Line wrapping. */
      textWrap?: UndTextElement['textWrap'];
      /** Draws a line through the text. */
      strikethrough?: UndTextElement['strikethrough'];
      /** Uses tabular (equal width) numbers, for figures that line up. */
      tabular?: UndTextElement['tabular'];
      /** Clamps the text to this many lines and ends it with an ellipsis (visual only; the full text stays available to assistive technology). Unset or 0 shows all of it. A clamped text is block level. */
      lines?: UndTextElement['lines'];
      /** Lays the text out as a block instead of inline. */
      block?: UndTextElement['block'];
      'text-wrap'?: UndTextElement['textWrap'];
    };
    'und-text-field': Omit<SvelteHTMLAttributes<UndTextFieldElement>, 'clearable' | 'loading' | 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Shows a clear button while the input has a value. */
      clearable?: UndTextFieldElement['clearable'];
      /** Shows a spinner at the end of the input (async validation, search). */
      loading?: UndTextFieldElement['loading'];
      /** Input type. */
      type?: UndTextFieldElement['type'];
      /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
      value?: UndTextFieldElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTextFieldElement['defaultValue'];
      /** Size of the field. */
      size?: UndTextFieldElement['size'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndTextFieldElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndTextFieldElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
      autocomplete?: UndTextFieldElement['autocomplete'];
      /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
      inputMode?: UndTextFieldElement['inputMode'];
      /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
      enterKeyHint?: UndTextFieldElement['enterKeyHint'];
      /** Minimum length (native validation). */
      minLength?: UndTextFieldElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndTextFieldElement['maxLength'];
      /** Pattern the value must match (native validation). */
      pattern?: UndTextFieldElement['pattern'];
      /** Minimum for `type="number"`. */
      min?: UndTextFieldElement['min'];
      /** Maximum for `type="number"`. */
      max?: UndTextFieldElement['max'];
      /** Step for `type="number"`. */
      step?: UndTextFieldElement['step'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextFieldElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextFieldElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextFieldElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndTextFieldElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextFieldElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextFieldElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndTextFieldElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndTextFieldElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndTextFieldElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndTextFieldElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndTextFieldElement['labelTooltip'];
      'default-value'?: UndTextFieldElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndTextFieldElement['inputMode'];
      enterkeyhint?: UndTextFieldElement['enterKeyHint'];
      minlength?: UndTextFieldElement['minLength'];
      maxlength?: UndTextFieldElement['maxLength'];
      'status-message'?: UndTextFieldElement['statusMessage'];
      'status-variant'?: UndTextFieldElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndTextFieldElement['labelTooltip'];
      'onund-clear'?: (event: CustomEvent<unknown>) => void;
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-textarea': Omit<SvelteHTMLAttributes<UndTextareaElement>, 'size' | 'showCount' | 'show-count' | 'value' | 'defaultValue' | 'default-value' | 'rows' | 'autoResize' | 'auto-resize' | 'resize' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'loading' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Size: `lg` adds block padding (`sm` and `md` look alike). */
      size?: UndTextareaElement['size'];
      /** Shows a character counter in the bottom corner. With `maxlength` it reads "12/200" and turns red at the limit. */
      showCount?: UndTextareaElement['showCount'];
      /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
      value?: UndTextareaElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTextareaElement['defaultValue'];
      /** Visible rows (the minimum while auto-resizing). */
      rows?: UndTextareaElement['rows'];
      /** Grows the field with its content (up to `--und-textarea-max-height`). */
      autoResize?: UndTextareaElement['autoResize'];
      /** Which directions the user can resize the field in. */
      resize?: UndTextareaElement['resize'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndTextareaElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndTextareaElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5). */
      autocomplete?: UndTextareaElement['autocomplete'];
      /** Minimum length (native validation). */
      minLength?: UndTextareaElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndTextareaElement['maxLength'];
      /** Shows a spinner inside the box and marks the textarea `aria-busy`. */
      loading?: UndTextareaElement['loading'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextareaElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextareaElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextareaElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextareaElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndTextareaElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextareaElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextareaElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndTextareaElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndTextareaElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndTextareaElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndTextareaElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndTextareaElement['labelTooltip'];
      'show-count'?: boolean;
      'default-value'?: UndTextareaElement['defaultValue'];
      'auto-resize'?: boolean;
      readonly?: boolean;
      minlength?: UndTextareaElement['minLength'];
      maxlength?: UndTextareaElement['maxLength'];
      'status-message'?: UndTextareaElement['statusMessage'];
      'status-variant'?: UndTextareaElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndTextareaElement['labelTooltip'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-thumbnail': Omit<SvelteHTMLAttributes<UndThumbnailElement>, 'src' | 'alt' | 'label' | 'ratio' | 'fit' | 'loading' | 'busy' | 'disabled' | 'removable' | 'showRemoveOn' | 'show-remove-on' | 'removeLabel' | 'remove-label'> & {
      /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
      src?: UndThumbnailElement['src'];
      /** Text alternative. Required; `""` marks the image decorative. */
      alt?: UndThumbnailElement['alt'];
      /** Accessible name when there is no `alt` (a placeholder or file chip, for example the file name). Shown to assistive technology only. */
      label?: UndThumbnailElement['label'];
      /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
      ratio?: UndThumbnailElement['ratio'];
      /** How the image fills the box. */
      fit?: UndThumbnailElement['fit'];
      /** Image loading strategy. */
      loading?: UndThumbnailElement['loading'];
      /** Shows that the image is uploading or loading: a spinner over the image, or a shimmer while there is no image. Sets `aria-busy` on the host. */
      busy?: UndThumbnailElement['busy'];
      /** Dims the thumbnail and makes the remove button inert. */
      disabled?: UndThumbnailElement['disabled'];
      /** Adds an overlaid remove button that fires `und-remove`. */
      removable?: UndThumbnailElement['removable'];
      /** When the remove button shows: `hover` (on hover and keyboard focus, and always on touch screens) or `always`. */
      showRemoveOn?: UndThumbnailElement['showRemoveOn'];
      /** Accessible name of the remove button (localise it, and name the file, for example "Remove beach.jpg"). */
      removeLabel?: UndThumbnailElement['removeLabel'];
      'show-remove-on'?: UndThumbnailElement['showRemoveOn'];
      'remove-label'?: UndThumbnailElement['removeLabel'];
      'onund-load'?: (event: CustomEvent<undefined>) => void;
      'onund-error'?: (event: CustomEvent<undefined>) => void;
      'onund-remove'?: (event: CustomEvent<undefined>) => void;
    };
    'und-time-input': Omit<SvelteHTMLAttributes<UndTimeInputElement>, 'clearable' | 'seconds' | 'value' | 'defaultValue' | 'default-value' | 'min' | 'max' | 'step' | 'locale' | 'hourCycle' | 'hour-cycle' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'labelHidden' | 'label-hidden' | 'labelTooltip' | 'label-tooltip'> & {
      /** Shows a clear button while the field has a value. */
      clearable?: UndTimeInputElement['clearable'];
      /** Shows and accepts seconds. The value is then `HH:MM:SS`. */
      seconds?: UndTimeInputElement['seconds'];
      /** The time, `HH:MM` (24-hour), or empty. */
      value?: UndTimeInputElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTimeInputElement['defaultValue'];
      /** Earliest allowed time, `HH:MM`. */
      min?: UndTimeInputElement['min'];
      /** Latest allowed time, `HH:MM`. */
      max?: UndTimeInputElement['max'];
      /** Minutes added or removed by the Up and Down Arrow keys. */
      step?: UndTimeInputElement['step'];
      /** BCP 47 tag for the format. Defaults to the page language. */
      locale?: UndTimeInputElement['locale'];
      /** `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it. */
      hourCycle?: UndTimeInputElement['hourCycle'];
      /** Size of the field. */
      size?: UndTimeInputElement['size'];
      /** Makes the value read-only. */
      readOnly?: UndTimeInputElement['readOnly'];
      /** Placeholder. Defaults to the format pattern, such as `hh:mm am`. */
      placeholder?: UndTimeInputElement['placeholder'];
      /** Autofill hint. Off by default. */
      autocomplete?: UndTimeInputElement['autocomplete'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTimeInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTimeInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTimeInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTimeInputElement['required'];
      /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
      optional?: UndTimeInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTimeInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTimeInputElement['name'];
      /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
      status?: UndTimeInputElement['status'];
      /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
      statusMessage?: UndTimeInputElement['statusMessage'];
      /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
      statusVariant?: UndTimeInputElement['statusVariant'];
      /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
      labelHidden?: UndTimeInputElement['labelHidden'];
      /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
      labelTooltip?: UndTimeInputElement['labelTooltip'];
      'default-value'?: UndTimeInputElement['defaultValue'];
      'hour-cycle'?: UndTimeInputElement['hourCycle'];
      readonly?: boolean;
      'status-message'?: UndTimeInputElement['statusMessage'];
      'status-variant'?: UndTimeInputElement['statusVariant'];
      'label-hidden'?: boolean;
      'label-tooltip'?: UndTimeInputElement['labelTooltip'];
      'onund-change'?: (event: CustomEvent<{ value: string }>) => void;
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-timer': Omit<SvelteHTMLAttributes<UndTimerElement>, 'mode' | 'duration' | 'startTime' | 'start-time' | 'format' | 'autostart' | 'label' | 'completeLabel' | 'complete-label' | 'announceEvery' | 'announce-every'> & {
      /** `elapsed` counts up from zero; `countdown` counts down from `duration`. */
      mode?: UndTimerElement['mode'];
      /** Countdown length in seconds. */
      duration?: UndTimerElement['duration'];
      /** Counts up from this moment (an ISO 8601 string or epoch milliseconds) and starts on its own, so `elapsed` shows the time since then. */
      startTime?: UndTimerElement['startTime'];
      /** Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or `elapsed` (`5m 09s`, `1h 05m`). */
      format?: UndTimerElement['format'];
      /** Starts when connected. */
      autostart?: UndTimerElement['autostart'];
      /** Accessible name. */
      label?: UndTimerElement['label'];
      /** Announced when a countdown reaches zero. */
      completeLabel?: UndTimerElement['completeLabel'];
      /** Speak the time every this many seconds while running (0 never). */
      announceEvery?: UndTimerElement['announceEvery'];
      'start-time'?: UndTimerElement['startTime'];
      'complete-label'?: UndTimerElement['completeLabel'];
      'announce-every'?: UndTimerElement['announceEvery'];
      'onund-tick'?: (event: CustomEvent<unknown>) => void;
      'onund-complete'?: (event: CustomEvent<unknown>) => void;
    };
    'und-timestamp': Omit<SvelteHTMLAttributes<UndTimestampElement>, 'datetime' | 'mode' | 'format' | 'dateStyle' | 'date-style' | 'timeStyle' | 'time-style' | 'relativeStyle' | 'relative-style' | 'numeric' | 'showTimeZone' | 'show-time-zone' | 'timeZone' | 'time-zone' | 'locale' | 'type' | 'color'> & {
      /** The moment: an ISO 8601 string, a `Date` or epoch milliseconds. */
      datetime?: UndTimestampElement['datetime'];
      /** `absolute` writes the date and time, `relative` writes "3 hours ago" and keeps it current while the element is visible. */
      mode?: UndTimestampElement['mode'];
      /** What an absolute timestamp shows: `datetime` ("Feb 19, 2026, 10:30 PM"), `date` ("Feb 19, 2026"), `time` ("10:30 PM"), `date-long` ("February 19, 2026"), `date-weekday` ("Thu, Feb 19, 2026"), or the locale-independent `system-date` ("2026-02-19"), `system-datetime` ("2026-02-19 22:30:00"), `system-time` ("22:30:00") and `unix-seconds`. `date-style` and `time-style` refine `datetime`, `date` and `time`. */
      format?: UndTimestampElement['format'];
      /** `Intl.DateTimeFormat` date style (default `medium`). */
      dateStyle?: UndTimestampElement['dateStyle'];
      /** `Intl.DateTimeFormat` time style (default `short`). */
      timeStyle?: UndTimestampElement['timeStyle'];
      /** Width of relative text ("3 hours ago", "3 hr. ago", "3h ago"). */
      relativeStyle?: UndTimestampElement['relativeStyle'];
      /** `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago". */
      numeric?: UndTimestampElement['numeric'];
      /** Adds the short zone name ("GMT+5:30") to a user-facing time. System formats never carry a zone. */
      showTimeZone?: UndTimestampElement['showTimeZone'];
      /** IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's. */
      timeZone?: UndTimestampElement['timeZone'];
      /** BCP 47 language tag. Default: the `lang` of the page or an ancestor. */
      locale?: UndTimestampElement['locale'];
      /** Text style: `supporting` (12px), `body` (14px), `code` (14px monospace, for system formats) or `inherit` (the surrounding text). */
      type?: UndTimestampElement['type'];
      /** Text colour: `secondary`, `primary` or `inherit`. */
      color?: UndTimestampElement['color'];
      'date-style'?: UndTimestampElement['dateStyle'];
      'time-style'?: UndTimestampElement['timeStyle'];
      'relative-style'?: UndTimestampElement['relativeStyle'];
      'show-time-zone'?: boolean;
      'time-zone'?: UndTimestampElement['timeZone'];
    };
    'und-toast': Omit<SvelteHTMLAttributes<UndToastElement>, 'label' | 'tone' | 'variant' | 'duration' | 'priority' | 'dismissible' | 'closeLabel' | 'close-label'> & {
      /** The title. */
      label?: UndToastElement['label'];
      /** Color intent. */
      tone?: UndToastElement['tone'];
      /** Look of the card: `inverted` (default, dark on a light page; `danger` paints it in the danger color) or `surface` (a raised card with a stripe in the tone color). */
      variant?: UndToastElement['variant'];
      /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
      duration?: UndToastElement['duration'];
      /** `assertive` interrupts the screen reader; reserve it for errors. */
      priority?: UndToastElement['priority'];
      /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
      dismissible?: UndToastElement['dismissible'];
      /** Accessible name of the close button. */
      closeLabel?: UndToastElement['closeLabel'];
      'close-label'?: UndToastElement['closeLabel'];
      'onund-dismiss'?: (event: CustomEvent<{ reason: string }>) => void;
    };
    'und-toaster': Omit<SvelteHTMLAttributes<UndToasterElement>, 'placement' | 'label' | 'hotkey'> & {
      /** Corner or edge of the viewport where toasts appear. */
      placement?: UndToasterElement['placement'];
      /** Accessible name of the region. */
      label?: UndToasterElement['label'];
      /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
      hotkey?: UndToasterElement['hotkey'];
    };
    'und-toggle-button': Omit<SvelteHTMLAttributes<UndToggleButtonElement>, 'toggle' | 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'elevation' | 'iconOnly' | 'icon-only' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
      /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
      toggle?: UndToggleButtonElement['toggle'];
      /** Visual style. */
      variant?: UndToggleButtonElement['variant'];
      /** Color intent. */
      tone?: UndToggleButtonElement['tone'];
      /** Size of the button. */
      size?: UndToggleButtonElement['size'];
      /** Behaviour inside a form, as on a native button. Ignored in link mode. */
      type?: UndToggleButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. */
      disabled?: UndToggleButtonElement['disabled'];
      /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
      disabledFocusable?: UndToggleButtonElement['disabledFocusable'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndToggleButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndToggleButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
      label?: UndToggleButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndToggleButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndToggleButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndToggleButtonElement['fullWidth'];
      /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
      elevation?: UndToggleButtonElement['elevation'];
      /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
      iconOnly?: UndToggleButtonElement['iconOnly'];
      /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
      pressed?: UndToggleButtonElement['pressed'];
      /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
      href?: UndToggleButtonElement['href'];
      /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
      target?: UndToggleButtonElement['target'];
      /** Link relationship (link mode). */
      rel?: UndToggleButtonElement['rel'];
      /** Downloads the linked resource, optionally under this file name (link mode). */
      download?: UndToggleButtonElement['download'];
      /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
      command?: UndToggleButtonElement['command'];
      /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
      commandFor?: UndToggleButtonElement['commandFor'];
      'disabled-focusable'?: boolean;
      'loading-label'?: UndToggleButtonElement['loadingLabel'];
      'full-width'?: boolean;
      'icon-only'?: boolean;
      commandfor?: UndToggleButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-toggle-button-group': Omit<SvelteHTMLAttributes<UndToggleButtonGroupElement>, 'multiple' | 'value' | 'name' | 'required' | 'disabled' | 'variant' | 'label' | 'orientation' | 'elevation'> & {
      /** Allows more than one pressed item. */
      multiple?: UndToggleButtonGroupElement['multiple'];
      /** Values of the pressed items. As an attribute: space-separated values (use the property for values that contain spaces). The initial value is what a form reset restores. */
      value?: UndToggleButtonGroupElement['value'];
      /** Name submitted with the form data, once per pressed item. */
      name?: UndToggleButtonGroupElement['name'];
      /** Requires a selection: in single mode the pressed item cannot be cleared, and the form does not submit while nothing is pressed. */
      required?: UndToggleButtonGroupElement['required'];
      /** Disables every item. */
      disabled?: UndToggleButtonGroupElement['disabled'];
      /** `attached` joins the buttons into one strip; `separated` spaces them. */
      variant?: UndToggleButtonGroupElement['variant'];
      /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
      label?: UndToggleButtonGroupElement['label'];
      /** Direction the buttons are laid out in. */
      orientation?: UndToggleButtonGroupElement['orientation'];
      /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
      elevation?: UndToggleButtonGroupElement['elevation'];
      'onund-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-token': Omit<SvelteHTMLAttributes<UndTokenElement>, 'clickable' | 'value' | 'removable' | 'disabled' | 'removeLabel' | 'remove-label' | 'size' | 'color'> & {
      /** Makes the token a button (icon and text): listen for `click`. The remove button stays a separate button after it. */
      clickable?: UndTokenElement['clickable'];
      /** Identifies the token in `und-remove`; defaults to its text. */
      value?: UndTokenElement['value'];
      /** Shows the remove button. */
      removable?: UndTokenElement['removable'];
      /** Disables the remove button. */
      disabled?: UndTokenElement['disabled'];
      /** Accessible name of the remove button; `{label}` is replaced by the token text. */
      removeLabel?: UndTokenElement['removeLabel'];
      /** Height: `sm` 20px, `md` 24px, `lg` 28px. */
      size?: UndTokenElement['size'];
      /** Colour: `default` (a neutral tint) or a categorical colour (a tinted fill with dark text). */
      color?: UndTokenElement['color'];
      'remove-label'?: UndTokenElement['removeLabel'];
      'onund-remove'?: (event: CustomEvent<unknown>) => void;
    };
    'und-tokenizer': Omit<SvelteHTMLAttributes<UndTokenizerElement>, 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'clearable' | 'clearLabel' | 'clear-label' | 'overflow' | 'moreLabel' | 'more-label' | 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'max' | 'allowCustom' | 'allow-custom' | 'allowDuplicates' | 'allow-duplicates' | 'addOnBlur' | 'add-on-blur' | 'separators' | 'removeLabel' | 'remove-label' | 'addedMessage' | 'added-message' | 'removedMessage' | 'removed-message' | 'maxMessage' | 'max-message' | 'inputValue'> & {
      /** Hides the label (and description) visually; the label stays the accessible name. */
      labelHidden?: UndTokenizerElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndTokenizerElement['optional'];
      /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
      status?: UndTokenizerElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndTokenizerElement['statusMessage'];
      /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
      statusVariant?: UndTokenizerElement['statusVariant'];
      /** Shows a button that removes every token while there are tokens. */
      clearable?: UndTokenizerElement['clearable'];
      /** Accessible name of the clear-all button. */
      clearLabel?: UndTokenizerElement['clearLabel'];
      /** Tokens that do not fit on one line while the field is not focused: `wrap` (default, every token shows), `inline` (one line and a "+N more" count; focusing expands the field in place) or `layer` (the same, but the expanded field overlays the content below instead of pushing it down). */
      overflow?: UndTokenizerElement['overflow'];
      /** Text of the hidden-token count; `{count}` is replaced. */
      moreLabel?: UndTokenizerElement['moreLabel'];
      /** The token values. Set it to replace the tokens; the form gets one entry per value. Until it is set, `<option selected>` children are the first tokens. */
      value?: UndTokenizerElement['value'];
      /** Suggestions as data. When set, light-DOM options are ignored. */
      options?: UndTokenizerElement['options'];
      /** Visible label text, shown above the field and used as its accessible name. */
      label?: UndTokenizerElement['label'];
      /** Help text under the label, announced as the input's description. */
      description?: UndTokenizerElement['description'];
      /** Error message. Marks the input invalid and shows the message with a visually hidden "Error:" prefix. */
      error?: UndTokenizerElement['error'];
      /** Placeholder text of the input (hidden once there are tokens). */
      placeholder?: UndTokenizerElement['placeholder'];
      /** Form field name; each token is submitted as its own entry. */
      name?: UndTokenizerElement['name'];
      /** Size of the control. */
      size?: UndTokenizerElement['size'];
      /** Disables the control. */
      disabled?: UndTokenizerElement['disabled'];
      /** Requires at least one token. */
      required?: UndTokenizerElement['required'];
      /** Whether the suggestions are open. */
      open?: UndTokenizerElement['open'];
      /** Maximum number of tokens (0 means no limit). */
      max?: UndTokenizerElement['max'];
      /** Accept free text as a token. When off, only listed options can be added. */
      allowCustom?: UndTokenizerElement['allowCustom'];
      /** Allow the same value twice. */
      allowDuplicates?: UndTokenizerElement['allowDuplicates'];
      /** Turn pending text into a token when focus leaves the control. */
      addOnBlur?: UndTokenizerElement['addOnBlur'];
      /** Characters that end a token while typing or pasting (Enter always does). */
      separators?: UndTokenizerElement['separators'];
      /** Accessible name of each remove button; `{label}` is replaced by the token text. */
      removeLabel?: UndTokenizerElement['removeLabel'];
      /** Announcement after adding; `{label}` is replaced. */
      addedMessage?: UndTokenizerElement['addedMessage'];
      /** Announcement after removing; `{label}` is replaced. */
      removedMessage?: UndTokenizerElement['removedMessage'];
      /** Announcement when the limit is reached; `{max}` is replaced. */
      maxMessage?: UndTokenizerElement['maxMessage'];
      /** The text currently in the input. */
      inputValue?: UndTokenizerElement['inputValue'];
      'label-hidden'?: boolean;
      'status-message'?: UndTokenizerElement['statusMessage'];
      'status-variant'?: UndTokenizerElement['statusVariant'];
      'clear-label'?: UndTokenizerElement['clearLabel'];
      'more-label'?: UndTokenizerElement['moreLabel'];
      'allow-custom'?: boolean;
      'allow-duplicates'?: boolean;
      'add-on-blur'?: boolean;
      'remove-label'?: UndTokenizerElement['removeLabel'];
      'added-message'?: UndTokenizerElement['addedMessage'];
      'removed-message'?: UndTokenizerElement['removedMessage'];
      'max-message'?: UndTokenizerElement['maxMessage'];
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-change'?: (event: CustomEvent<unknown>) => void;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
    };
    'und-toolbar': Omit<SvelteHTMLAttributes<UndToolbarElement>, 'size' | 'variant' | 'dividers' | 'label' | 'orientation'> & {
      /** Height of the bar and of its controls: `sm`, `md` (default) or `lg`. Give the controls the same `size`. */
      size?: UndToolbarElement['size'];
      /** `muted` fills the bar with the canvas colour. */
      variant?: UndToolbarElement['variant'];
      /** Space-separated edges that get a divider line: `top`, `bottom`. */
      dividers?: UndToolbarElement['dividers'];
      /** Accessible name of the toolbar (`aria-label`). Required when a page has more than one toolbar. */
      label?: UndToolbarElement['label'];
      /** Layout and arrow-key axis. */
      orientation?: UndToolbarElement['orientation'];
    };
    'und-tooltip': Omit<SvelteHTMLAttributes<UndTooltipElement>, 'open' | 'htmlFor' | 'for' | 'placement' | 'offset' | 'openDelay' | 'open-delay' | 'closeDelay' | 'close-delay' | 'disabled'> & {
      /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
      open?: UndTooltipElement['open'];
      /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
      htmlFor?: UndTooltipElement['htmlFor'];
      /** Preferred side; flips when there is not enough room. */
      placement?: UndTooltipElement['placement'];
      /** Gap between the trigger and the tooltip, in pixels. */
      offset?: UndTooltipElement['offset'];
      /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
      openDelay?: UndTooltipElement['openDelay'];
      /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
      closeDelay?: UndTooltipElement['closeDelay'];
      /** Stops the tooltip from showing. */
      disabled?: UndTooltipElement['disabled'];
      for?: UndTooltipElement['htmlFor'];
      'open-delay'?: UndTooltipElement['openDelay'];
      'close-delay'?: UndTooltipElement['closeDelay'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
    };
    'und-top-nav': Omit<SvelteHTMLAttributes<UndTopNavElement>, 'label'> & {
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndTopNavElement['label'];
    };
    'und-top-nav-featured-card': Omit<SvelteHTMLAttributes<UndTopNavFeaturedCardElement>, 'heading' | 'description' | 'image' | 'imageAlt' | 'image-alt' | 'linkLabel' | 'link-label' | 'linkHref' | 'link-href'> & {
      heading?: UndTopNavFeaturedCardElement['heading'];
      description?: UndTopNavFeaturedCardElement['description'];
      /** Image URL. */
      image?: UndTopNavFeaturedCardElement['image'];
      /** Alternative text of the image (empty for a decorative one). */
      imageAlt?: UndTopNavFeaturedCardElement['imageAlt'];
      /** Text of the link. */
      linkLabel?: UndTopNavFeaturedCardElement['linkLabel'];
      /** Target of the link. */
      linkHref?: UndTopNavFeaturedCardElement['linkHref'];
      'image-alt'?: UndTopNavFeaturedCardElement['imageAlt'];
      'link-label'?: UndTopNavFeaturedCardElement['linkLabel'];
      'link-href'?: UndTopNavFeaturedCardElement['linkHref'];
    };
    'und-top-nav-heading': Omit<SvelteHTMLAttributes<UndTopNavHeadingElement>, 'href' | 'heading'> & {
      /** Link target of the whole heading. */
      href?: UndTopNavHeadingElement['href'];
      /** The heading text (or put text in the default slot). */
      heading?: UndTopNavHeadingElement['heading'];
    };
    'und-top-nav-item': Omit<SvelteHTMLAttributes<UndTopNavItemElement>, 'href' | 'current'> & {
      /** Link target. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`); anything else renders without `href`. */
      href?: UndTopNavItemElement['href'];
      /** Marks this item as the current page. */
      current?: UndTopNavItemElement['current'];
    };
    'und-top-nav-menu': Omit<SvelteHTMLAttributes<UndTopNavMenuElement>, 'open' | 'label' | 'variant'> & {
      /** Whether the panel is open. */
      open?: UndTopNavMenuElement['open'];
      /** The button label. Use the `label` slot for rich content. */
      label?: UndTopNavMenuElement['label'];
      /** `dropdown` is a small panel under the button; `mega` spans the bar with columns and an optional featured card. */
      variant?: UndTopNavMenuElement['variant'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
    };
    'und-top-nav-menu-item': Omit<SvelteHTMLAttributes<UndTopNavMenuItemElement>, 'href' | 'label' | 'description' | 'current'> & {
      /** Link target. */
      href?: UndTopNavMenuItemElement['href'];
      /** The title (or put text in the default slot). */
      label?: UndTopNavMenuItemElement['label'];
      /** One line under the title. */
      description?: UndTopNavMenuItemElement['description'];
      /** Marks the item as the current page. */
      current?: UndTopNavMenuItemElement['current'];
    };
    'und-transfer-list': Omit<SvelteHTMLAttributes<UndTransferListElement>, 'options' | 'label' | 'labelHidden' | 'label-hidden' | 'description' | 'name' | 'selectedLabel' | 'selected-label' | 'availableLabel' | 'available-label' | 'search' | 'searchLabel' | 'search-label' | 'searchPlaceholder' | 'search-placeholder' | 'selectAll' | 'select-all' | 'clearable' | 'reorderable' | 'disabled' | 'selectedEmptyText' | 'selected-empty-text' | 'availableEmptyText' | 'available-empty-text' | 'noResultsText' | 'no-results-text' | 'value'> & {
      /** Options as data. When set, `<option>` children are ignored. */
      options?: UndTransferListElement['options'];
      /** Accessible name of the whole control, shown above it. */
      label?: UndTransferListElement['label'];
      /** Hides the label visually; it stays the accessible name. */
      labelHidden?: UndTransferListElement['labelHidden'];
      /** Supporting text under the label. */
      description?: UndTransferListElement['description'];
      /** Form field name; each selected value is submitted as its own entry. */
      name?: UndTransferListElement['name'];
      /** Heading of the selected list. Default "Selected". */
      selectedLabel?: UndTransferListElement['selectedLabel'];
      /** Heading of the available list. Default "Available". */
      availableLabel?: UndTransferListElement['availableLabel'];
      /** Shows a search field that filters both lists by label, description and group. */
      search?: UndTransferListElement['search'];
      /** Accessible name of the search field. Default "Search {label}". */
      searchLabel?: UndTransferListElement['searchLabel'];
      /** Placeholder of the search field. */
      searchPlaceholder?: UndTransferListElement['searchPlaceholder'];
      /** Shows "Add all" for the available options that can move. */
      selectAll?: UndTransferListElement['selectAll'];
      /** Shows "Clear" for the selected options that can move. */
      clearable?: UndTransferListElement['clearable'];
      /** Lets the selected options be reordered with a handle on each row. */
      reorderable?: UndTransferListElement['reorderable'];
      /** Disables every transfer, reorder and bulk action. */
      disabled?: UndTransferListElement['disabled'];
      /** Shown while nothing is selected. */
      selectedEmptyText?: UndTransferListElement['selectedEmptyText'];
      /** Shown while every option is selected. */
      availableEmptyText?: UndTransferListElement['availableEmptyText'];
      /** Shown in a list while the search matches none of its options. */
      noResultsText?: UndTransferListElement['noResultsText'];
      /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
      value?: UndTransferListElement['value'];
      'label-hidden'?: boolean;
      'selected-label'?: UndTransferListElement['selectedLabel'];
      'available-label'?: UndTransferListElement['availableLabel'];
      'search-label'?: UndTransferListElement['searchLabel'];
      'search-placeholder'?: UndTransferListElement['searchPlaceholder'];
      'select-all'?: boolean;
      'selected-empty-text'?: UndTransferListElement['selectedEmptyText'];
      'available-empty-text'?: UndTransferListElement['availableEmptyText'];
      'no-results-text'?: UndTransferListElement['noResultsText'];
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-tree-item': Omit<SvelteHTMLAttributes<UndTreeItemElement>, 'value' | 'expanded' | 'selected' | 'disabled' | 'lazy' | 'loading'> & {
      /** Identifies the item in `und-select` events. Defaults to its label text. */
      value?: UndTreeItemElement['value'];
      /** Whether the branch is open. */
      expanded?: UndTreeItemElement['expanded'];
      /** Whether the item is selected (see `selection` on the tree). */
      selected?: UndTreeItemElement['selected'];
      /** Disables the item: it is skipped by the arrow keys and cannot be selected. */
      disabled?: UndTreeItemElement['disabled'];
      /** The item has children that are not in the DOM yet. Opening it fires `und-load-children`. */
      lazy?: UndTreeItemElement['lazy'];
      /** Children are loading: shows a spinner and sets `aria-busy`. Set by the element when it asks for children; clear it when they arrive or fail. */
      loading?: UndTreeItemElement['loading'];
      'onund-expand-change'?: (event: CustomEvent<unknown>) => void;
      'onund-load-children'?: (event: CustomEvent<{ value: string }>) => void;
      'onund-activate'?: (event: CustomEvent<{ value: string }>) => void;
    };
    'und-tree-list': Omit<SvelteHTMLAttributes<UndTreeListElement>, 'variant' | 'label' | 'selection' | 'density' | 'value'> & {
      /** `line-guides` (default) draws a hairline under each parent's chevron; `no-guides` leaves the nested items without one. */
      variant?: UndTreeListElement['variant'];
      /** Accessible name of the tree (localise it). */
      label?: UndTreeListElement['label'];
      /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
      selection?: UndTreeListElement['selection'];
      /** Row height: `compact` (4 px row padding), `balanced` (8 px, default) or `spacious` (12 px). */
      density?: UndTreeListElement['density'];
      /** The values of the selected items. Setting it selects the items with those values. */
      value?: UndTreeListElement['value'];
      'onund-select'?: (event: CustomEvent<unknown>) => void;
    };
    'und-typeahead': Omit<SvelteHTMLAttributes<UndTypeaheadElement>, 'minLength' | 'min-length' | 'filter' | 'debounce' | 'openOnFocus' | 'open-on-focus' | 'maxResults' | 'max-results' | 'labelHidden' | 'label-hidden' | 'optional' | 'status' | 'statusMessage' | 'status-message' | 'statusVariant' | 'status-variant' | 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'allowCustomValue' | 'allow-custom-value' | 'loading' | 'noResultsText' | 'no-results-text' | 'loadingText' | 'loading-text' | 'options' | 'inputValue' | 'resultsMessage'> & {
      /** Fewest characters that start a search and open the popup. */
      minLength?: UndTypeaheadElement['minLength'];
      /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
      filter?: UndTypeaheadElement['filter'];
      /** Delay in ms before `und-search` fires after typing (0 fires at once). */
      debounce?: UndTypeaheadElement['debounce'];
      /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
      openOnFocus?: UndTypeaheadElement['openOnFocus'];
      /** Most options shown at once (0: no limit). */
      maxResults?: UndTypeaheadElement['maxResults'];
      /** Hides the label (and description) visually; the label stays the accessible name. */
      labelHidden?: UndTypeaheadElement['labelHidden'];
      /** Shows an "optional" marker after the label. */
      optional?: UndTypeaheadElement['optional'];
      /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
      status?: UndTypeaheadElement['status'];
      /** Message shown for `status`. */
      statusMessage?: UndTypeaheadElement['statusMessage'];
      /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
      statusVariant?: UndTypeaheadElement['statusVariant'];
      /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
      value?: UndTypeaheadElement['value'];
      /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
      label?: UndTypeaheadElement['label'];
      /** Help text under the label, announced as the input's description. */
      description?: UndTypeaheadElement['description'];
      /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
      error?: UndTypeaheadElement['error'];
      /** Placeholder text of the input. */
      placeholder?: UndTypeaheadElement['placeholder'];
      /** Form field name. */
      name?: UndTypeaheadElement['name'];
      /** Size of the control. */
      size?: UndTypeaheadElement['size'];
      /** Disables the control. */
      disabled?: UndTypeaheadElement['disabled'];
      /** Requires a non-empty value. */
      required?: UndTypeaheadElement['required'];
      /** Whether the listbox is open. */
      open?: UndTypeaheadElement['open'];
      /** Accept free text as the value instead of only listed options. */
      allowCustomValue?: UndTypeaheadElement['allowCustomValue'];
      /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
      loading?: UndTypeaheadElement['loading'];
      /** Text shown (and announced) when no option matches. */
      noResultsText?: UndTypeaheadElement['noResultsText'];
      /** Text shown while `loading`. */
      loadingText?: UndTypeaheadElement['loadingText'];
      /** Options as data. When set, light-DOM options are ignored. */
      options?: UndTypeaheadElement['options'];
      /** The text currently in the input. */
      inputValue?: UndTypeaheadElement['inputValue'];
      /** Builds the polite announcement for the number of visible options. Override it to localise. */
      resultsMessage?: UndTypeaheadElement['resultsMessage'];
      'min-length'?: UndTypeaheadElement['minLength'];
      'open-on-focus'?: boolean;
      'max-results'?: UndTypeaheadElement['maxResults'];
      'label-hidden'?: boolean;
      'status-message'?: UndTypeaheadElement['statusMessage'];
      'status-variant'?: UndTypeaheadElement['statusVariant'];
      'allow-custom-value'?: boolean;
      'no-results-text'?: UndTypeaheadElement['noResultsText'];
      'loading-text'?: UndTypeaheadElement['loadingText'];
      'onund-search'?: (event: CustomEvent<unknown>) => void;
      'onchange'?: (event: Event) => void;
      'oninput'?: (event: Event) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-visually-hidden': Omit<SvelteHTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> & {
      /** Show the content while something inside it has focus (skip links). */
      focusable?: UndVisuallyHiddenElement['focusable'];
    };
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-app-shell', 'und-aspect-ratio', 'und-avatar', 'und-avatar-group', 'und-avatar-group-overflow', 'und-badge', 'und-banner', 'und-blockquote', 'und-bottom-sheet', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-button-group', 'und-calendar', 'und-card', 'und-carousel', 'und-center', 'und-chat-composer', 'und-chat-composer-drawer', 'und-chat-dictation-button', 'und-chat-layout', 'und-chat-layout-scroll-button', 'und-chat-message', 'und-chat-message-bubble', 'und-chat-message-list', 'und-chat-message-metadata', 'und-chat-send-button', 'und-chat-suggestions', 'und-chat-system-message', 'und-chat-tokenized-text', 'und-chat-tool-calls', 'und-checkbox', 'und-checkbox-list', 'und-citation', 'und-clickable-card', 'und-code', 'und-code-block', 'und-code-diff', 'und-collapsible', 'und-combobox', 'und-command-palette', 'und-comment-pin', 'und-complex-select', 'und-context-menu', 'und-date-input', 'und-date-range-input', 'und-date-time-input', 'und-dialog', 'und-divider', 'und-drawer', 'und-empty-state', 'und-file-input', 'und-form-field', 'und-form-layout', 'und-grid', 'und-grid-item', 'und-heading', 'und-hover-card', 'und-icon', 'und-icon-button', 'und-indicator', 'und-info-tip', 'und-input-group', 'und-item', 'und-kbd', 'und-layout', 'und-lightbox', 'und-link', 'und-list', 'und-list-input', 'und-list-item', 'und-markdown', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-metadata-item', 'und-metadata-list', 'und-mobile-nav', 'und-more-menu', 'und-multi-select', 'und-nav-icon', 'und-nav-item', 'und-nav-menu', 'und-nav-menu-item', 'und-number-input', 'und-outline', 'und-overflow-list', 'und-overlay', 'und-pagination', 'und-popover', 'und-power-search', 'und-progress', 'und-radio', 'und-radio-group', 'und-radio-list', 'und-resize-handle', 'und-scroll-area', 'und-section', 'und-segmented-control', 'und-segmented-control-item', 'und-select', 'und-selectable-card', 'und-selectable-card-group', 'und-side-nav', 'und-side-nav-heading', 'und-side-nav-item', 'und-side-nav-section', 'und-skeleton', 'und-slider', 'und-snap-paging', 'und-spinner', 'und-stack', 'und-status-dot', 'und-step', 'und-stepper', 'und-swipe', 'und-swipe-action', 'und-switch', 'und-tab', 'und-tab-menu', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text', 'und-text-field', 'und-textarea', 'und-thumbnail', 'und-time-input', 'und-timer', 'und-timestamp', 'und-toast', 'und-toaster', 'und-toggle-button', 'und-toggle-button-group', 'und-token', 'und-tokenizer', 'und-toolbar', 'und-tooltip', 'und-top-nav', 'und-top-nav-featured-card', 'und-top-nav-heading', 'und-top-nav-item', 'und-top-nav-menu', 'und-top-nav-menu-item', 'und-transfer-list', 'und-tree-item', 'und-tree-list', 'und-typeahead', 'und-visually-hidden'] as const;
