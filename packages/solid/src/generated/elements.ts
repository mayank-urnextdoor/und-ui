// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAppShell as UndAppShellElement, UndAspectRatio as UndAspectRatioElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndAvatarGroupOverflow as UndAvatarGroupOverflowElement, UndBadge as UndBadgeElement, UndBanner as UndBannerElement, UndBlockquote as UndBlockquoteElement, UndBottomSheet as UndBottomSheetElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCalendar as UndCalendarElement, UndCard as UndCardElement, UndCarousel as UndCarouselElement, UndCenter as UndCenterElement, UndChatComposer as UndChatComposerElement, UndChatComposerDrawer as UndChatComposerDrawerElement, UndChatDictationButton as UndChatDictationButtonElement, UndChatLayout as UndChatLayoutElement, UndChatLayoutScrollButton as UndChatLayoutScrollButtonElement, UndChatMessage as UndChatMessageElement, UndChatMessageBubble as UndChatMessageBubbleElement, UndChatMessageList as UndChatMessageListElement, UndChatMessageMetadata as UndChatMessageMetadataElement, UndChatSendButton as UndChatSendButtonElement, UndChatSuggestions as UndChatSuggestionsElement, UndChatSystemMessage as UndChatSystemMessageElement, UndChatTokenizedText as UndChatTokenizedTextElement, UndChatToolCalls as UndChatToolCallsElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndCitation as UndCitationElement, UndClickableCard as UndClickableCardElement, UndCode as UndCodeElement, UndCodeBlock as UndCodeBlockElement, UndCodeDiff as UndCodeDiffElement, UndCollapsible as UndCollapsibleElement, UndCombobox as UndComboboxElement, UndCommandPalette as UndCommandPaletteElement, UndCommentPin as UndCommentPinElement, UndComplexSelect as UndComplexSelectElement, UndContextMenu as UndContextMenuElement, UndDateInput as UndDateInputElement, UndDateRangeInput as UndDateRangeInputElement, UndDateTimeInput as UndDateTimeInputElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndEmptyState as UndEmptyStateElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndFormLayout as UndFormLayoutElement, UndGrid as UndGridElement, UndGridItem as UndGridItemElement, UndHeading as UndHeadingElement, UndHoverCard as UndHoverCardElement, UndIcon as UndIconElement, UndIconButton as UndIconButtonElement, UndIndicator as UndIndicatorElement, UndInfoTip as UndInfoTipElement, UndInputGroup as UndInputGroupElement, UndItem as UndItemElement, UndKbd as UndKbdElement, UndLayout as UndLayoutElement, UndLightbox as UndLightboxElement, UndLink as UndLinkElement, UndList as UndListElement, UndListInput as UndListInputElement, UndListItem as UndListItemElement, UndMarkdown as UndMarkdownElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMetadataItem as UndMetadataItemElement, UndMetadataList as UndMetadataListElement, UndMobileNav as UndMobileNavElement, UndMoreMenu as UndMoreMenuElement, UndMultiSelect as UndMultiSelectElement, UndNavIcon as UndNavIconElement, UndNavItem as UndNavItemElement, UndNavMenu as UndNavMenuElement, UndNavMenuItem as UndNavMenuItemElement, UndNumberInput as UndNumberInputElement, UndOutline as UndOutlineElement, UndOverflowList as UndOverflowListElement, UndOverlay as UndOverlayElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndPowerSearch as UndPowerSearchElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndResizeHandle as UndResizeHandleElement, UndScrollArea as UndScrollAreaElement, UndSection as UndSectionElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSelectableCardGroup as UndSelectableCardGroupElement, UndSideNav as UndSideNavElement, UndSideNavHeading as UndSideNavHeadingElement, UndSideNavItem as UndSideNavItemElement, UndSideNavSection as UndSideNavSectionElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSnapPaging as UndSnapPagingElement, UndSpinner as UndSpinnerElement, UndStack as UndStackElement, UndStatusDot as UndStatusDotElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwipe as UndSwipeElement, UndSwipeAction as UndSwipeActionElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabMenu as UndTabMenuElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndText as UndTextElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndThumbnail as UndThumbnailElement, UndTimeInput as UndTimeInputElement, UndTimer as UndTimerElement, UndTimestamp as UndTimestampElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButton as UndToggleButtonElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTopNav as UndTopNavElement, UndTopNavFeaturedCard as UndTopNavFeaturedCardElement, UndTopNavHeading as UndTopNavHeadingElement, UndTopNavItem as UndTopNavItemElement, UndTopNavMenu as UndTopNavMenuElement, UndTopNavMenuItem as UndTopNavMenuItemElement, UndTransferList as UndTransferListElement, UndTreeItem as UndTreeItemElement, UndTreeList as UndTreeListElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-accordion': SolidJSX.HTMLAttributes<UndAccordionElement> & {
        /** `single` keeps at most one item open; `multiple` lets items open independently. */
        type?: UndAccordionElement['type'];
        'prop:type'?: UndAccordionElement['type'];
        /** `divided` separates items with hairlines; `card` draws every item as its own card, 8px apart. */
        variant?: UndAccordionElement['variant'];
        'prop:variant'?: UndAccordionElement['variant'];
        /** Header spacing of divided rows: `compact` (4px), `balanced` (8px, the default) or `spacious` (12px). */
        density?: UndAccordionElement['density'];
        'prop:density'?: UndAccordionElement['density'];
      };
      'und-alert': SolidJSX.HTMLAttributes<UndAlertElement> & {
        /** Color intent and default icon. */
        tone?: UndAlertElement['tone'];
        'prop:tone'?: UndAlertElement['tone'];
        /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
        live?: UndAlertElement['live'];
        'prop:live'?: UndAlertElement['live'];
        /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
        dismissible?: boolean;
        'prop:dismissible'?: UndAlertElement['dismissible'];
        /** Accessible name of the dismiss button (localise it). */
        'dismiss-label'?: UndAlertElement['dismissLabel'];
        'prop:dismissLabel'?: UndAlertElement['dismissLabel'];
        'onUnd-dismiss'?: (event: CustomEvent<unknown>) => void;
      };
      'und-app-shell': SolidJSX.HTMLAttributes<UndAppShellElement> & {
        /** Whether the side panel is open on a narrow layout. Wide layouts always show it. */
        open?: boolean;
        'prop:open'?: UndAppShellElement['open'];
        /** Surface treatment: unset keeps the divided panel; `elevated` puts the panel on the page wash and raises the main area as a surface (rounded at its leading corner under a header bar on wide layouts). */
        variant?: UndAppShellElement['variant'];
        'prop:variant'?: UndAppShellElement['variant'];
        /** Role of the side panel: `navigation` (default) or `complementary`. */
        'panel-role'?: UndAppShellElement['panelRole'];
        'prop:panelRole'?: UndAppShellElement['panelRole'];
        /** Accessible name of the side panel landmark. */
        'panel-label'?: UndAppShellElement['panelLabel'];
        'prop:panelLabel'?: UndAppShellElement['panelLabel'];
        /** Text of the skip link. */
        'skip-label'?: UndAppShellElement['skipLabel'];
        'prop:skipLabel'?: UndAppShellElement['skipLabel'];
        /** Text of the button that opens the panel on narrow layouts. */
        'toggle-label'?: UndAppShellElement['toggleLabel'];
        'prop:toggleLabel'?: UndAppShellElement['toggleLabel'];
        /** Narrow-layout presentation of the panel: `drawer` (default) opens it in a modal drawer from a hamburger in the top bar; `inline` keeps the earlier text toggle that shows it above the content. */
        'mobile-nav'?: UndAppShellElement['mobileNav'];
        'prop:mobileNav'?: UndAppShellElement['mobileNav'];
        'onUnd-panel-toggle'?: (event: CustomEvent<{open: boolean}>) => void;
      };
      'und-aspect-ratio': SolidJSX.HTMLAttributes<UndAspectRatioElement> & {
        /** Width over height: `16/9`, `4:3` or a number such as `1.5`. */
        ratio?: UndAspectRatioElement['ratio'];
        'prop:ratio'?: UndAspectRatioElement['ratio'];
        /** How the child fills the box: `cover` (default), `contain`, `fill`, or `center` (natural size, centered). */
        fit?: UndAspectRatioElement['fit'];
        'prop:fit'?: UndAspectRatioElement['fit'];
        /** Shape of the box: `rectangle` (default) or `ellipse` (a circle at `1/1`). */
        shape?: UndAspectRatioElement['shape'];
        'prop:shape'?: UndAspectRatioElement['shape'];
      };
      'und-avatar': SolidJSX.HTMLAttributes<UndAvatarElement> & {
        /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
        src?: UndAvatarElement['src'];
        'prop:src'?: UndAvatarElement['src'];
        /** Name of the person or entity: the accessible name and the source of the initials. */
        name?: UndAvatarElement['name'];
        'prop:name'?: UndAvatarElement['name'];
        /** Size of the avatar: `xs` 20px, `sm` 24px, `md` 36px, `lg` 48px, `xl` 128px. */
        size?: UndAvatarElement['size'];
        'prop:size'?: UndAvatarElement['size'];
        /** Corner style: `circle`, `rounded` (8px corners) or `square`. */
        shape?: UndAvatarElement['shape'];
        'prop:shape'?: UndAvatarElement['shape'];
        /** Presence indicator. It is part of the accessible name, and each status has its own look besides colour (offline is a hollow ring, busy a minus bar). */
        status?: UndAvatarElement['status'];
        'prop:status'?: UndAvatarElement['status'];
        /** Spoken text for `status` (defaults to the status value). Localize it. */
        'status-label'?: UndAvatarElement['statusLabel'];
        'prop:statusLabel'?: UndAvatarElement['statusLabel'];
        /** Hides the avatar from assistive technology (it sits next to a visible name). */
        decorative?: boolean;
        'prop:decorative'?: UndAvatarElement['decorative'];
        /** Image tried when `src` fails to load; the initials show when it fails too. */
        'fallback-src'?: UndAvatarElement['fallbackSrc'];
        'prop:fallbackSrc'?: UndAvatarElement['fallbackSrc'];
        /** Makes the avatar a link to this URL (named by `name`). */
        href?: UndAvatarElement['href'];
        'prop:href'?: UndAvatarElement['href'];
        /** Link target (with `href`). A new-context target adds `noopener noreferrer`. */
        target?: UndAvatarElement['target'];
        'prop:target'?: UndAvatarElement['target'];
        /** Link `rel` (with `href`). */
        rel?: UndAvatarElement['rel'];
        'prop:rel'?: UndAvatarElement['rel'];
        /** Makes the avatar a button (named by `name`); listen for `click`. */
        interactive?: boolean;
        'prop:interactive'?: UndAvatarElement['interactive'];
        /** Tooltip on hover and keyboard focus: the name when the attribute is present and empty, otherwise its text. Omit it for no tooltip. */
        tooltip?: UndAvatarElement['tooltip'];
        'prop:tooltip'?: UndAvatarElement['tooltip'];
        /** Image loading strategy. */
        loading?: UndAvatarElement['loading'];
        'prop:loading'?: UndAvatarElement['loading'];
        /** Referrer policy for the image request. */
        referrerpolicy?: UndAvatarElement['referrerPolicy'];
        'prop:referrerPolicy'?: UndAvatarElement['referrerPolicy'];
        drawInitials?: boolean;
        'prop:drawInitials'?: UndAvatarElement['drawInitials'];
      };
      'und-avatar-group': SolidJSX.HTMLAttributes<UndAvatarGroupElement> & {
        /** Accessible name of the group, such as "Project members". */
        label?: UndAvatarGroupElement['label'];
        'prop:label'?: UndAvatarGroupElement['label'];
        /** Maximum number of avatars shown before the "+N" counter. */
        max?: UndAvatarGroupElement['max'];
        'prop:max'?: UndAvatarGroupElement['max'];
        /** Size of the overlap and of the "+N" counter; match it to the avatars. */
        size?: UndAvatarGroupElement['size'];
        'prop:size'?: UndAvatarGroupElement['size'];
        /** Corner style of the rings and the "+N" counter; match it to the avatars. */
        shape?: UndAvatarGroupElement['shape'];
        'prop:shape'?: UndAvatarGroupElement['shape'];
        /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
        'more-label'?: UndAvatarGroupElement['moreLabel'];
        'prop:moreLabel'?: UndAvatarGroupElement['moreLabel'];
      };
      'und-avatar-group-overflow': SolidJSX.HTMLAttributes<UndAvatarGroupOverflowElement> & {
        /** Number of people the group does not show. */
        count?: UndAvatarGroupOverflowElement['count'];
        'prop:count'?: UndAvatarGroupOverflowElement['count'];
        /** Accessible name; `{count}` is replaced by the count (default `{count} more`). Localize it. */
        label?: UndAvatarGroupOverflowElement['label'];
        'prop:label'?: UndAvatarGroupOverflowElement['label'];
        /** Renders the counter as a button (listen for `click`). */
        interactive?: boolean;
        'prop:interactive'?: UndAvatarGroupOverflowElement['interactive'];
      };
      'und-badge': SolidJSX.HTMLAttributes<UndBadgeElement> & {
        /** Color intent. */
        tone?: UndBadgeElement['tone'];
        'prop:tone'?: UndBadgeElement['tone'];
        /** Visual style. Unset: status tones (`info`, `success`, `warning`, `danger`) are solid and every other badge is a soft tint. */
        variant?: UndBadgeElement['variant'];
        'prop:variant'?: UndBadgeElement['variant'];
        /** Size of the badge. */
        size?: UndBadgeElement['size'];
        'prop:size'?: UndBadgeElement['size'];
        /** Shows a status dot before the text (decorative; the text carries the meaning). */
        dot?: boolean;
        'prop:dot'?: UndBadgeElement['dot'];
        /** Categorical colour (a tinted fill with dark text); overrides `tone`. */
        color?: UndBadgeElement['color'];
        'prop:color'?: UndBadgeElement['color'];
      };
      'und-banner': SolidJSX.HTMLAttributes<UndBannerElement> & {
        /** Color intent and default icon. */
        tone?: UndBannerElement['tone'];
        'prop:tone'?: UndBannerElement['tone'];
        /** Live region behaviour. `off` for a banner that is there on load; `polite` (role `status`) or `assertive` (role `alert`) for one that appears or changes later. A live banner is not also a region. */
        live?: UndBannerElement['live'];
        'prop:live'?: UndBannerElement['live'];
        /** Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner. */
        dismissible?: boolean;
        'prop:dismissible'?: UndBannerElement['dismissible'];
        /** Keeps the banner at the top of its scroll container while scrolling. */
        sticky?: boolean;
        'prop:sticky'?: UndBannerElement['sticky'];
        /** Makes the banner a named region (`role="region"`) so it is listed among the page landmarks. Leave it out for a short-lived banner. */
        label?: UndBannerElement['label'];
        'prop:label'?: UndBannerElement['label'];
        /** Accessible name of the dismiss button (localise it). */
        'dismiss-label'?: UndBannerElement['dismissLabel'];
        'prop:dismissLabel'?: UndBannerElement['dismissLabel'];
        /** A short heading above the message (use the `heading` slot for rich content). With a heading, the message is set smaller, as its description. */
        heading?: UndBannerElement['heading'];
        'prop:heading'?: UndBannerElement['heading'];
        /** `section` (default): square, for the top of a page or section. `card`: rounded, for a banner inside the page flow. */
        container?: UndBannerElement['container'];
        'prop:container'?: UndBannerElement['container'];
        /** Secondary text under the heading (the default slot adds to it). */
        description?: UndBannerElement['description'];
        'prop:description'?: UndBannerElement['description'];
        /** Adds a chevron button that shows and hides the `content` slot. */
        collapsible?: boolean;
        'prop:collapsible'?: UndBannerElement['collapsible'];
        /** Whether the `content` slot is shown when `collapsible` (it always shows otherwise). */
        open?: boolean;
        'prop:open'?: UndBannerElement['open'];
        /** Accessible name of the expand and collapse button (localise it). */
        'expand-label'?: UndBannerElement['expandLabel'];
        'prop:expandLabel'?: UndBannerElement['expandLabel'];
        /** Shadow depth (`none`, `low`, `med`, `high`), for a floating banner. */
        elevation?: UndBannerElement['elevation'];
        'prop:elevation'?: UndBannerElement['elevation'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
        'onUnd-dismiss'?: (event: CustomEvent<unknown>) => void;
      };
      'und-blockquote': SolidJSX.HTMLAttributes<UndBlockquoteElement> & {
        /** URL of the source, set on the `blockquote`. Only http(s), mailto, tel and relative URLs are used; anything else is dropped. */
        cite?: UndBlockquoteElement['cite'];
        'prop:cite'?: UndBlockquoteElement['cite'];
      };
      'und-bottom-sheet': SolidJSX.HTMLAttributes<UndBottomSheetElement> & {
        /** Heights the sheet snaps to, as fractions of the viewport height (`0.4,0.9`), lowest first. Without snap points the sheet has one height (`--und-drawer-size`) and can only be dismissed by swiping. */
        'snap-points'?: UndBottomSheetElement['snapPoints'];
        'prop:snapPoints'?: UndBottomSheetElement['snapPoints'];
        /** Index into `snap-points` of the current height. */
        snap?: UndBottomSheetElement['snap'];
        'prop:snap'?: UndBottomSheetElement['snap'];
        /** Height budget without snap points: `hug` (fits the content, at most 92% of the viewport), `capped` (62%), `tall` (92%) or any CSS length. Unset is `capped` (`--und-drawer-size` overrides it). */
        height?: UndBottomSheetElement['height'];
        'prop:height'?: UndBottomSheetElement['height'];
        /** Accessible name of the resize handle (shown only with several snap points). */
        'handle-label'?: UndBottomSheetElement['handleLabel'];
        'prop:handleLabel'?: UndBottomSheetElement['handleLabel'];
        /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
        placement?: UndBottomSheetElement['placement'];
        'prop:placement'?: UndBottomSheetElement['placement'];
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndBottomSheetElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndBottomSheetElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
        variant?: UndBottomSheetElement['variant'];
        'prop:variant'?: UndBottomSheetElement['variant'];
        /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
        purpose?: UndBottomSheetElement['purpose'];
        'prop:purpose'?: UndBottomSheetElement['purpose'];
        /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
        inline?: boolean;
        'prop:inline'?: UndBottomSheetElement['inline'];
        /** Draws a hairline between the header (title and description) and the body. */
        'header-divider'?: boolean;
        'prop:headerDivider'?: UndBottomSheetElement['headerDivider'];
        /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
        presentation?: UndBottomSheetElement['presentation'];
        'prop:presentation'?: UndBottomSheetElement['presentation'];
        /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
        width?: UndBottomSheetElement['width'];
        'prop:width'?: UndBottomSheetElement['width'];
        /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
        'max-height'?: UndBottomSheetElement['maxHeight'];
        'prop:maxHeight'?: UndBottomSheetElement['maxHeight'];
        /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
        size?: UndBottomSheetElement['size'];
        'prop:size'?: UndBottomSheetElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndBottomSheetElement['closedBy'];
        'prop:closedBy'?: UndBottomSheetElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndBottomSheetElement['label'];
        'prop:label'?: UndBottomSheetElement['label'];
        /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
        description?: UndBottomSheetElement['description'];
        'prop:description'?: UndBottomSheetElement['description'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
        'initial-focus'?: UndBottomSheetElement['initialFocus'];
        'prop:initialFocus'?: UndBottomSheetElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndBottomSheetElement['closeLabel'];
        'prop:closeLabel'?: UndBottomSheetElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndBottomSheetElement['noCloseButton'];
        /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndBottomSheetElement['labelHidden'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndBottomSheetElement['returnValue'];
        'prop:returnValue'?: UndBottomSheetElement['returnValue'];
        'onUnd-snap-change'?: (event: CustomEvent<{ index: number; fraction: number }>) => void;
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-breadcrumb': SolidJSX.HTMLAttributes<UndBreadcrumbElement> & {
        /** Text size and tone: `default` or `supporting` (smaller, secondary). */
        variant?: UndBreadcrumbElement['variant'];
        'prop:variant'?: UndBreadcrumbElement['variant'];
        /** Glyph between the steps: `slash` (default), `chevron`, or any short text such as `→` or `·`. */
        separator?: UndBreadcrumbElement['separator'];
        'prop:separator'?: UndBreadcrumbElement['separator'];
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndBreadcrumbElement['label'];
        'prop:label'?: UndBreadcrumbElement['label'];
      };
      'und-breadcrumb-item': SolidJSX.HTMLAttributes<UndBreadcrumbItemElement> & {
        /** Turns the item into a menu button. Put `und-menu-item` children with `slot="menu"` inside the item; the label is the trigger. */
        menu?: boolean;
        'prop:menu'?: UndBreadcrumbItemElement['menu'];
        /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
        href?: UndBreadcrumbItemElement['href'];
        'prop:href'?: UndBreadcrumbItemElement['href'];
        /** Marks this item as the current page. By default the last item is current. */
        current?: boolean;
        'prop:current'?: UndBreadcrumbItemElement['current'];
      };
      'und-button': SolidJSX.HTMLAttributes<UndButtonElement> & {
        /** Visual style. */
        variant?: UndButtonElement['variant'];
        'prop:variant'?: UndButtonElement['variant'];
        /** Color intent. */
        tone?: UndButtonElement['tone'];
        'prop:tone'?: UndButtonElement['tone'];
        /** Size of the button. */
        size?: UndButtonElement['size'];
        'prop:size'?: UndButtonElement['size'];
        /** Behaviour inside a form, as on a native button. Ignored in link mode. */
        type?: UndButtonElement['type'];
        'prop:type'?: UndButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. */
        disabled?: boolean;
        'prop:disabled'?: UndButtonElement['disabled'];
        /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
        'disabled-focusable'?: boolean;
        'prop:disabledFocusable'?: UndButtonElement['disabledFocusable'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
        label?: UndButtonElement['label'];
        'prop:label'?: UndButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndButtonElement['name'];
        'prop:name'?: UndButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndButtonElement['value'];
        'prop:value'?: UndButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndButtonElement['fullWidth'];
        /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
        elevation?: UndButtonElement['elevation'];
        'prop:elevation'?: UndButtonElement['elevation'];
        /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
        'icon-only'?: boolean;
        'prop:iconOnly'?: UndButtonElement['iconOnly'];
        /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
        toggle?: boolean;
        'prop:toggle'?: UndButtonElement['toggle'];
        /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
        pressed?: boolean;
        'prop:pressed'?: UndButtonElement['pressed'];
        /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndButtonElement['href'];
        'prop:href'?: UndButtonElement['href'];
        /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndButtonElement['target'];
        'prop:target'?: UndButtonElement['target'];
        /** Link relationship (link mode). */
        rel?: UndButtonElement['rel'];
        'prop:rel'?: UndButtonElement['rel'];
        /** Downloads the linked resource, optionally under this file name (link mode). */
        download?: UndButtonElement['download'];
        'prop:download'?: UndButtonElement['download'];
        /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
        command?: UndButtonElement['command'];
        'prop:command'?: UndButtonElement['command'];
        /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
        commandfor?: UndButtonElement['commandFor'];
        'prop:commandFor'?: UndButtonElement['commandFor'];
        'onUnd-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
      };
      'und-button-group': SolidJSX.HTMLAttributes<UndButtonGroupElement> & {
        /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
        label?: UndButtonGroupElement['label'];
        'prop:label'?: UndButtonGroupElement['label'];
        /** `attached` joins the buttons into one strip; `separated` spaces them. */
        variant?: UndButtonGroupElement['variant'];
        'prop:variant'?: UndButtonGroupElement['variant'];
        /** Direction the buttons are laid out in. */
        orientation?: UndButtonGroupElement['orientation'];
        'prop:orientation'?: UndButtonGroupElement['orientation'];
        /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
        elevation?: UndButtonGroupElement['elevation'];
        'prop:elevation'?: UndButtonGroupElement['elevation'];
      };
      'und-calendar': SolidJSX.HTMLAttributes<UndCalendarElement> & {
        /** `single` selects one date, `range` selects a start and an end. */
        mode?: UndCalendarElement['mode'];
        'prop:mode'?: UndCalendarElement['mode'];
        /** Selected date in single mode, `YYYY-MM-DD`. */
        value?: UndCalendarElement['value'];
        'prop:value'?: UndCalendarElement['value'];
        /** Range start in range mode, `YYYY-MM-DD`. */
        start?: UndCalendarElement['start'];
        'prop:start'?: UndCalendarElement['start'];
        /** Range end in range mode, `YYYY-MM-DD`. */
        end?: UndCalendarElement['end'];
        'prop:end'?: UndCalendarElement['end'];
        /** Earliest selectable date, `YYYY-MM-DD`. */
        min?: UndCalendarElement['min'];
        'prop:min'?: UndCalendarElement['min'];
        /** Latest selectable date, `YYYY-MM-DD`. */
        max?: UndCalendarElement['max'];
        'prop:max'?: UndCalendarElement['max'];
        /** Number of months shown side by side (1 to 3). */
        months?: UndCalendarElement['months'];
        'prop:months'?: UndCalendarElement['months'];
        /** BCP 47 tag for names and week data. Defaults to the language of the page. */
        locale?: UndCalendarElement['locale'];
        'prop:locale'?: UndCalendarElement['locale'];
        /** First day of the week, 0 (Sunday) to 6 (Saturday). Defaults to the locale's. */
        'week-start'?: UndCalendarElement['weekStart'];
        'prop:weekStart'?: UndCalendarElement['weekStart'];
        /** Hides the days of neighbouring months. */
        'hide-outside-days'?: boolean;
        'prop:hideOutsideDays'?: UndCalendarElement['hideOutsideDays'];
        /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
        today?: UndCalendarElement['today'];
        'prop:today'?: UndCalendarElement['today'];
        /** Date (`YYYY-MM-DD`) whose month is shown, and which holds the focus, while nothing is selected. Defaults to today. */
        'focus-date'?: UndCalendarElement['focusDate'];
        'prop:focusDate'?: UndCalendarElement['focusDate'];
        /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
        isDateDisabled?: UndCalendarElement['isDateDisabled'];
        'prop:isDateDisabled'?: UndCalendarElement['isDateDisabled'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-view-change'?: (event: CustomEvent<{ year: number; month: number }>) => void;
      };
      'und-card': SolidJSX.HTMLAttributes<UndCardElement> & {
        /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
        variant?: UndCardElement['variant'];
        'prop:variant'?: UndCardElement['variant'];
        /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
        padding?: UndCardElement['padding'];
        'prop:padding'?: UndCardElement['padding'];
        /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
        elevation?: UndCardElement['elevation'];
        'prop:elevation'?: UndCardElement['elevation'];
        /** Level of the heading (1 to 6), so the card fits the page outline. */
        'heading-level'?: UndCardElement['headingLevel'];
        'prop:headingLevel'?: UndCardElement['headingLevel'];
        /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndCardElement['href'];
        'prop:href'?: UndCardElement['href'];
        /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndCardElement['target'];
        'prop:target'?: UndCardElement['target'];
        /** Link relationship (with `href`). */
        rel?: UndCardElement['rel'];
        'prop:rel'?: UndCardElement['rel'];
      };
      'und-carousel': SolidJSX.HTMLAttributes<UndCarouselElement> & {
        /** Zero-based index of the current slide. */
        index?: UndCarouselElement['index'];
        'prop:index'?: UndCarouselElement['index'];
        /** Accessible name of the carousel. */
        label?: UndCarouselElement['label'];
        'prop:label'?: UndCarouselElement['label'];
        /** How the reader picks a slide: `tabs` (tab list), `buttons` or `none`. */
        picker?: UndCarouselElement['picker'];
        'prop:picker'?: UndCarouselElement['picker'];
        /** Wrap from the last slide to the first and back. */
        loop?: boolean;
        'prop:loop'?: UndCarouselElement['loop'];
        /** `slide` (default) shows one slide at a time; `scroll` shows a horizontal scroll strip of slides. */
        layout?: UndCarouselElement['layout'];
        'prop:layout'?: UndCarouselElement['layout'];
        /** With `layout="scroll"`: how many slides fill one view. Unset (0) keeps each slide at its own width. */
        'slides-per-view'?: UndCarouselElement['slidesPerView'];
        'prop:slidesPerView'?: UndCarouselElement['slidesPerView'];
        /** With `layout="scroll"` and `slides-per-view`: leave room so part of the next slide shows. */
        peek?: boolean;
        'prop:peek'?: UndCarouselElement['peek'];
        /** With `layout="scroll"`: snap slides to the start edge. */
        snap?: boolean;
        'prop:snap'?: UndCarouselElement['snap'];
        /** Rotate automatically. Off by default; see the class description. */
        autoplay?: boolean;
        'prop:autoplay'?: UndCarouselElement['autoplay'];
        /** Milliseconds each slide shows while rotating. */
        interval?: UndCarouselElement['interval'];
        'prop:interval'?: UndCarouselElement['interval'];
        'previous-label'?: UndCarouselElement['previousLabel'];
        'prop:previousLabel'?: UndCarouselElement['previousLabel'];
        'next-label'?: UndCarouselElement['nextLabel'];
        'prop:nextLabel'?: UndCarouselElement['nextLabel'];
        'picker-label'?: UndCarouselElement['pickerLabel'];
        'prop:pickerLabel'?: UndCarouselElement['pickerLabel'];
        /** Name of a picker button; `{n}` is the slide number. */
        'pick-label'?: UndCarouselElement['pickLabel'];
        'prop:pickLabel'?: UndCarouselElement['pickLabel'];
        /** Label of each slide; `{n}` is the number and `{total}` the count. */
        'slide-label'?: UndCarouselElement['slideLabel'];
        'prop:slideLabel'?: UndCarouselElement['slideLabel'];
        'play-label'?: UndCarouselElement['playLabel'];
        'prop:playLabel'?: UndCarouselElement['playLabel'];
        'pause-label'?: UndCarouselElement['pauseLabel'];
        'prop:pauseLabel'?: UndCarouselElement['pauseLabel'];
        'onUnd-slide-change'?: (event: CustomEvent<{ index: number, count: number }>) => void;
      };
      'und-center': SolidJSX.HTMLAttributes<UndCenterElement> & {
        /** Maximum width: `content` (default), `prose`, `wide`, or `none`. */
        max?: UndCenterElement['max'];
        'prop:max'?: UndCenterElement['max'];
        /** Centers each child by its own width instead of stretching it. */
        intrinsic?: boolean;
        'prop:intrinsic'?: UndCenterElement['intrinsic'];
        /** Centers the text too. */
        text?: boolean;
        'prop:text'?: UndCenterElement['text'];
        /** Flex centering: `both`, `horizontal` or `vertical`. Unset keeps the max-width column. */
        axis?: UndCenterElement['axis'];
        'prop:axis'?: UndCenterElement['axis'];
        /** An inline flex box that centers its content (both axes unless `axis` says otherwise). */
        inline?: boolean;
        'prop:inline'?: UndCenterElement['inline'];
        /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Replaces the gutter. */
        padding?: UndCenterElement['padding'];
        'prop:padding'?: UndCenterElement['padding'];
        /** Inline (start and end) padding, a space step. Wins over `padding`. */
        'padding-inline'?: UndCenterElement['paddingInline'];
        'prop:paddingInline'?: UndCenterElement['paddingInline'];
        /** Block (top and bottom) padding, a space step. Wins over `padding`. */
        'padding-block'?: UndCenterElement['paddingBlock'];
        'prop:paddingBlock'?: UndCenterElement['paddingBlock'];
        /** Inline-start padding, a space step. Wins over `padding-inline`. */
        'padding-inline-start'?: UndCenterElement['paddingInlineStart'];
        'prop:paddingInlineStart'?: UndCenterElement['paddingInlineStart'];
        /** Inline-end padding, a space step. Wins over `padding-inline`. */
        'padding-inline-end'?: UndCenterElement['paddingInlineEnd'];
        'prop:paddingInlineEnd'?: UndCenterElement['paddingInlineEnd'];
        /** Block-start padding, a space step. Wins over `padding-block`. */
        'padding-block-start'?: UndCenterElement['paddingBlockStart'];
        'prop:paddingBlockStart'?: UndCenterElement['paddingBlockStart'];
        /** Block-end padding, a space step. Wins over `padding-block`. */
        'padding-block-end'?: UndCenterElement['paddingBlockEnd'];
        'prop:paddingBlockEnd'?: UndCenterElement['paddingBlockEnd'];
      };
      'und-chat-composer': SolidJSX.HTMLAttributes<UndChatComposerElement> & {
        /** Accessible name of the textarea (it has no visible label). */
        label?: UndChatComposerElement['label'];
        'prop:label'?: UndChatComposerElement['label'];
        /** Placeholder hint. */
        placeholder?: UndChatComposerElement['placeholder'];
        'prop:placeholder'?: UndChatComposerElement['placeholder'];
        /** Field name for form submission. */
        name?: UndChatComposerElement['name'];
        'prop:name'?: UndChatComposerElement['name'];
        /** Disables the textarea and both buttons. */
        disabled?: boolean;
        'prop:disabled'?: UndChatComposerElement['disabled'];
        /** A send is in flight: the send button shows a spinner, reports `aria-busy` and ignores activation (it stays focusable). */
        loading?: boolean;
        'prop:loading'?: UndChatComposerElement['loading'];
        /** A reply is being generated: the stop button replaces the send button and sending is blocked. */
        generating?: boolean;
        'prop:generating'?: UndChatComposerElement['generating'];
        /** Which key sends the message. */
        'send-key'?: UndChatComposerElement['sendKey'];
        'prop:sendKey'?: UndChatComposerElement['sendKey'];
        /** Accessible name of the send button. */
        'send-label'?: UndChatComposerElement['sendLabel'];
        'prop:sendLabel'?: UndChatComposerElement['sendLabel'];
        /** Accessible name of the stop button. */
        'stop-label'?: UndChatComposerElement['stopLabel'];
        'prop:stopLabel'?: UndChatComposerElement['stopLabel'];
        /** Maximum length of the message (UTF-16 code units, native). */
        maxlength?: UndChatComposerElement['maxLength'];
        'prop:maxLength'?: UndChatComposerElement['maxLength'];
        /** `low` (default) floats the composer on a soft shadow; `none` flattens it and draws a text-field border. */
        elevation?: UndChatComposerElement['elevation'];
        'prop:elevation'?: UndChatComposerElement['elevation'];
        /** Shows a microphone button that toggles dictation (`und-dictation`). */
        dictation?: boolean;
        'prop:dictation'?: UndChatComposerElement['dictation'];
        /** Dictation is on: the microphone button is pressed and pulses. */
        listening?: boolean;
        'prop:listening'?: UndChatComposerElement['listening'];
        /** Accessible name of the dictation button. */
        'dictation-label'?: UndChatComposerElement['dictationLabel'];
        'prop:dictationLabel'?: UndChatComposerElement['dictationLabel'];
        /** Initial text of the message box (the `value` attribute). */
        value?: UndChatComposerElement['initialValue'] | UndChatComposerElement['value'];
        'prop:initialValue'?: UndChatComposerElement['initialValue'];
        /** Shows a status bar tucked behind the composer: `error` or `warning`. */
        status?: UndChatComposerElement['status'];
        'prop:status'?: UndChatComposerElement['status'];
        /** Text of the status bar. */
        'status-message'?: UndChatComposerElement['statusMessage'];
        'prop:statusMessage'?: UndChatComposerElement['statusMessage'];
        /** Where the status bar sits: `bottom` (default) or `top`. */
        'status-position'?: UndChatComposerElement['statusPosition'];
        'prop:statusPosition'?: UndChatComposerElement['statusPosition'];
        /** Turns pastes longer than this many characters into a token chip (token editor). A bare attribute means 200. */
        'paste-as-token'?: UndChatComposerElement['pasteAsToken'];
        'prop:pasteAsToken'?: UndChatComposerElement['pasteAsToken'];
        /** Texts of the token editor (listbox name, empty and loading rows, announcements). */
        strings?: UndChatComposerElement['strings'];
        'prop:strings'?: UndChatComposerElement['strings'];
        'prop:value'?: UndChatComposerElement['value'];
        'onUnd-send'?: (event: CustomEvent<unknown>) => void;
        'onUnd-input'?: (event: CustomEvent<unknown>) => void;
        'onUnd-chat-trigger'?: (event: CustomEvent<unknown>) => void;
        'onUnd-chat-select'?: (event: CustomEvent<unknown>) => void;
        'onUnd-chat-paste'?: (event: CustomEvent<unknown>) => void;
        'onUnd-chat-files'?: (event: CustomEvent<unknown>) => void;
        'onUnd-stop'?: (event: CustomEvent<unknown>) => void;
        'onUnd-dictation'?: (event: CustomEvent<{ listening: boolean }>) => void;
      };
      'und-chat-composer-drawer': SolidJSX.HTMLAttributes<UndChatComposerDrawerElement> & {
        /** Number of items; makes the drawer collapsible and shows in the summary. */
        count?: UndChatComposerDrawerElement['count'];
        'prop:count'?: UndChatComposerDrawerElement['count'];
        /** What the items are ("Attachments"), for the summary and the handle's name. */
        label?: UndChatComposerDrawerElement['label'];
        'prop:label'?: UndChatComposerDrawerElement['label'];
        /** The drawer is collapsed to its summary. */
        collapsed?: boolean;
        'prop:collapsed'?: UndChatComposerDrawerElement['collapsed'];
        'onUnd-toggle'?: (event: CustomEvent<{ collapsed: boolean }>) => void;
      };
      'und-chat-dictation-button': SolidJSX.HTMLAttributes<UndChatDictationButtonElement> & {
        /** `md` (default) or `sm`. */
        size?: UndChatDictationButtonElement['size'];
        'prop:size'?: UndChatDictationButtonElement['size'];
        /** Recognition language (BCP 47); defaults to the page language. */
        'recognition-lang'?: UndChatDictationButtonElement['recognitionLang'];
        'prop:recognitionLang'?: UndChatDictationButtonElement['recognitionLang'];
        /** Fixed accessible name (overrides the start and stop labels). */
        label?: UndChatDictationButtonElement['label'];
        'prop:label'?: UndChatDictationButtonElement['label'];
        'start-label'?: UndChatDictationButtonElement['startLabel'];
        'prop:startLabel'?: UndChatDictationButtonElement['startLabel'];
        'stop-label'?: UndChatDictationButtonElement['stopLabel'];
        'prop:stopLabel'?: UndChatDictationButtonElement['stopLabel'];
        /** Shows a disabled button where speech recognition is unsupported instead of hiding it. */
        'show-unsupported'?: boolean;
        'prop:showUnsupported'?: UndChatDictationButtonElement['showUnsupported'];
        /** Listening now (read-only in practice; use `start()` and `stop()`). */
        listening?: boolean;
        'prop:listening'?: UndChatDictationButtonElement['listening'];
        'onUnd-dictation-result'?: (event: CustomEvent<{ text: string, final: boolean }>) => void;
        'onUnd-dictation'?: (event: CustomEvent<{ listening: boolean }>) => void;
      };
      'und-chat-layout': SolidJSX.HTMLAttributes<UndChatLayoutElement> & {
        /** Accessible name of the message log. */
        label?: UndChatLayoutElement['label'];
        'prop:label'?: UndChatLayoutElement['label'];
        /** Size of the blur behind the composer: `compact`, `balanced` (default) or `spacious`. */
        density?: UndChatLayoutElement['density'];
        'prop:density'?: UndChatLayoutElement['density'];
        /** Text of the jump button. */
        'jump-label'?: UndChatLayoutElement['jumpLabel'];
        'prop:jumpLabel'?: UndChatLayoutElement['jumpLabel'];
        /** Text the jump button widens to when new content arrives below the fold. */
        'new-label'?: UndChatLayoutElement['newLabel'];
        'prop:newLabel'?: UndChatLayoutElement['newLabel'];
        /** Longest text announced when a streamed message completes (characters). */
        'announce-max-length'?: UndChatLayoutElement['announceMaxLength'];
        'prop:announceMaxLength'?: UndChatLayoutElement['announceMaxLength'];
        /** Turns off the completion announcement (for apps that announce themselves). */
        'no-announce'?: boolean;
        'prop:noAnnounce'?: UndChatLayoutElement['noAnnounce'];
        'onUnd-scroll-state'?: (event: CustomEvent<{ pinned: boolean }>) => void;
      };
      'und-chat-layout-scroll-button': SolidJSX.HTMLAttributes<UndChatLayoutScrollButtonElement> & {
        /** Shows the button (the reader scrolled away from the latest message). */
        visible?: boolean;
        'prop:visible'?: UndChatLayoutScrollButtonElement['visible'];
        /** Visible text; widens the button (for example "New messages"). */
        label?: UndChatLayoutScrollButtonElement['label'];
        'prop:label'?: UndChatLayoutScrollButtonElement['label'];
        /** Accessible name without a label. */
        'scroll-label'?: UndChatLayoutScrollButtonElement['scrollLabel'];
        'prop:scrollLabel'?: UndChatLayoutScrollButtonElement['scrollLabel'];
        'onUnd-scroll-bottom'?: (event: CustomEvent<unknown>) => void;
      };
      'und-chat-message': SolidJSX.HTMLAttributes<UndChatMessageElement> & {
        /** Who the message is from. System messages are centred and muted. */
        variant?: UndChatMessageElement['variant'];
        'prop:variant'?: UndChatMessageElement['variant'];
        /** Alias of `variant`: who the message is from. */
        sender?: UndChatMessageElement['sender'];
        'prop:sender'?: UndChatMessageElement['sender'];
        /** Name shown above a composed message. */
        name?: UndChatMessageElement['name'];
        'prop:name'?: UndChatMessageElement['name'];
        /** Spacing preset; inherits the list's when unset. */
        density?: UndChatMessageElement['density'];
        'prop:density'?: UndChatMessageElement['density'];
        /** Display name of the author, shown in the metadata row after the time. */
        author?: UndChatMessageElement['author'];
        'prop:author'?: UndChatMessageElement['author'];
        /** When the message was sent: an ISO 8601 string or epoch milliseconds. Formatted with `Intl.DateTimeFormat` in the page language. */
        time?: UndChatMessageElement['time'];
        'prop:time'?: UndChatMessageElement['time'];
        /** Delivery state, shown with an icon next to the time. */
        status?: UndChatMessageElement['status'];
        'prop:status'?: UndChatMessageElement['status'];
        /** Message text. Use `appendText()` to add streamed chunks. */
        text?: UndChatMessageElement['text'];
        'prop:text'?: UndChatMessageElement['text'];
        /** `markdown` renders safe Markdown, `plain` keeps the text as typed; `auto` (default) is `plain` for user messages and `markdown` for the rest. */
        format?: UndChatMessageElement['format'];
        'prop:format'?: UndChatMessageElement['format'];
        /** `filled` (default) draws the bubble; `ghost` keeps the padding without a background, for long answers that read better as page text. */
        bubble?: UndChatMessageElement['bubble'];
        'prop:bubble'?: UndChatMessageElement['bubble'];
        /** Position in a run of consecutive messages from the same sender: tightens the sender-side corners so the bubbles read as one group. */
        group?: UndChatMessageElement['group'];
        'prop:group'?: UndChatMessageElement['group'];
        /** System messages only: draws a rule on both sides (a date separator). */
        divider?: boolean;
        'prop:divider'?: UndChatMessageElement['divider'];
        /** The message is still arriving: shows a typing indicator, then a cursor. */
        streaming?: boolean;
        'prop:streaming'?: UndChatMessageElement['streaming'];
        /** Sources listed under the message (links go through the URL allowlist). */
        citations?: UndChatMessageElement['citations'];
        'prop:citations'?: UndChatMessageElement['citations'];
        /** Tool calls listed under the message; calls with input or output expand. */
        toolCalls?: UndChatMessageElement['toolCalls'];
        'prop:toolCalls'?: UndChatMessageElement['toolCalls'];
        /** Overrides for the built-in English strings. */
        strings?: UndChatMessageElement['strings'];
        'prop:strings'?: UndChatMessageElement['strings'];
        'onUnd-message-streaming'?: (event: CustomEvent<{ streaming: boolean }>) => void;
        'onUnd-message-complete'?: (event: CustomEvent<{ author: string, text: string }>) => void;
      };
      'und-chat-message-bubble': SolidJSX.HTMLAttributes<UndChatMessageBubbleElement> & {
        /** `filled` (default) or `ghost` (no fill, same alignment padding). */
        variant?: UndChatMessageBubbleElement['variant'];
        'prop:variant'?: UndChatMessageBubbleElement['variant'];
        /** Text of the name row above the bubble (use the `name` slot for rich content). */
        name?: UndChatMessageBubbleElement['name'];
        'prop:name'?: UndChatMessageBubbleElement['name'];
        /** Position in a run of bubbles from one sender. */
        group?: UndChatMessageBubbleElement['group'];
        'prop:group'?: UndChatMessageBubbleElement['group'];
        /** A fixed bubble width (any CSS length, for example `100%`); lifts the width cap. */
        width?: UndChatMessageBubbleElement['width'];
        'prop:width'?: UndChatMessageBubbleElement['width'];
        /** The sender, read from the enclosing `und-chat-message`. */
        'data-sender'?: UndChatMessageBubbleElement['sender'];
        'prop:sender'?: UndChatMessageBubbleElement['sender'];
      };
      'und-chat-message-list': SolidJSX.HTMLAttributes<UndChatMessageListElement> & {
        /** Spacing preset for the list and every message in it. */
        density?: UndChatMessageListElement['density'];
        'prop:density'?: UndChatMessageListElement['density'];
        /** Row gap override, a spacing step (`0`, `0.5`, `1` … `10`). */
        gap?: UndChatMessageListElement['gap'];
        'prop:gap'?: UndChatMessageListElement['gap'];
        /** `bottom` (default) keeps a short conversation next to the composer; `top` starts it at the top. */
        align?: UndChatMessageListElement['align'];
        'prop:align'?: UndChatMessageListElement['align'];
        /** A reply is streaming: the log reports `aria-busy`. */
        streaming?: boolean;
        'prop:streaming'?: UndChatMessageListElement['streaming'];
        /** Accessible name of the log. */
        label?: UndChatMessageListElement['label'];
        'prop:label'?: UndChatMessageListElement['label'];
      };
      'und-chat-message-metadata': SolidJSX.HTMLAttributes<UndChatMessageMetadataElement> & {
        /** Plain-text time (use the `timestamp` slot for `und-timestamp`). */
        timestamp?: UndChatMessageMetadataElement['timestamp'];
        'prop:timestamp'?: UndChatMessageMetadataElement['timestamp'];
        /** Delivery state, shown with an icon. */
        status?: UndChatMessageMetadataElement['status'];
        'prop:status'?: UndChatMessageMetadataElement['status'];
        /** Overrides for the built-in English strings. */
        strings?: UndChatMessageMetadataElement['strings'];
        'prop:strings'?: UndChatMessageMetadataElement['strings'];
        /** The sender, read from the enclosing `und-chat-message`. */
        'data-sender'?: UndChatMessageMetadataElement['sender'];
        'prop:sender'?: UndChatMessageMetadataElement['sender'];
      };
      'und-chat-send-button': SolidJSX.HTMLAttributes<UndChatSendButtonElement> & {
        /** Shows the stop-generating button instead of send. */
        stop?: boolean;
        'prop:stop'?: UndChatSendButtonElement['stop'];
        /** Disables the send button (the stop button stays usable). */
        disabled?: boolean;
        'prop:disabled'?: UndChatSendButtonElement['disabled'];
        /** `md` (default, 32px) or `sm`. */
        size?: UndChatSendButtonElement['size'];
        'prop:size'?: UndChatSendButtonElement['size'];
        /** Accessible name of the send button. */
        'send-label'?: UndChatSendButtonElement['sendLabel'];
        'prop:sendLabel'?: UndChatSendButtonElement['sendLabel'];
        /** Accessible name of the stop button. */
        'stop-label'?: UndChatSendButtonElement['stopLabel'];
        'prop:stopLabel'?: UndChatSendButtonElement['stopLabel'];
        'onUnd-send'?: (event: CustomEvent<unknown>) => void;
        'onUnd-stop'?: (event: CustomEvent<unknown>) => void;
      };
      'und-chat-suggestions': SolidJSX.HTMLAttributes<UndChatSuggestionsElement> & {
        /** The character that opens the suggestions. */
        trigger?: UndChatSuggestionsElement['trigger'];
        'prop:trigger'?: UndChatSuggestionsElement['trigger'];
        /** Static suggestions (property, or JSON in the `items` attribute). */
        items?: UndChatSuggestionsElement['items'];
        'prop:items'?: UndChatSuggestionsElement['items'];
        /** Chip colour of the inserted tokens. */
        color?: UndChatSuggestionsElement['color'];
        'prop:color'?: UndChatSuggestionsElement['color'];
        /** `token` (default) inserts a chip; `text` inserts the value as plain text. */
        insert?: UndChatSuggestionsElement['insert'];
        'prop:insert'?: UndChatSuggestionsElement['insert'];
        /** Prefixes the chip label with the trigger (`/summarize`). */
        'show-trigger'?: boolean;
        'prop:showTrigger'?: UndChatSuggestionsElement['showTrigger'];
        /** The query continues past spaces (names with spaces). It ends at a line break or after 64 characters, and the listbox hides when nothing matches unless `empty-text` is set. */
        'multi-word'?: boolean;
        'prop:multiWord'?: UndChatSuggestionsElement['multiWord'];
        /** Accessible name of the listbox (default "Suggestions"). */
        label?: UndChatSuggestionsElement['label'];
        'prop:label'?: UndChatSuggestionsElement['label'];
        /** Text shown when nothing matches (default "No results"; empty hides it). */
        'empty-text'?: UndChatSuggestionsElement['emptyText'];
        'prop:emptyText'?: UndChatSuggestionsElement['emptyText'];
        /** Text shown while an async search runs (default "Searching…"). */
        'loading-text'?: UndChatSuggestionsElement['loadingText'];
        'prop:loadingText'?: UndChatSuggestionsElement['loadingText'];
        /** Delay in ms before calling an async `source` (default 150). */
        debounce?: UndChatSuggestionsElement['debounce'];
        'prop:debounce'?: UndChatSuggestionsElement['debounce'];
        /** Turns this trigger off. */
        disabled?: boolean;
        'prop:disabled'?: UndChatSuggestionsElement['disabled'];
        /** Search function; takes precedence over `items`. */
        source?: UndChatSuggestionsElement['source'];
        'prop:source'?: UndChatSuggestionsElement['source'];
        /** Turns a serialised word back into a token when the composer `value` is set (editing a sent message). Default: matches trigger + item value. */
        deserialize?: UndChatSuggestionsElement['deserialize'];
        'prop:deserialize'?: UndChatSuggestionsElement['deserialize'];
      };
      'und-chat-system-message': SolidJSX.HTMLAttributes<UndChatSystemMessageElement> & {
        /** `default` or `divider`. */
        variant?: UndChatSystemMessageElement['variant'];
        'prop:variant'?: UndChatSystemMessageElement['variant'];
      };
      'und-chat-tokenized-text': SolidJSX.HTMLAttributes<UndChatTokenizedTextElement> & {
        /** Runs of text to draw as badges (property, or JSON in the `tokens` attribute). */
        tokens?: UndChatTokenizedTextElement['tokens'];
        'prop:tokens'?: UndChatTokenizedTextElement['tokens'];
      };
      'und-chat-tool-calls': SolidJSX.HTMLAttributes<UndChatToolCallsElement> & {
        /** The calls, oldest first (property, or JSON in the `calls` attribute). */
        calls?: UndChatToolCallsElement['calls'];
        'prop:calls'?: UndChatToolCallsElement['calls'];
        /** Group header text (default "{count} tool calls"). */
        label?: UndChatToolCallsElement['label'];
        'prop:label'?: UndChatToolCallsElement['label'];
        /** The group starts (or is) expanded. */
        expanded?: boolean;
        'prop:expanded'?: UndChatToolCallsElement['expanded'];
        /** Overrides for the built-in English strings. */
        strings?: UndChatToolCallsElement['strings'];
        'prop:strings'?: UndChatToolCallsElement['strings'];
        'onUnd-toggle'?: (event: CustomEvent<{ expanded: boolean }>) => void;
      };
      'und-checkbox': SolidJSX.HTMLAttributes<UndCheckboxElement> & {
        /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
        indeterminate?: boolean;
        'prop:indeterminate'?: UndCheckboxElement['indeterminate'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndCheckboxElement['checked'];
        /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndCheckboxElement['defaultChecked'];
        'prop:defaultChecked'?: UndCheckboxElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndCheckboxElement['value'];
        'prop:value'?: UndCheckboxElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndCheckboxElement['label'];
        'prop:label'?: UndCheckboxElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndCheckboxElement['description'];
        'prop:description'?: UndCheckboxElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndCheckboxElement['error'];
        'prop:error'?: UndCheckboxElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndCheckboxElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndCheckboxElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndCheckboxElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndCheckboxElement['name'];
        'prop:name'?: UndCheckboxElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndCheckboxElement['status'];
        'prop:status'?: UndCheckboxElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndCheckboxElement['statusMessage'];
        'prop:statusMessage'?: UndCheckboxElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndCheckboxElement['statusVariant'];
        'prop:statusVariant'?: UndCheckboxElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndCheckboxElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndCheckboxElement['labelTooltip'];
        'prop:labelTooltip'?: UndCheckboxElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-checkbox-list': SolidJSX.HTMLAttributes<UndCheckboxListElement> & {
        /** Draws a hairline between rows. */
        dividers?: boolean;
        'prop:dividers'?: UndCheckboxListElement['dividers'];
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndCheckboxListElement['label'];
        'prop:label'?: UndCheckboxListElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndCheckboxListElement['description'];
        'prop:description'?: UndCheckboxListElement['description'];
        /** Error message for the group. Setting it marks the options invalid. */
        error?: UndCheckboxListElement['error'];
        'prop:error'?: UndCheckboxListElement['error'];
        /** Name shared by the options and submitted with the form data (one entry per checked option). */
        name?: UndCheckboxListElement['name'];
        'prop:name'?: UndCheckboxListElement['name'];
        /** Requires at least one checked option before the form submits. */
        required?: boolean;
        'prop:required'?: UndCheckboxListElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndCheckboxListElement['disabled'];
        /** Values of the checked options, in DOM order. Setting it checks exactly those options. */
        value?: UndCheckboxListElement['value'];
        'prop:value'?: UndCheckboxListElement['value'];
        'onChange'?: (event: Event) => void;
      };
      'und-citation': SolidJSX.HTMLAttributes<UndCitationElement> & {
        /** The citation number (1-based). */
        index?: UndCitationElement['index'];
        'prop:index'?: UndCitationElement['index'];
        /** Link to the source. Only http, https, mailto, tel and relative URLs render as a link. */
        href?: UndCitationElement['href'];
        'prop:href'?: UndCitationElement['href'];
        /** Link target (default `_blank`). */
        target?: UndCitationElement['target'];
        'prop:target'?: UndCitationElement['target'];
        /** Accessible name of the link, with `{n}` for the number (default `Source {n}`). The source title is appended when set. */
        label?: UndCitationElement['label'];
        'prop:label'?: UndCitationElement['label'];
        /** Title of the source, used in the accessible name. */
        'source-title'?: UndCitationElement['sourceTitle'];
        'prop:sourceTitle'?: UndCitationElement['sourceTitle'];
        /** `number` (default) shows a small numbered badge; `label` shows a pill with the source title (or the number) and an optional `src` icon. */
        variant?: UndCitationElement['variant'];
        'prop:variant'?: UndCitationElement['variant'];
        /** Image URL of a favicon or logo for the `label` variant. Only safe image URLs are used. */
        src?: UndCitationElement['src'];
        'prop:src'?: UndCitationElement['src'];
      };
      'und-clickable-card': SolidJSX.HTMLAttributes<UndClickableCardElement> & {
        /** Disables the card. A button is disabled natively; a link is not rendered. */
        disabled?: boolean;
        'prop:disabled'?: UndClickableCardElement['disabled'];
        /** Surface style. `default` (and its alias `outlined`) is a surface with a hairline border; `muted` (alias `filled`) is a tinted surface without a border; `transparent` has neither; `elevated` is `default` with a low shadow. */
        variant?: UndClickableCardElement['variant'];
        'prop:variant'?: UndClickableCardElement['variant'];
        /** Inner padding as a space step (`0`, `0.5`, `1` ... `10`), the same scale as `und-stack`. Unset keeps `--und-card-padding`. */
        padding?: UndClickableCardElement['padding'];
        'prop:padding'?: UndClickableCardElement['padding'];
        /** Resting shadow depth (`none`, `low`, `med`, `high`). Overrides the shadow of `variant="elevated"`. */
        elevation?: UndClickableCardElement['elevation'];
        'prop:elevation'?: UndClickableCardElement['elevation'];
        /** Level of the heading (1 to 6), so the card fits the page outline. */
        'heading-level'?: UndClickableCardElement['headingLevel'];
        'prop:headingLevel'?: UndClickableCardElement['headingLevel'];
        /** Makes the card interactive: the heading becomes a link whose hit area covers the card. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndClickableCardElement['href'];
        'prop:href'?: UndClickableCardElement['href'];
        /** Link target (with `href`). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndClickableCardElement['target'];
        'prop:target'?: UndClickableCardElement['target'];
        /** Link relationship (with `href`). */
        rel?: UndClickableCardElement['rel'];
        'prop:rel'?: UndClickableCardElement['rel'];
      };
      'und-code': SolidJSX.HTMLAttributes<UndCodeElement> & {
        /** Text color: `default`, `muted` or `inherit` (the surrounding color). */
        tone?: UndCodeElement['tone'];
        'prop:tone'?: UndCodeElement['tone'];
        /** `inherit` adopts the surrounding font size instead of the code size. */
        size?: UndCodeElement['size'];
        'prop:size'?: UndCodeElement['size'];
      };
      'und-code-block': SolidJSX.HTMLAttributes<UndCodeBlockElement> & {
        /** The code as a string. Wins over the element's text. */
        code?: UndCodeBlockElement['code'];
        'prop:code'?: UndCodeBlockElement['code'];
        /** Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar and used by the built-in highlighter (unknown languages stay plain text). */
        language?: UndCodeBlockElement['language'];
        'prop:language'?: UndCodeBlockElement['language'];
        /** Hides the language name in the header (the code is still highlighted). */
        'hide-language'?: boolean;
        'prop:hideLanguage'?: UndCodeBlockElement['hideLanguage'];
        /** Title shown in the header (a file name, "Example"), before the language (which is not added again when the title already ends with it). */
        heading?: UndCodeBlockElement['heading'];
        'prop:heading'?: UndCodeBlockElement['heading'];
        /** Code size: `md` (default, 14 px) or `sm` (12 px). */
        size?: UndCodeBlockElement['size'];
        'prop:size'?: UndCodeBlockElement['size'];
        /** `card` (default) draws a border and a muted background; `section` blends into the surface around it. */
        container?: UndCodeBlockElement['container'];
        'prop:container'?: UndCodeBlockElement['container'];
        /** Lines to highlight, by number as shown: "3", "2, 4-6". */
        'highlight-lines'?: UndCodeBlockElement['highlightLines'];
        'prop:highlightLines'?: UndCodeBlockElement['highlightLines'];
        /** Treats the code as a unified diff: lines starting with `+` and `-` are tinted, hunk headers are muted. The text is unchanged. */
        diff?: boolean;
        'prop:diff'?: UndCodeBlockElement['diff'];
        /** Shows line numbers (not part of the copied text). */
        'line-numbers'?: boolean;
        'prop:lineNumbers'?: UndCodeBlockElement['lineNumbers'];
        /** Number of the first line with `line-numbers`. */
        'start-line'?: UndCodeBlockElement['startLine'];
        'prop:startLine'?: UndCodeBlockElement['startLine'];
        /** Wraps long lines instead of scrolling sideways. */
        wrap?: boolean;
        'prop:wrap'?: UndCodeBlockElement['wrap'];
        /** Shows a button that toggles `wrap`. */
        'wrap-toggle'?: boolean;
        'prop:wrapToggle'?: UndCodeBlockElement['wrapToggle'];
        /** Shows a copy button. */
        copyable?: boolean;
        'prop:copyable'?: UndCodeBlockElement['copyable'];
        /** Accessible name of the scrolling code area (localise it). */
        label?: UndCodeBlockElement['label'];
        'prop:label'?: UndCodeBlockElement['label'];
        /** Text of the copy button (localise it). */
        'copy-label'?: UndCodeBlockElement['copyLabel'];
        'prop:copyLabel'?: UndCodeBlockElement['copyLabel'];
        /** Text shown and announced after a successful copy (localise it). */
        'copied-label'?: UndCodeBlockElement['copiedLabel'];
        'prop:copiedLabel'?: UndCodeBlockElement['copiedLabel'];
        /** Message announced when the clipboard refuses the text (localise it). */
        'copy-failed-label'?: UndCodeBlockElement['copyFailedLabel'];
        'prop:copyFailedLabel'?: UndCodeBlockElement['copyFailedLabel'];
        /** Text of the wrap toggle (localise it). */
        'wrap-label'?: UndCodeBlockElement['wrapLabel'];
        'prop:wrapLabel'?: UndCodeBlockElement['wrapLabel'];
        'onUnd-copy'?: (event: CustomEvent<unknown>) => void;
        'onUnd-wrap-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-code-diff': SolidJSX.HTMLAttributes<UndCodeDiffElement> & {
        /** The original text. Leave it out (`null`) for an added file. */
        original?: UndCodeDiffElement['original'];
        'prop:original'?: UndCodeDiffElement['original'];
        /** The changed text. Leave it out (`null`) for a deleted file. */
        modified?: UndCodeDiffElement['modified'];
        'prop:modified'?: UndCodeDiffElement['modified'];
        /** File path shown in the header; its extension picks the highlighter. */
        path?: UndCodeDiffElement['path'];
        'prop:path'?: UndCodeDiffElement['path'];
        /** Path before a rename (shown as `old → new`). */
        'old-path'?: UndCodeDiffElement['oldPath'];
        'prop:oldPath'?: UndCodeDiffElement['oldPath'];
        /** Highlighter language, when the path does not tell (`ts`, `json`, `bash`...). */
        language?: UndCodeDiffElement['language'];
        'prop:language'?: UndCodeDiffElement['language'];
        /** `unified` (default) or `split` (old and new side by side). */
        'view-mode'?: UndCodeDiffElement['viewMode'];
        'prop:viewMode'?: UndCodeDiffElement['viewMode'];
        /** Unchanged lines shown around each change (default 3). */
        'context-lines'?: UndCodeDiffElement['contextLines'];
        'prop:contextLines'?: UndCodeDiffElement['contextLines'];
        /** Folds the file to its header. */
        collapsed?: boolean;
        'prop:collapsed'?: UndCodeDiffElement['collapsed'];
        /** Makes line numbers buttons that fire `und-line-click`. */
        'line-actions'?: boolean;
        'prop:lineActions'?: UndCodeDiffElement['lineActions'];
        /** Wraps long lines instead of scrolling sideways. */
        wrap?: boolean;
        'prop:wrap'?: UndCodeDiffElement['wrap'];
        /** Accessible name of the fold button when there is no path (localize it). */
        'toggle-label'?: UndCodeDiffElement['toggleLabel'];
        'prop:toggleLabel'?: UndCodeDiffElement['toggleLabel'];
        /** Built-in labels; set any of them to localize. */
        strings?: UndCodeDiffElement['strings'];
        'prop:strings'?: UndCodeDiffElement['strings'];
        'onUnd-toggle'?: (event: CustomEvent<{ collapsed: boolean }>) => void;
        'onUnd-line-click'?: (event: CustomEvent<unknown>) => void;
      };
      'und-collapsible': SolidJSX.HTMLAttributes<UndCollapsibleElement> & {
        /** Whether the content is shown. */
        open?: boolean;
        'prop:open'?: UndCollapsibleElement['open'];
        'onUnd-toggle'?: (event: CustomEvent<{ open: boolean }>) => void;
      };
      'und-combobox': SolidJSX.HTMLAttributes<UndComboboxElement> & {
        /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
        'open-on-focus'?: boolean;
        'prop:openOnFocus'?: UndComboboxElement['openOnFocus'];
        /** Most options shown at once (0: no limit). */
        'max-results'?: UndComboboxElement['maxResults'];
        'prop:maxResults'?: UndComboboxElement['maxResults'];
        /** Hides the label (and description) visually; the label stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndComboboxElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndComboboxElement['optional'];
        /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
        status?: UndComboboxElement['status'];
        'prop:status'?: UndComboboxElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndComboboxElement['statusMessage'];
        'prop:statusMessage'?: UndComboboxElement['statusMessage'];
        /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
        'status-variant'?: UndComboboxElement['statusVariant'];
        'prop:statusVariant'?: UndComboboxElement['statusVariant'];
        /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
        value?: UndComboboxElement['value'];
        'prop:value'?: UndComboboxElement['value'];
        /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
        label?: UndComboboxElement['label'];
        'prop:label'?: UndComboboxElement['label'];
        /** Help text under the label, announced as the input's description. */
        description?: UndComboboxElement['description'];
        'prop:description'?: UndComboboxElement['description'];
        /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
        error?: UndComboboxElement['error'];
        'prop:error'?: UndComboboxElement['error'];
        /** Placeholder text of the input. */
        placeholder?: UndComboboxElement['placeholder'];
        'prop:placeholder'?: UndComboboxElement['placeholder'];
        /** Form field name. */
        name?: UndComboboxElement['name'];
        'prop:name'?: UndComboboxElement['name'];
        /** Size of the control. */
        size?: UndComboboxElement['size'];
        'prop:size'?: UndComboboxElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndComboboxElement['disabled'];
        /** Requires a non-empty value. */
        required?: boolean;
        'prop:required'?: UndComboboxElement['required'];
        /** Whether the listbox is open. */
        open?: boolean;
        'prop:open'?: UndComboboxElement['open'];
        /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
        filter?: UndComboboxElement['filter'];
        'prop:filter'?: UndComboboxElement['filter'];
        /** Accept free text as the value instead of only listed options. */
        'allow-custom-value'?: boolean;
        'prop:allowCustomValue'?: UndComboboxElement['allowCustomValue'];
        /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
        loading?: boolean;
        'prop:loading'?: UndComboboxElement['loading'];
        /** Delay in ms before `und-search` fires after typing (0 fires at once). */
        debounce?: UndComboboxElement['debounce'];
        'prop:debounce'?: UndComboboxElement['debounce'];
        /** Text shown (and announced) when no option matches. */
        'no-results-text'?: UndComboboxElement['noResultsText'];
        'prop:noResultsText'?: UndComboboxElement['noResultsText'];
        /** Text shown while `loading`. */
        'loading-text'?: UndComboboxElement['loadingText'];
        'prop:loadingText'?: UndComboboxElement['loadingText'];
        /** Options as data. When set, light-DOM options are ignored. */
        options?: UndComboboxElement['options'];
        'prop:options'?: UndComboboxElement['options'];
        /** The text currently in the input. */
        inputValue?: UndComboboxElement['inputValue'];
        'prop:inputValue'?: UndComboboxElement['inputValue'];
        /** Builds the polite announcement for the number of visible options. Override it to localise. */
        resultsMessage?: UndComboboxElement['resultsMessage'];
        'prop:resultsMessage'?: UndComboboxElement['resultsMessage'];
        'onChange'?: (event: Event) => void;
        'onInput'?: (event: Event) => void;
        'onUnd-search'?: (event: CustomEvent<unknown>) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-command-palette': SolidJSX.HTMLAttributes<UndCommandPaletteElement> & {
        /** Inline: starts with the first command active, so Enter runs it straight away (a modal palette always does). */
        'highlight-first'?: boolean;
        'prop:highlightFirst'?: UndCommandPaletteElement['highlightFirst'];
        /** Renders the palette in the page flow, always open, instead of as a modal dialog. Choosing a command fires `und-select` and keeps it open. */
        inline?: boolean;
        'prop:inline'?: UndCommandPaletteElement['inline'];
        /** The current choice in picker mode: the command with this value shows a check mark and is active when the palette opens. */
        value?: UndCommandPaletteElement['value'];
        'prop:value'?: UndCommandPaletteElement['value'];
        /** The commands, instead of `<option>` children. */
        commands?: UndCommandPaletteElement['commands'];
        'prop:commands'?: UndCommandPaletteElement['commands'];
        /** Decides which commands match the typed text. Defaults to defaultPaletteFilter. */
        filter?: UndCommandPaletteElement['filter'];
        'prop:filter'?: UndCommandPaletteElement['filter'];
        /** Texts of the footer hints. */
        hints?: UndCommandPaletteElement['hints'];
        'prop:hints'?: UndCommandPaletteElement['hints'];
        /** Replaces the footer hints with your own key caps and labels, such as `[{ keys: ['↵'], label: 'Ask' }]`. */
        hintItems?: UndCommandPaletteElement['hintItems'];
        'prop:hintItems'?: UndCommandPaletteElement['hintItems'];
        /** Builds the spoken result count ("3 results"), announced as the search text changes. */
        resultCountLabel?: UndCommandPaletteElement['resultCountLabel'];
        'prop:resultCountLabel'?: UndCommandPaletteElement['resultCountLabel'];
        /** Placeholder of the search field. */
        placeholder?: UndCommandPaletteElement['placeholder'];
        'prop:placeholder'?: UndCommandPaletteElement['placeholder'];
        /** Accessible name of the search field. */
        'search-label'?: UndCommandPaletteElement['searchLabel'];
        'prop:searchLabel'?: UndCommandPaletteElement['searchLabel'];
        /** Text shown (and announced) when nothing matches. */
        'empty-label'?: UndCommandPaletteElement['emptyLabel'];
        'prop:emptyLabel'?: UndCommandPaletteElement['emptyLabel'];
        /** Opens and closes the palette with a keyboard shortcut anywhere on the page. Off unless set. */
        hotkey?: boolean;
        'prop:hotkey'?: UndCommandPaletteElement['hotkey'];
        /** The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd. */
        'hotkey-combo'?: UndCommandPaletteElement['hotkeyCombo'];
        'prop:hotkeyCombo'?: UndCommandPaletteElement['hotkeyCombo'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndCommandPaletteElement['label'];
        'prop:label'?: UndCommandPaletteElement['label'];
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndCommandPaletteElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndCommandPaletteElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
        variant?: UndCommandPaletteElement['variant'];
        'prop:variant'?: UndCommandPaletteElement['variant'];
        /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
        purpose?: UndCommandPaletteElement['purpose'];
        'prop:purpose'?: UndCommandPaletteElement['purpose'];
        /** Draws a hairline between the header (title and description) and the body. */
        'header-divider'?: boolean;
        'prop:headerDivider'?: UndCommandPaletteElement['headerDivider'];
        /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
        presentation?: UndCommandPaletteElement['presentation'];
        'prop:presentation'?: UndCommandPaletteElement['presentation'];
        /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
        width?: UndCommandPaletteElement['width'];
        'prop:width'?: UndCommandPaletteElement['width'];
        /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
        'max-height'?: UndCommandPaletteElement['maxHeight'];
        'prop:maxHeight'?: UndCommandPaletteElement['maxHeight'];
        /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
        size?: UndCommandPaletteElement['size'];
        'prop:size'?: UndCommandPaletteElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndCommandPaletteElement['closedBy'];
        'prop:closedBy'?: UndCommandPaletteElement['closedBy'];
        /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
        description?: UndCommandPaletteElement['description'];
        'prop:description'?: UndCommandPaletteElement['description'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
        'initial-focus'?: UndCommandPaletteElement['initialFocus'];
        'prop:initialFocus'?: UndCommandPaletteElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndCommandPaletteElement['closeLabel'];
        'prop:closeLabel'?: UndCommandPaletteElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndCommandPaletteElement['noCloseButton'];
        /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndCommandPaletteElement['labelHidden'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndCommandPaletteElement['returnValue'];
        'prop:returnValue'?: UndCommandPaletteElement['returnValue'];
        'onUnd-select'?: (event: CustomEvent<{ value: string; label: string }>) => void;
        'onUnd-query-change'?: (event: CustomEvent<{ query: string }>) => void;
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-comment-pin': SolidJSX.HTMLAttributes<UndCommentPinElement> & {
        /** Accessible name of the button and its tooltip ("Open comment from Maya Chen"). */
        label?: UndCommentPinElement['label'];
        'prop:label'?: UndCommentPinElement['label'];
        /** Pin height: `sm` 28px (default), `md` 32px, `lg` 36px. */
        size?: UndCommentPinElement['size'];
        'prop:size'?: UndCommentPinElement['size'];
        /** Threads this pin stands for; above one, the grouped look with the total. */
        'thread-count'?: UndCommentPinElement['threadCount'];
        'prop:threadCount'?: UndCommentPinElement['threadCount'];
        /** Threads with unread activity; above zero, an accent dot (capped at `thread-count`). */
        'unread-count'?: UndCommentPinElement['unreadCount'];
        'prop:unreadCount'?: UndCommentPinElement['unreadCount'];
        /** Draws the pin as the current target (a 2px accent ring). Visual only. */
        highlighted?: boolean;
        'prop:highlighted'?: UndCommentPinElement['highlighted'];
        /** Makes the pin unavailable (it stays focusable and is announced as disabled). */
        disabled?: boolean;
        'prop:disabled'?: UndCommentPinElement['disabled'];
        /** Participants, lead first; when unset, the `und-avatar` children are read. */
        participants?: UndCommentPinElement['participants'];
        'prop:participants'?: UndCommentPinElement['participants'];
      };
      'und-complex-select': SolidJSX.HTMLAttributes<UndComplexSelectElement> & {
        /** Where the content opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
        presentation?: UndComplexSelectElement['presentation'];
        'prop:presentation'?: UndComplexSelectElement['presentation'];
        /** Visible label text; also names the trigger and the popup. */
        label?: UndComplexSelectElement['label'];
        'prop:label'?: UndComplexSelectElement['label'];
        /** Help text under the label. */
        description?: UndComplexSelectElement['description'];
        'prop:description'?: UndComplexSelectElement['description'];
        /** Error message shown under the trigger. */
        error?: UndComplexSelectElement['error'];
        'prop:error'?: UndComplexSelectElement['error'];
        /** Trigger text while `trigger-label` is empty. */
        placeholder?: UndComplexSelectElement['placeholder'];
        'prop:placeholder'?: UndComplexSelectElement['placeholder'];
        /** What the trigger shows: the current value in words. */
        'trigger-label'?: UndComplexSelectElement['triggerLabel'];
        'prop:triggerLabel'?: UndComplexSelectElement['triggerLabel'];
        /** Size of the trigger. */
        size?: UndComplexSelectElement['size'];
        'prop:size'?: UndComplexSelectElement['size'];
        /** Disables the trigger. */
        disabled?: boolean;
        'prop:disabled'?: UndComplexSelectElement['disabled'];
        /** Shows the "required" marker after the label. */
        required?: boolean;
        'prop:required'?: UndComplexSelectElement['required'];
        /** Whether the popup is open. */
        open?: boolean;
        'prop:open'?: UndComplexSelectElement['open'];
        /** Where the popup opens relative to the trigger. */
        placement?: UndComplexSelectElement['placement'];
        'prop:placement'?: UndComplexSelectElement['placement'];
        /** Look of the trigger: `default` or `ghost`. */
        variant?: UndComplexSelectElement['variant'];
        'prop:variant'?: UndComplexSelectElement['variant'];
        /** Hides the label visually; it stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndComplexSelectElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndComplexSelectElement['optional'];
        /** Non-blocking status: `warning` or `success`. */
        status?: UndComplexSelectElement['status'];
        'prop:status'?: UndComplexSelectElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndComplexSelectElement['statusMessage'];
        'prop:statusMessage'?: UndComplexSelectElement['statusMessage'];
        /** Where the status or error message sits: `attached`, `detached` or `tooltip`. */
        'status-variant'?: UndComplexSelectElement['statusVariant'];
        'prop:statusVariant'?: UndComplexSelectElement['statusVariant'];
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-context-menu': SolidJSX.HTMLAttributes<UndContextMenuElement> & {
        /** Id of the element that opens the menu, in the same tree. Defaults to the parent element. */
        for?: UndContextMenuElement['htmlFor'];
        'prop:htmlFor'?: UndContextMenuElement['htmlFor'];
        /** Leaves the browser's own context menu alone. */
        disabled?: boolean;
        'prop:disabled'?: UndContextMenuElement['disabled'];
        /** Accessible name of the menu. Defaults to the trigger's name. */
        label?: UndContextMenuElement['label'];
        'prop:label'?: UndContextMenuElement['label'];
        /** Whether the menu is open. */
        open?: boolean;
        'prop:open'?: UndContextMenuElement['open'];
        /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
        placement?: UndContextMenuElement['placement'];
        'prop:placement'?: UndContextMenuElement['placement'];
        /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
        presentation?: UndContextMenuElement['presentation'];
        'prop:presentation'?: UndContextMenuElement['presentation'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
        'onUnd-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
      };
      'und-date-input': SolidJSX.HTMLAttributes<UndDateInputElement> & {
        /** The date, `YYYY-MM-DD`, or empty. */
        value?: UndDateInputElement['value'];
        'prop:value'?: UndDateInputElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndDateInputElement['defaultValue'];
        'prop:defaultValue'?: UndDateInputElement['defaultValue'];
        /** Earliest allowed date, `YYYY-MM-DD`. */
        min?: UndDateInputElement['min'];
        'prop:min'?: UndDateInputElement['min'];
        /** Latest allowed date, `YYYY-MM-DD`. */
        max?: UndDateInputElement['max'];
        'prop:max'?: UndDateInputElement['max'];
        /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
        locale?: UndDateInputElement['locale'];
        'prop:locale'?: UndDateInputElement['locale'];
        /** Shows a clear button while the field has a value. */
        clearable?: boolean;
        'prop:clearable'?: UndDateInputElement['clearable'];
        /** Formats the date shown while the field is not focused. Receives `YYYY-MM-DD`. Typing still uses the locale text. */
        formatDate?: UndDateInputElement['formatDate'];
        'prop:formatDate'?: UndDateInputElement['formatDate'];
        /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. `date` (`Mar 21, 2026`), `date_long` (`March 21, 2026`), `date_weekday` (`Sat, Mar 21, 2026`) and `system_date` (`2026-03-21`) are display formats: the field shows them while it is not focused and switches to the editable locale text on focus. */
        format?: UndDateInputElement['format'];
        'prop:format'?: UndDateInputElement['format'];
        /** Size of the field. */
        size?: UndDateInputElement['size'];
        'prop:size'?: UndDateInputElement['size'];
        /** Makes the value read-only (the calendar button is disabled). */
        readonly?: boolean;
        'prop:readOnly'?: UndDateInputElement['readOnly'];
        /** Placeholder. Defaults to the format pattern, such as `dd/mm/yyyy`. */
        placeholder?: UndDateInputElement['placeholder'];
        'prop:placeholder'?: UndDateInputElement['placeholder'];
        /** Autofill hint, for example `bday`. Off by default. */
        autocomplete?: UndDateInputElement['autocomplete'];
        'prop:autocomplete'?: UndDateInputElement['autocomplete'];
        /** First day of the week in the calendar, 0 (Sunday) to 6. */
        'week-start'?: UndDateInputElement['weekStart'];
        'prop:weekStart'?: UndDateInputElement['weekStart'];
        /** Months shown side by side in the calendar (1 to 3). */
        months?: UndDateInputElement['months'];
        'prop:months'?: UndDateInputElement['months'];
        /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
        isDateDisabled?: UndDateInputElement['isDateDisabled'];
        'prop:isDateDisabled'?: UndDateInputElement['isDateDisabled'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndDateInputElement['label'];
        'prop:label'?: UndDateInputElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndDateInputElement['description'];
        'prop:description'?: UndDateInputElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndDateInputElement['error'];
        'prop:error'?: UndDateInputElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndDateInputElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndDateInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndDateInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndDateInputElement['name'];
        'prop:name'?: UndDateInputElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndDateInputElement['status'];
        'prop:status'?: UndDateInputElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndDateInputElement['statusMessage'];
        'prop:statusMessage'?: UndDateInputElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndDateInputElement['statusVariant'];
        'prop:statusVariant'?: UndDateInputElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndDateInputElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndDateInputElement['labelTooltip'];
        'prop:labelTooltip'?: UndDateInputElement['labelTooltip'];
        'onUnd-change'?: (event: CustomEvent<{ value: string }>) => void;
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-date-range-input': SolidJSX.HTMLAttributes<UndDateRangeInputElement> & {
        /** Shows a clear button while the range is set. */
        clearable?: boolean;
        'prop:clearable'?: UndDateRangeInputElement['clearable'];
        /** Range start, `YYYY-MM-DD`, or empty. */
        start?: UndDateRangeInputElement['start'];
        'prop:start'?: UndDateRangeInputElement['start'];
        /** Range end, `YYYY-MM-DD`, or empty. */
        end?: UndDateRangeInputElement['end'];
        'prop:end'?: UndDateRangeInputElement['end'];
        /** Start restored on form reset (defaults to the initial `start`). */
        'default-start'?: UndDateRangeInputElement['defaultStart'];
        'prop:defaultStart'?: UndDateRangeInputElement['defaultStart'];
        /** End restored on form reset (defaults to the initial `end`). */
        'default-end'?: UndDateRangeInputElement['defaultEnd'];
        'prop:defaultEnd'?: UndDateRangeInputElement['defaultEnd'];
        /** Earliest allowed date, `YYYY-MM-DD`. */
        min?: UndDateRangeInputElement['min'];
        'prop:min'?: UndDateRangeInputElement['min'];
        /** Latest allowed date, `YYYY-MM-DD`. */
        max?: UndDateRangeInputElement['max'];
        'prop:max'?: UndDateRangeInputElement['max'];
        /** BCP 47 tag for the text format and the calendar. Defaults to the page language. */
        locale?: UndDateRangeInputElement['locale'];
        'prop:locale'?: UndDateRangeInputElement['locale'];
        /** `locale` shows and parses the locale order; `iso` shows `yyyy-mm-dd`. */
        format?: UndDateRangeInputElement['format'];
        'prop:format'?: UndDateRangeInputElement['format'];
        /** Size of the field. */
        size?: UndDateRangeInputElement['size'];
        'prop:size'?: UndDateRangeInputElement['size'];
        /** Makes the values read-only. */
        readonly?: boolean;
        'prop:readOnly'?: UndDateRangeInputElement['readOnly'];
        /** Prompt shown while the range is empty and the field is not being edited. Defaults to "Select date range". */
        placeholder?: UndDateRangeInputElement['placeholder'];
        'prop:placeholder'?: UndDateRangeInputElement['placeholder'];
        /** First day of the week in the calendar, 0 (Sunday) to 6. */
        'week-start'?: UndDateRangeInputElement['weekStart'];
        'prop:weekStart'?: UndDateRangeInputElement['weekStart'];
        /** Months shown side by side in the calendar (1 to 3). Two is the default. */
        months?: UndDateRangeInputElement['months'];
        'prop:months'?: UndDateRangeInputElement['months'];
        /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
        isDateDisabled?: UndDateRangeInputElement['isDateDisabled'];
        'prop:isDateDisabled'?: UndDateRangeInputElement['isDateDisabled'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndDateRangeInputElement['label'];
        'prop:label'?: UndDateRangeInputElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndDateRangeInputElement['description'];
        'prop:description'?: UndDateRangeInputElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndDateRangeInputElement['error'];
        'prop:error'?: UndDateRangeInputElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndDateRangeInputElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndDateRangeInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndDateRangeInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndDateRangeInputElement['name'];
        'prop:name'?: UndDateRangeInputElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndDateRangeInputElement['status'];
        'prop:status'?: UndDateRangeInputElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndDateRangeInputElement['statusMessage'];
        'prop:statusMessage'?: UndDateRangeInputElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndDateRangeInputElement['statusVariant'];
        'prop:statusVariant'?: UndDateRangeInputElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndDateRangeInputElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndDateRangeInputElement['labelTooltip'];
        'prop:labelTooltip'?: UndDateRangeInputElement['labelTooltip'];
        'onUnd-change'?: (event: CustomEvent<{ start: string; end: string }>) => void;
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-date-time-input': SolidJSX.HTMLAttributes<UndDateTimeInputElement> & {
        /** The local date and time, `YYYY-MM-DDTHH:MM`, or empty. */
        value?: UndDateTimeInputElement['value'];
        'prop:value'?: UndDateTimeInputElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndDateTimeInputElement['defaultValue'];
        'prop:defaultValue'?: UndDateTimeInputElement['defaultValue'];
        /** Validation status that does not block submission: `error`, `warning` or `success`. Both parts take the status colour and the message shows in a box under the row. */
        status?: UndDateTimeInputElement['status'];
        'prop:status'?: UndDateTimeInputElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndDateTimeInputElement['statusMessage'];
        'prop:statusMessage'?: UndDateTimeInputElement['statusMessage'];
        /** Shows a clear button in the date part while there is a value; it clears both parts. */
        clearable?: boolean;
        'prop:clearable'?: UndDateTimeInputElement['clearable'];
        /** Display format of the date part (`locale`, `iso`, `date`, `date_long`, `date_weekday`, `system_date`). */
        format?: UndDateTimeInputElement['format'];
        'prop:format'?: UndDateTimeInputElement['format'];
        /** Visible label of the group. */
        label?: UndDateTimeInputElement['label'];
        'prop:label'?: UndDateTimeInputElement['label'];
        /** Help text, referenced by `aria-describedby`. */
        description?: UndDateTimeInputElement['description'];
        'prop:description'?: UndDateTimeInputElement['description'];
        /** Error message shown under the group, after a visually hidden "Error:". */
        error?: UndDateTimeInputElement['error'];
        'prop:error'?: UndDateTimeInputElement['error'];
        /** Requires both parts. */
        required?: boolean;
        'prop:required'?: UndDateTimeInputElement['required'];
        /** Disables both parts. */
        disabled?: boolean;
        'prop:disabled'?: UndDateTimeInputElement['disabled'];
        /** Makes both parts read-only. */
        readonly?: boolean;
        'prop:readOnly'?: UndDateTimeInputElement['readOnly'];
        /** Name submitted with the form data (`YYYY-MM-DDTHH:MM`). */
        name?: UndDateTimeInputElement['name'];
        'prop:name'?: UndDateTimeInputElement['name'];
        /** Earliest allowed date-time, `YYYY-MM-DDTHH:MM`. */
        min?: UndDateTimeInputElement['min'];
        'prop:min'?: UndDateTimeInputElement['min'];
        /** Latest allowed date-time, `YYYY-MM-DDTHH:MM`. */
        max?: UndDateTimeInputElement['max'];
        'prop:max'?: UndDateTimeInputElement['max'];
        /** BCP 47 tag for both parts. Defaults to the page language. */
        locale?: UndDateTimeInputElement['locale'];
        'prop:locale'?: UndDateTimeInputElement['locale'];
        /** `auto`, `12` or `24` for the time part. */
        'hour-cycle'?: UndDateTimeInputElement['hourCycle'];
        'prop:hourCycle'?: UndDateTimeInputElement['hourCycle'];
        /** Size of both parts. */
        size?: UndDateTimeInputElement['size'];
        'prop:size'?: UndDateTimeInputElement['size'];
        /** First day of the week in the calendar. */
        'week-start'?: UndDateTimeInputElement['weekStart'];
        'prop:weekStart'?: UndDateTimeInputElement['weekStart'];
        /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. */
        isDateDisabled?: UndDateTimeInputElement['isDateDisabled'];
        'prop:isDateDisabled'?: UndDateTimeInputElement['isDateDisabled'];
        'onUnd-change'?: (event: CustomEvent<{ value: string }>) => void;
      };
      'und-dialog': SolidJSX.HTMLAttributes<UndDialogElement> & {
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndDialogElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndDialogElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
        variant?: UndDialogElement['variant'];
        'prop:variant'?: UndDialogElement['variant'];
        /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
        purpose?: UndDialogElement['purpose'];
        'prop:purpose'?: UndDialogElement['purpose'];
        /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
        inline?: boolean;
        'prop:inline'?: UndDialogElement['inline'];
        /** Draws a hairline between the header (title and description) and the body. */
        'header-divider'?: boolean;
        'prop:headerDivider'?: UndDialogElement['headerDivider'];
        /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
        presentation?: UndDialogElement['presentation'];
        'prop:presentation'?: UndDialogElement['presentation'];
        /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
        width?: UndDialogElement['width'];
        'prop:width'?: UndDialogElement['width'];
        /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
        'max-height'?: UndDialogElement['maxHeight'];
        'prop:maxHeight'?: UndDialogElement['maxHeight'];
        /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
        size?: UndDialogElement['size'];
        'prop:size'?: UndDialogElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDialogElement['closedBy'];
        'prop:closedBy'?: UndDialogElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDialogElement['label'];
        'prop:label'?: UndDialogElement['label'];
        /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
        description?: UndDialogElement['description'];
        'prop:description'?: UndDialogElement['description'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
        'initial-focus'?: UndDialogElement['initialFocus'];
        'prop:initialFocus'?: UndDialogElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDialogElement['closeLabel'];
        'prop:closeLabel'?: UndDialogElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDialogElement['noCloseButton'];
        /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndDialogElement['labelHidden'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndDialogElement['returnValue'];
        'prop:returnValue'?: UndDialogElement['returnValue'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-divider': SolidJSX.HTMLAttributes<UndDividerElement> & {
        /** Direction of the line. */
        orientation?: UndDividerElement['orientation'];
        'prop:orientation'?: UndDividerElement['orientation'];
        /** Weight of the line: `subtle` (default) or `strong`. */
        variant?: UndDividerElement['variant'];
        'prop:variant'?: UndDividerElement['variant'];
        /** Reaches past the container padding to its edges (`--und-divider-bleed`). */
        'full-bleed'?: boolean;
        'prop:fullBleed'?: UndDividerElement['fullBleed'];
        /** Purely visual: hides the divider from assistive technology. */
        decorative?: boolean;
        'prop:decorative'?: UndDividerElement['decorative'];
      };
      'und-drawer': SolidJSX.HTMLAttributes<UndDrawerElement> & {
        /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
        placement?: UndDrawerElement['placement'];
        'prop:placement'?: UndDrawerElement['placement'];
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndDrawerElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndDrawerElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
        variant?: UndDrawerElement['variant'];
        'prop:variant'?: UndDrawerElement['variant'];
        /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
        purpose?: UndDrawerElement['purpose'];
        'prop:purpose'?: UndDrawerElement['purpose'];
        /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
        inline?: boolean;
        'prop:inline'?: UndDrawerElement['inline'];
        /** Draws a hairline between the header (title and description) and the body. */
        'header-divider'?: boolean;
        'prop:headerDivider'?: UndDrawerElement['headerDivider'];
        /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
        presentation?: UndDrawerElement['presentation'];
        'prop:presentation'?: UndDrawerElement['presentation'];
        /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
        width?: UndDrawerElement['width'];
        'prop:width'?: UndDrawerElement['width'];
        /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
        'max-height'?: UndDrawerElement['maxHeight'];
        'prop:maxHeight'?: UndDrawerElement['maxHeight'];
        /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
        size?: UndDrawerElement['size'];
        'prop:size'?: UndDrawerElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDrawerElement['closedBy'];
        'prop:closedBy'?: UndDrawerElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDrawerElement['label'];
        'prop:label'?: UndDrawerElement['label'];
        /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
        description?: UndDrawerElement['description'];
        'prop:description'?: UndDrawerElement['description'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
        'initial-focus'?: UndDrawerElement['initialFocus'];
        'prop:initialFocus'?: UndDrawerElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDrawerElement['closeLabel'];
        'prop:closeLabel'?: UndDrawerElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDrawerElement['noCloseButton'];
        /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndDrawerElement['labelHidden'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndDrawerElement['returnValue'];
        'prop:returnValue'?: UndDrawerElement['returnValue'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-empty-state': SolidJSX.HTMLAttributes<UndEmptyStateElement> & {
        /** Heading text (use the `heading` slot for rich content). */
        heading?: UndEmptyStateElement['heading'];
        'prop:heading'?: UndEmptyStateElement['heading'];
        /** Outline level of the heading, 1 to 6. */
        'heading-level'?: UndEmptyStateElement['headingLevel'];
        'prop:headingLevel'?: UndEmptyStateElement['headingLevel'];
        /** Tighter spacing and smaller text for a panel, a table cell or a popover; the actions stack. */
        compact?: boolean;
        'prop:compact'?: UndEmptyStateElement['compact'];
      };
      'und-file-input': SolidJSX.HTMLAttributes<UndFileInputElement> & {
        /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
        accept?: UndFileInputElement['accept'];
        'prop:accept'?: UndFileInputElement['accept'];
        /** Allows choosing and dropping several files. */
        multiple?: boolean;
        'prop:multiple'?: UndFileInputElement['multiple'];
        /** Largest accepted size of one file, in bytes. */
        'max-size'?: UndFileInputElement['maxSize'];
        'prop:maxSize'?: UndFileInputElement['maxSize'];
        /** Largest number of files (with `multiple`). */
        'max-files'?: UndFileInputElement['maxFiles'];
        'prop:maxFiles'?: UndFileInputElement['maxFiles'];
        /** Prompt text in the drop zone, replacing the built-in "Drag a file here or click to browse". */
        placeholder?: UndFileInputElement['placeholder'];
        'prop:placeholder'?: UndFileInputElement['placeholder'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndFileInputElement['label'];
        'prop:label'?: UndFileInputElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndFileInputElement['description'];
        'prop:description'?: UndFileInputElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndFileInputElement['error'];
        'prop:error'?: UndFileInputElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndFileInputElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndFileInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndFileInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndFileInputElement['name'];
        'prop:name'?: UndFileInputElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndFileInputElement['status'];
        'prop:status'?: UndFileInputElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndFileInputElement['statusMessage'];
        'prop:statusMessage'?: UndFileInputElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndFileInputElement['statusVariant'];
        'prop:statusVariant'?: UndFileInputElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndFileInputElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndFileInputElement['labelTooltip'];
        'prop:labelTooltip'?: UndFileInputElement['labelTooltip'];
        'onChange'?: (event: Event) => void;
        'onUnd-reject'?: (event: CustomEvent<unknown>) => void;
      };
      'und-form-field': SolidJSX.HTMLAttributes<UndFormFieldElement> & {
        /** Visible label text. */
        label?: UndFormFieldElement['label'];
        'prop:label'?: UndFormFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndFormFieldElement['description'];
        'prop:description'?: UndFormFieldElement['description'];
        /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
        error?: UndFormFieldElement['error'];
        'prop:error'?: UndFormFieldElement['error'];
        /** Marks the control required (also sets `required` on a native control). */
        required?: boolean;
        'prop:required'?: UndFormFieldElement['required'];
        /** Shows an "Optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndFormFieldElement['optional'];
        /** Non-blocking status: `warning` or `success` (or `error`, which marks the control invalid without a custom validity message). A non-empty `error` always wins. */
        status?: UndFormFieldElement['status'];
        'prop:status'?: UndFormFieldElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndFormFieldElement['statusMessage'];
        'prop:statusMessage'?: UndFormFieldElement['statusMessage'];
        /** `detached` (default: its own box with an icon) or `attached` (tucked under a bordered control such as a native input styled as a text field). */
        'status-variant'?: UndFormFieldElement['statusVariant'];
        'prop:statusVariant'?: UndFormFieldElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndFormFieldElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader). */
        'label-tooltip'?: UndFormFieldElement['labelTooltip'];
        'prop:labelTooltip'?: UndFormFieldElement['labelTooltip'];
        /** Shows the label as disabled (and disables a native control inside). */
        disabled?: boolean;
        'prop:disabled'?: UndFormFieldElement['disabled'];
      };
      'und-form-layout': SolidJSX.HTMLAttributes<UndFormLayoutElement> & {
        /** Field arrangement: `vertical` (stacked, labels on top), `horizontal` (one equal column per field) or `horizontal-labels` (a label column, stacking when narrow; same as the default). Overrides `labels`. */
        direction?: UndFormLayoutElement['direction'];
        'prop:direction'?: UndFormLayoutElement['direction'];
        /** Label position: `side` (default, a label column) or `top` (always stacked). */
        labels?: UndFormLayoutElement['labels'];
        'prop:labels'?: UndFormLayoutElement['labels'];
      };
      'und-grid': SolidJSX.HTMLAttributes<UndGridElement> & {
        /** A fixed number of equal columns (1 to 12). Unset: columns adapt to `min`. */
        columns?: UndGridElement['columns'];
        'prop:columns'?: UndGridElement['columns'];
        /** Minimum column width of the responsive grid: `xs`, `sm`, `md` (default), `lg`, `xl`, or a number of pixels such as `240`. */
        min?: UndGridElement['min'];
        'prop:min'?: UndGridElement['min'];
        /** Gap between cells, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
        gap?: UndGridElement['gap'];
        'prop:gap'?: UndGridElement['gap'];
        /** Gap between rows, a space step. Wins over `gap` for rows. */
        'row-gap'?: UndGridElement['rowGap'];
        'prop:rowGap'?: UndGridElement['rowGap'];
        /** Gap between columns, a space step. Wins over `gap` for columns. */
        'column-gap'?: UndGridElement['columnGap'];
        'prop:columnGap'?: UndGridElement['columnGap'];
        /** Cross-axis alignment of the items. */
        'align-items'?: UndGridElement['alignItems'];
        'prop:alignItems'?: UndGridElement['alignItems'];
        /** Inline-axis alignment of the items in their cells. */
        'justify-items'?: UndGridElement['justifyItems'];
        'prop:justifyItems'?: UndGridElement['justifyItems'];
        /** Back-fills holes left by wide items (visual order may differ from DOM order). */
        dense?: boolean;
        'prop:dense'?: UndGridElement['dense'];
        /** Caps the number of responsive columns (1 to 12). The columns that are present still fill the row, so a single column on a phone is full width. Ignored when `columns` is set. */
        'max-columns'?: UndGridElement['maxColumns'];
        'prop:maxColumns'?: UndGridElement['maxColumns'];
        /** Responsive tracks: `fit` (default) stretches the items to fill the row, `fill` keeps empty tracks so every column has the same width. */
        repeat?: UndGridElement['repeat'];
        'prop:repeat'?: UndGridElement['repeat'];
        /** Height of every implicit row in pixels (`grid-auto-rows`), for masonry-like layouts with `und-grid-item row-span`. */
        'row-height'?: UndGridElement['rowHeight'];
        'prop:rowHeight'?: UndGridElement['rowHeight'];
      };
      'und-grid-item': SolidJSX.HTMLAttributes<UndGridItemElement> & {
        /** Columns to span (1 to 12), or `full` for the whole row. */
        span?: UndGridItemElement['span'];
        'prop:span'?: UndGridItemElement['span'];
        /** Rows to span (1 to 6). */
        'row-span'?: UndGridItemElement['rowSpan'];
        'prop:rowSpan'?: UndGridItemElement['rowSpan'];
      };
      'und-heading': SolidJSX.HTMLAttributes<UndHeadingElement> & {
        /** Outline level, 1 to 6. It becomes the element (`h1` to `h6`); anything else falls back to 2. */
        level?: UndHeadingElement['level'];
        'prop:level'?: UndHeadingElement['level'];
        /** Visual size. Defaults by level (1 `xl`, 2 `lg`, 3 `md`, 4 `sm`, 5 `xs`, 6 `2xs`). */
        size?: UndHeadingElement['size'];
        'prop:size'?: UndHeadingElement['size'];
        /** Display type (`display-1` largest to `display-3`); wins over `size`. */
        type?: UndHeadingElement['type'];
        'prop:type'?: UndHeadingElement['type'];
        /** Color intent. */
        tone?: UndHeadingElement['tone'];
        'prop:tone'?: UndHeadingElement['tone'];
        /** Font weight. Unset keeps the weight of the size (semibold, or regular for display types). */
        weight?: UndHeadingElement['weight'];
        'prop:weight'?: UndHeadingElement['weight'];
        /** Text alignment (logical: `start`, `center`, `end`). */
        align?: UndHeadingElement['align'];
        'prop:align'?: UndHeadingElement['align'];
        /** Line wrapping (default `balance`). */
        'text-wrap'?: UndHeadingElement['textWrap'];
        'prop:textWrap'?: UndHeadingElement['textWrap'];
        /** Clamps the heading to this many lines with an ellipsis (visual only). */
        lines?: UndHeadingElement['lines'];
        'prop:lines'?: UndHeadingElement['lines'];
        /** Draws a line through the text. */
        strikethrough?: boolean;
        'prop:strikethrough'?: UndHeadingElement['strikethrough'];
      };
      'und-hover-card': SolidJSX.HTMLAttributes<UndHoverCardElement> & {
        /** Whether the card is visible. Set it to show or hide the card from code. */
        open?: boolean;
        'prop:open'?: UndHoverCardElement['open'];
        /** Id of the trigger element, in the same tree. Defaults to the previous sibling element. */
        for?: UndHoverCardElement['htmlFor'];
        'prop:htmlFor'?: UndHoverCardElement['htmlFor'];
        /** Preferred side; flips when there is not enough room. */
        placement?: UndHoverCardElement['placement'];
        'prop:placement'?: UndHoverCardElement['placement'];
        /** Gap between the trigger and the card, in pixels. */
        offset?: UndHoverCardElement['offset'];
        'prop:offset'?: UndHoverCardElement['offset'];
        /** Hover delay before showing, in ms. Keyboard focus shows it after the same delay. */
        'open-delay'?: UndHoverCardElement['openDelay'];
        'prop:openDelay'?: UndHoverCardElement['openDelay'];
        /** Delay before hiding after the pointer or focus leaves, in ms. */
        'close-delay'?: UndHoverCardElement['closeDelay'];
        'prop:closeDelay'?: UndHoverCardElement['closeDelay'];
        /** Stops the card from showing. */
        disabled?: boolean;
        'prop:disabled'?: UndHoverCardElement['disabled'];
        /** Accessible name of the card (for example "Asha Rao, profile preview"). */
        label?: UndHoverCardElement['label'];
        'prop:label'?: UndHoverCardElement['label'];
        /** Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone. */
        indication?: UndHoverCardElement['indication'];
        'prop:indication'?: UndHoverCardElement['indication'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      };
      'und-icon': SolidJSX.HTMLAttributes<UndIconElement> & {
        /** Name of a registered icon. */
        name?: UndIconElement['name'];
        'prop:name'?: UndIconElement['name'];
        /** An icon given directly (property only): path data, an array of `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`. */
        definition?: UndIconElement['definition'];
        'prop:definition'?: UndIconElement['definition'];
        /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
        label?: UndIconElement['label'];
        'prop:label'?: UndIconElement['label'];
        /** Fixed size: `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32 px (`xsm` is an alias of `xs`). Without it the icon is `1em` (or `--und-icon-size`). */
        size?: UndIconElement['size'];
        'prop:size'?: UndIconElement['size'];
        /** Color from the theme: primary, secondary, tertiary, disabled, accent, info, success, warning, danger (or error), or a hue (blue, red, green, gray, cyan, teal, yellow, orange, pink, purple). Unset inherits the text color. */
        tone?: UndIconElement['tone'];
        'prop:tone'?: UndIconElement['tone'];
        /** Mirrors the icon in right-to-left text (arrows, chevrons, "back"). */
        'flip-rtl'?: boolean;
        'prop:flipRtl'?: UndIconElement['flipRtl'];
        /** Fills the shapes with the icon color as well as stroking them, for solid glyphs (a filled star in a rating, a filled heart). */
        filled?: boolean;
        'prop:filled'?: UndIconElement['filled'];
      };
      'und-icon-button': SolidJSX.HTMLAttributes<UndIconButtonElement> & {
        /** Visual style. */
        variant?: UndIconButtonElement['variant'];
        'prop:variant'?: UndIconButtonElement['variant'];
        /** Color intent. */
        tone?: UndIconButtonElement['tone'];
        'prop:tone'?: UndIconButtonElement['tone'];
        /** Size of the button. */
        size?: UndIconButtonElement['size'];
        'prop:size'?: UndIconButtonElement['size'];
        /** Behaviour inside a form, as on a native button. Ignored in link mode. */
        type?: UndIconButtonElement['type'];
        'prop:type'?: UndIconButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. */
        disabled?: boolean;
        'prop:disabled'?: UndIconButtonElement['disabled'];
        /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
        'disabled-focusable'?: boolean;
        'prop:disabledFocusable'?: UndIconButtonElement['disabledFocusable'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndIconButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndIconButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndIconButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
        label?: UndIconButtonElement['label'];
        'prop:label'?: UndIconButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndIconButtonElement['name'];
        'prop:name'?: UndIconButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndIconButtonElement['value'];
        'prop:value'?: UndIconButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndIconButtonElement['fullWidth'];
        /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
        elevation?: UndIconButtonElement['elevation'];
        'prop:elevation'?: UndIconButtonElement['elevation'];
        /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
        'icon-only'?: boolean;
        'prop:iconOnly'?: UndIconButtonElement['iconOnly'];
        /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
        toggle?: boolean;
        'prop:toggle'?: UndIconButtonElement['toggle'];
        /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
        pressed?: boolean;
        'prop:pressed'?: UndIconButtonElement['pressed'];
        /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndIconButtonElement['href'];
        'prop:href'?: UndIconButtonElement['href'];
        /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndIconButtonElement['target'];
        'prop:target'?: UndIconButtonElement['target'];
        /** Link relationship (link mode). */
        rel?: UndIconButtonElement['rel'];
        'prop:rel'?: UndIconButtonElement['rel'];
        /** Downloads the linked resource, optionally under this file name (link mode). */
        download?: UndIconButtonElement['download'];
        'prop:download'?: UndIconButtonElement['download'];
        /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
        command?: UndIconButtonElement['command'];
        'prop:command'?: UndIconButtonElement['command'];
        /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
        commandfor?: UndIconButtonElement['commandFor'];
        'prop:commandFor'?: UndIconButtonElement['commandFor'];
        'onUnd-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
      };
      'und-indicator': SolidJSX.HTMLAttributes<UndIndicatorElement> & {
        /** The picture: `checkbox` (a box with a check or a bar), `radio` (a circle with a dot) or `check` (a bare check mark, drawn only when checked). */
        type?: UndIndicatorElement['type'];
        'prop:type'?: UndIndicatorElement['type'];
        /** The state to draw. `indeterminate` is a checkbox-only state; the other types treat it as checked. */
        state?: UndIndicatorElement['state'];
        'prop:state'?: UndIndicatorElement['state'];
        /** Size: `sm` (20px) or `md` (24px). */
        size?: UndIndicatorElement['size'];
        'prop:size'?: UndIndicatorElement['size'];
        /** Draws the disabled look. Purely visual: the owning control keeps the real disabled semantics. */
        disabled?: boolean;
        'prop:disabled'?: UndIndicatorElement['disabled'];
      };
      'und-info-tip': SolidJSX.HTMLAttributes<UndInfoTipElement> & {
        /** Accessible name of the button and the popover (localise it). */
        label?: UndInfoTipElement['label'];
        'prop:label'?: UndInfoTipElement['label'];
        /** Preferred side of the bubble relative to the button (default `top`). */
        placement?: UndInfoTipElement['placement'];
        'prop:placement'?: UndInfoTipElement['placement'];
        /** Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px). The hit area stays at least 24px. */
        size?: UndInfoTipElement['size'];
        'prop:size'?: UndInfoTipElement['size'];
        /** Whether the popover is open. */
        open?: boolean;
        'prop:open'?: UndInfoTipElement['open'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      };
      'und-input-group': SolidJSX.HTMLAttributes<UndInputGroupElement> & {
        /** Shows a clear button while the input has a value. */
        clearable?: boolean;
        'prop:clearable'?: UndInputGroupElement['clearable'];
        /** Shows a spinner at the end of the input (async validation, search). */
        loading?: boolean;
        'prop:loading'?: UndInputGroupElement['loading'];
        /** Input type. */
        type?: UndInputGroupElement['type'];
        'prop:type'?: UndInputGroupElement['type'];
        /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
        value?: UndInputGroupElement['value'];
        'prop:value'?: UndInputGroupElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndInputGroupElement['defaultValue'];
        'prop:defaultValue'?: UndInputGroupElement['defaultValue'];
        /** Size of the field. */
        size?: UndInputGroupElement['size'];
        'prop:size'?: UndInputGroupElement['size'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndInputGroupElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndInputGroupElement['placeholder'];
        'prop:placeholder'?: UndInputGroupElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
        autocomplete?: UndInputGroupElement['autocomplete'];
        'prop:autocomplete'?: UndInputGroupElement['autocomplete'];
        /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
        inputmode?: UndInputGroupElement['inputMode'];
        'prop:inputMode'?: UndInputGroupElement['inputMode'];
        /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
        enterkeyhint?: UndInputGroupElement['enterKeyHint'];
        'prop:enterKeyHint'?: UndInputGroupElement['enterKeyHint'];
        /** Minimum length (native validation). */
        minlength?: UndInputGroupElement['minLength'];
        'prop:minLength'?: UndInputGroupElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndInputGroupElement['maxLength'];
        'prop:maxLength'?: UndInputGroupElement['maxLength'];
        /** Pattern the value must match (native validation). */
        pattern?: UndInputGroupElement['pattern'];
        'prop:pattern'?: UndInputGroupElement['pattern'];
        /** Minimum for `type="number"`. */
        min?: UndInputGroupElement['min'];
        'prop:min'?: UndInputGroupElement['min'];
        /** Maximum for `type="number"`. */
        max?: UndInputGroupElement['max'];
        'prop:max'?: UndInputGroupElement['max'];
        /** Step for `type="number"`. */
        step?: UndInputGroupElement['step'];
        'prop:step'?: UndInputGroupElement['step'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndInputGroupElement['label'];
        'prop:label'?: UndInputGroupElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndInputGroupElement['description'];
        'prop:description'?: UndInputGroupElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndInputGroupElement['error'];
        'prop:error'?: UndInputGroupElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndInputGroupElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndInputGroupElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndInputGroupElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndInputGroupElement['name'];
        'prop:name'?: UndInputGroupElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndInputGroupElement['status'];
        'prop:status'?: UndInputGroupElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndInputGroupElement['statusMessage'];
        'prop:statusMessage'?: UndInputGroupElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndInputGroupElement['statusVariant'];
        'prop:statusVariant'?: UndInputGroupElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndInputGroupElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndInputGroupElement['labelTooltip'];
        'prop:labelTooltip'?: UndInputGroupElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-clear'?: (event: CustomEvent<unknown>) => void;
      };
      'und-item': SolidJSX.HTMLAttributes<UndItemElement> & {
        /** Vertical alignment of the start and end slots: `center` on the whole text block, `start` on its top, `first-line` on the label's first line. */
        align?: UndItemElement['align'];
        'prop:align'?: UndItemElement['align'];
        /** Block padding: `compact` (4px), `balanced` (8px) or `spacious` (12px, and 12px inline). */
        density?: UndItemElement['density'];
        'prop:density'?: UndItemElement['density'];
        /** `stacked` puts the description under the label; `inline` keeps both on one line, with the description ellipsizing first. */
        layout?: UndItemElement['layout'];
        'prop:layout'?: UndItemElement['layout'];
        /** Lines before the label truncates with an ellipsis. */
        'label-lines'?: UndItemElement['labelLines'];
        'prop:labelLines'?: UndItemElement['labelLines'];
        /** Lines before the description truncates with an ellipsis. */
        'description-lines'?: UndItemElement['descriptionLines'];
        'prop:descriptionLines'?: UndItemElement['descriptionLines'];
        /** Makes the whole row one button. Listen for `click` on the element. Ignored with `href`. */
        interactive?: boolean;
        'prop:interactive'?: UndItemElement['interactive'];
        /** Makes the whole row one link. Only http(s), mailto, tel and relative URLs are linked. */
        href?: UndItemElement['href'];
        'prop:href'?: UndItemElement['href'];
        /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndItemElement['target'];
        'prop:target'?: UndItemElement['target'];
        /** Link relationship. */
        rel?: UndItemElement['rel'];
        'prop:rel'?: UndItemElement['rel'];
        /** Draws the hover or keyboard-focus look (for a parent that drives highlight, such as a listbox). */
        highlighted?: boolean;
        'prop:highlighted'?: UndItemElement['highlighted'];
        /** Draws the selected look and exposes the state to assistive technology. */
        selected?: boolean;
        'prop:selected'?: UndItemElement['selected'];
        /** Disabled. An interactive row stays focusable but cannot activate. */
        disabled?: boolean;
        'prop:disabled'?: UndItemElement['disabled'];
      };
      'und-kbd': SolidJSX.HTMLAttributes<UndKbdElement> & {
        /** A whole shortcut, keys joined by `+` (`mod+k`, `shift+plus`, `esc`). Special keys: mod (Command on Apple, Ctrl elsewhere), ctrl, alt, shift, meta, enter, backspace, escape, tab, up, down, left, right, plus. */
        keys?: UndKbdElement['keys'];
        'prop:keys'?: UndKbdElement['keys'];
      };
      'und-layout': SolidJSX.HTMLAttributes<UndLayoutElement> & {
        /** `fill` fits the container and scrolls the content inside; `auto` grows with the content and lets the page scroll. */
        height?: UndLayoutElement['height'];
        'prop:height'?: UndLayoutElement['height'];
        /** Maximum width the header, content and footer children align to, as any CSS length (`60ch`, `960px`). */
        'content-width'?: UndLayoutElement['contentWidth'];
        'prop:contentWidth'?: UndLayoutElement['contentWidth'];
        /** Inset of the regions, a space token step (`0` is full bleed). */
        padding?: UndLayoutElement['padding'];
        'prop:padding'?: UndLayoutElement['padding'];
        /** Inset of the content region only (a space step). `0` lets children such as `und-section` run edge to edge while the header and footer keep `padding`. */
        'content-padding'?: UndLayoutElement['contentPadding'];
        'prop:contentPadding'?: UndLayoutElement['contentPadding'];
        /** Draws a divider between the header, the footer and the panels and the rest. */
        dividers?: boolean;
        'prop:dividers'?: UndLayoutElement['dividers'];
        /** Names the start panel and exposes it as a region. */
        'start-label'?: UndLayoutElement['startLabel'];
        'prop:startLabel'?: UndLayoutElement['startLabel'];
        /** Names the end panel and exposes it as a region. */
        'end-label'?: UndLayoutElement['endLabel'];
        'prop:endLabel'?: UndLayoutElement['endLabel'];
        /** Adds a draggable, keyboard-operable handle that resizes the start panel. */
        'start-resizable'?: boolean;
        'prop:startResizable'?: UndLayoutElement['startResizable'];
        /** Adds a draggable, keyboard-operable handle that resizes the end panel. */
        'end-resizable'?: boolean;
        'prop:endResizable'?: UndLayoutElement['endResizable'];
      };
      'und-lightbox': SolidJSX.HTMLAttributes<UndLightboxElement> & {
        /** The images, instead of `<img>` children. */
        images?: UndLightboxElement['images'];
        'prop:images'?: UndLightboxElement['images'];
        /** Index of the shown image. */
        index?: UndLightboxElement['index'];
        'prop:index'?: UndLightboxElement['index'];
        /** Adds the zoom button and click-to-zoom. */
        zoomable?: boolean;
        'prop:zoomable'?: UndLightboxElement['zoomable'];
        /** Whether the image is shown at 200%. */
        zoomed?: boolean;
        'prop:zoomed'?: UndLightboxElement['zoomed'];
        /** Accessible name of the Previous button. */
        'previous-label'?: UndLightboxElement['previousLabel'];
        'prop:previousLabel'?: UndLightboxElement['previousLabel'];
        /** Accessible name of the Next button. */
        'next-label'?: UndLightboxElement['nextLabel'];
        'prop:nextLabel'?: UndLightboxElement['nextLabel'];
        /** Accessible name of the zoom button. */
        'zoom-label'?: UndLightboxElement['zoomLabel'];
        'prop:zoomLabel'?: UndLightboxElement['zoomLabel'];
        /** Text shown when an image cannot be loaded. */
        'error-label'?: UndLightboxElement['errorLabel'];
        'prop:errorLabel'?: UndLightboxElement['errorLabel'];
        /** Builds the position text ("2 of 5"), shown and announced on every change. */
        counterLabel?: UndLightboxElement['counterLabel'];
        'prop:counterLabel'?: UndLightboxElement['counterLabel'];
        /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
        size?: UndLightboxElement['size'];
        'prop:size'?: UndLightboxElement['size'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndLightboxElement['label'];
        'prop:label'?: UndLightboxElement['label'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndLightboxElement['noCloseButton'];
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndLightboxElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndLightboxElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
        variant?: UndLightboxElement['variant'];
        'prop:variant'?: UndLightboxElement['variant'];
        /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
        purpose?: UndLightboxElement['purpose'];
        'prop:purpose'?: UndLightboxElement['purpose'];
        /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
        inline?: boolean;
        'prop:inline'?: UndLightboxElement['inline'];
        /** Draws a hairline between the header (title and description) and the body. */
        'header-divider'?: boolean;
        'prop:headerDivider'?: UndLightboxElement['headerDivider'];
        /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
        presentation?: UndLightboxElement['presentation'];
        'prop:presentation'?: UndLightboxElement['presentation'];
        /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
        width?: UndLightboxElement['width'];
        'prop:width'?: UndLightboxElement['width'];
        /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
        'max-height'?: UndLightboxElement['maxHeight'];
        'prop:maxHeight'?: UndLightboxElement['maxHeight'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndLightboxElement['closedBy'];
        'prop:closedBy'?: UndLightboxElement['closedBy'];
        /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
        description?: UndLightboxElement['description'];
        'prop:description'?: UndLightboxElement['description'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
        'initial-focus'?: UndLightboxElement['initialFocus'];
        'prop:initialFocus'?: UndLightboxElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndLightboxElement['closeLabel'];
        'prop:closeLabel'?: UndLightboxElement['closeLabel'];
        /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndLightboxElement['labelHidden'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndLightboxElement['returnValue'];
        'prop:returnValue'?: UndLightboxElement['returnValue'];
        'onUnd-index-change'?: (event: CustomEvent<{ index: number }>) => void;
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-link': SolidJSX.HTMLAttributes<UndLinkElement> & {
        /** Destination URL. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndLinkElement['href'];
        'prop:href'?: UndLinkElement['href'];
        /** Browsing context. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`; `_blank` also adds an icon and a "(opens in new tab)" note for assistive technology. */
        target?: UndLinkElement['target'];
        'prop:target'?: UndLinkElement['target'];
        /** Link relationship tokens. */
        rel?: UndLinkElement['rel'];
        'prop:rel'?: UndLinkElement['rel'];
        /** Downloads the resource, optionally under this file name. */
        download?: UndLinkElement['download'];
        'prop:download'?: UndLinkElement['download'];
        /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
        variant?: UndLinkElement['variant'];
        'prop:variant'?: UndLinkElement['variant'];
        /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
        underline?: UndLinkElement['underline'];
        'prop:underline'?: UndLinkElement['underline'];
        /** Text appended for assistive technology when `target="_blank"`. Localize it. */
        'new-tab-label'?: UndLinkElement['newTabLabel'];
        'prop:newTabLabel'?: UndLinkElement['newTabLabel'];
      };
      'und-list': SolidJSX.HTMLAttributes<UndListElement> & {
        /** Marker kind: bullets, numbers or none. */
        type?: UndListElement['type'];
        'prop:type'?: UndListElement['type'];
        /** Number of the first item when `type` is `ordered`. */
        start?: UndListElement['start'];
        'prop:start'?: UndListElement['start'];
        /** Marker shape: `disc`, `circle` or `square` bullets for an unordered list; `decimal`, `lower-alpha` or `lower-roman` counters for an ordered one. Unset: `disc` and `decimal`. */
        marker?: UndListElement['marker'];
        'prop:marker'?: UndListElement['marker'];
        /** Row height: `compact`, `balanced` (default) or `spacious`. */
        density?: UndListElement['density'];
        'prop:density'?: UndListElement['density'];
        /** Where the row text sits: `padded` (default) inside the row padding, `flush` on the list's edge, `outset` on the edge with row fills reaching past it. */
        edge?: UndListElement['edge'];
        'prop:edge'?: UndListElement['edge'];
        /** Draws a rule between rows. */
        dividers?: boolean;
        'prop:dividers'?: UndListElement['dividers'];
      };
      'und-list-input': SolidJSX.HTMLAttributes<UndListInputElement> & {
        /** Visible label; names the list. */
        label?: UndListInputElement['label'];
        'prop:label'?: UndListInputElement['label'];
        /** Hint under the label. */
        description?: UndListInputElement['description'];
        'prop:description'?: UndListInputElement['description'];
        /** Singular noun for one record, used in button names and announcements ("tag", "guest"). */
        'item-name'?: UndListInputElement['itemName'];
        'prop:itemName'?: UndListInputElement['itemName'];
        /** Shows the "Required" marker after the label. */
        required?: boolean;
        'prop:required'?: UndListInputElement['required'];
        /** Disables Add, Remove, reordering and every control. */
        disabled?: boolean;
        'prop:disabled'?: UndListInputElement['disabled'];
        /** Adds a reorder handle to each record. */
        reorderable?: boolean;
        'prop:reorderable'?: UndListInputElement['reorderable'];
        /** Most records allowed; Add hides at the limit. */
        'max-items'?: UndListInputElement['maxItems'];
        'prop:maxItems'?: UndListInputElement['maxItems'];
        /** List status: `error`, `warning` or `success`, shown with `status-message` under the list. */
        status?: UndListInputElement['status'];
        'prop:status'?: UndListInputElement['status'];
        /** Message for the list `status`. */
        'status-message'?: UndListInputElement['statusMessage'];
        'prop:statusMessage'?: UndListInputElement['statusMessage'];
        /** Initial records as JSON (`[{"email":"a@b.co"}]`). Read the live records with `value`. */
        value?: UndListInputElement['initialValue'] | UndListInputElement['value'];
        'prop:initialValue'?: UndListInputElement['initialValue'];
        'prop:value'?: UndListInputElement['value'];
        'onChange'?: (event: Event) => void;
      };
      'und-list-item': SolidJSX.HTMLAttributes<UndListItemElement> & {
        /** Makes the row a link to this URL (checked against the safe URL schemes). */
        href?: UndListItemElement['href'];
        'prop:href'?: UndListItemElement['href'];
        /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
        target?: UndListItemElement['target'];
        'prop:target'?: UndListItemElement['target'];
        /** Link relationship. */
        rel?: UndListItemElement['rel'];
        'prop:rel'?: UndListItemElement['rel'];
        /** Makes the row a button (when it has no `href`); listen for `click`. */
        interactive?: boolean;
        'prop:interactive'?: UndListItemElement['interactive'];
        /** Highlights the row as the current or chosen one. */
        selected?: boolean;
        'prop:selected'?: UndListItemElement['selected'];
        /** Dims the row and turns its link or button off. */
        disabled?: boolean;
        'prop:disabled'?: UndListItemElement['disabled'];
        context?: UndListItemElement['context'];
        'prop:context'?: UndListItemElement['context'];
      };
      'und-markdown': SolidJSX.HTMLAttributes<UndMarkdownElement> & {
        /** The Markdown source. */
        value?: UndMarkdownElement['value'];
        'prop:value'?: UndMarkdownElement['value'];
        /** `target` for links. `_blank` (default) also adds `noopener noreferrer`. */
        'link-target'?: UndMarkdownElement['linkTarget'];
        'prop:linkTarget'?: UndMarkdownElement['linkTarget'];
        /** Added to heading levels so a `#` does not compete with the page's own `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`). */
        'heading-offset'?: UndMarkdownElement['headingOffset'];
        'prop:headingOffset'?: UndMarkdownElement['headingOffset'];
        /** What sets a heading's size: `markdown` (default) keeps the Markdown level (`#` is always the largest), `tag` follows the rendered tag, so with `heading-offset="2"` a `##` looks like the page's `h4`. */
        'heading-scale'?: UndMarkdownElement['headingScale'];
        'prop:headingScale'?: UndMarkdownElement['headingScale'];
        /** Longest input rendered, in UTF-16 code units. The rest is dropped. */
        'max-length'?: UndMarkdownElement['maxLength'];
        'prop:maxLength'?: UndMarkdownElement['maxLength'];
        /** Shows a typing cursor and batches re-renders to one per frame. */
        streaming?: boolean;
        'prop:streaming'?: UndMarkdownElement['streaming'];
        /** Sources for citation markers: `[key]` in the text becomes a source pill (`und-citation`) with the title, linked to the URL. Set it as a property. Markers whose key is not listed stay plain text. */
        sources?: UndMarkdownElement['sources'];
        'prop:sources'?: UndMarkdownElement['sources'];
        /** Space between blocks: `default`, or `compact` for chat bubbles and other tight places. */
        density?: UndMarkdownElement['density'];
        'prop:density'?: UndMarkdownElement['density'];
        /** Accessible name of scrollable code blocks. */
        'code-label'?: UndMarkdownElement['codeLabel'];
        'prop:codeLabel'?: UndMarkdownElement['codeLabel'];
        /** Accessible name of scrollable tables. */
        'table-label'?: UndMarkdownElement['tableLabel'];
        'prop:tableLabel'?: UndMarkdownElement['tableLabel'];
      };
      'und-menu': SolidJSX.HTMLAttributes<UndMenuElement> & {
        /** Whether the menu is open. */
        open?: boolean;
        'prop:open'?: UndMenuElement['open'];
        /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
        placement?: UndMenuElement['placement'];
        'prop:placement'?: UndMenuElement['placement'];
        /** Accessible name of the menu. Defaults to the trigger's name. */
        label?: UndMenuElement['label'];
        'prop:label'?: UndMenuElement['label'];
        /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
        presentation?: UndMenuElement['presentation'];
        'prop:presentation'?: UndMenuElement['presentation'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
        'onUnd-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
      };
      'und-menu-group': SolidJSX.HTMLAttributes<UndMenuGroupElement> & {
        /** The group label, shown above the items and used as the group's name. */
        label?: UndMenuGroupElement['label'];
        'prop:label'?: UndMenuGroupElement['label'];
      };
      'und-menu-item': SolidJSX.HTMLAttributes<UndMenuItemElement> & {
        /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
        type?: UndMenuItemElement['type'];
        'prop:type'?: UndMenuItemElement['type'];
        /** Value reported by `und-select`. Defaults to the label text. */
        value?: UndMenuItemElement['value'];
        'prop:value'?: UndMenuItemElement['value'];
        /** Checked state of checkbox and radio items. */
        checked?: boolean;
        'prop:checked'?: UndMenuItemElement['checked'];
        /** Disables the item. Arrow keys skip it. */
        disabled?: boolean;
        'prop:disabled'?: UndMenuItemElement['disabled'];
        /** Radio group name (radio items only). */
        name?: UndMenuItemElement['name'];
        'prop:name'?: UndMenuItemElement['name'];
        /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
        'keep-open'?: boolean;
        'prop:keepOpen'?: UndMenuItemElement['keepOpen'];
        /** Secondary text under the label (plain text), announced as the item's description. */
        description?: UndMenuItemElement['description'];
        'prop:description'?: UndMenuItemElement['description'];
        /** `destructive` colours the label, description and icon as a dangerous action. The hover and focus fill stay neutral. */
        variant?: UndMenuItemElement['variant'];
        'prop:variant'?: UndMenuItemElement['variant'];
      };
      'und-menu-separator': SolidJSX.HTMLAttributes<UndMenuSeparatorElement> & {
      };
      'und-metadata-item': SolidJSX.HTMLAttributes<UndMetadataItemElement> & {
        /** The term (plain text). */
        label?: UndMetadataItemElement['label'];
        'prop:label'?: UndMetadataItemElement['label'];
      };
      'und-metadata-list': SolidJSX.HTMLAttributes<UndMetadataListElement> & {
        /** Label placement: `stacked` puts the label above the value, `inline` puts it beside the value and `horizontal` flows stacked pairs in a wrapping row. */
        layout?: UndMetadataListElement['layout'];
        'prop:layout'?: UndMetadataListElement['layout'];
        /** Draws a rule between rows. */
        divided?: boolean;
        'prop:divided'?: UndMetadataListElement['divided'];
        /** `multi` fills the width with columns at least `--und-metadata-list-column-min` wide. */
        columns?: UndMetadataListElement['columns'];
        'prop:columns'?: UndMetadataListElement['columns'];
        /** Shows only this many rows, plus a button to reveal the rest. 0 shows all. */
        'max-items'?: UndMetadataListElement['maxItems'];
        'prop:maxItems'?: UndMetadataListElement['maxItems'];
        /** Text of the button that reveals the hidden rows (localise it). */
        'show-more-label'?: UndMetadataListElement['showMoreLabel'];
        'prop:showMoreLabel'?: UndMetadataListElement['showMoreLabel'];
        /** Text of the button that hides the extra rows again (localise it). */
        'show-less-label'?: UndMetadataListElement['showLessLabel'];
        'prop:showLessLabel'?: UndMetadataListElement['showLessLabel'];
        /** A title above the list; it also names the list. */
        heading?: UndMetadataListElement['heading'];
        'prop:heading'?: UndMetadataListElement['heading'];
      };
      'und-mobile-nav': SolidJSX.HTMLAttributes<UndMobileNavElement> & {
        /** Whether the panel is open. */
        open?: boolean;
        'prop:open'?: UndMobileNavElement['open'];
        /** The panel title. */
        label?: UndMobileNavElement['label'];
        'prop:label'?: UndMobileNavElement['label'];
        /** Accessible name of the toggle button (localise it). */
        'toggle-label'?: UndMobileNavElement['toggleLabel'];
        'prop:toggleLabel'?: UndMobileNavElement['toggleLabel'];
        /** Accessible name of the panel's close button. */
        'close-label'?: UndMobileNavElement['closeLabel'];
        'prop:closeLabel'?: UndMobileNavElement['closeLabel'];
        /** The edge the panel slides from; follows the text direction. Defaults to `end` (the side of the toggle in a top bar). */
        placement?: UndMobileNavElement['placement'];
        'prop:placement'?: UndMobileNavElement['placement'];
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-more-menu': SolidJSX.HTMLAttributes<UndMoreMenuElement> & {
        /** Trigger style: `ghost` (default, no fill) or `secondary` (a muted fill, like a secondary button). */
        variant?: UndMoreMenuElement['variant'];
        'prop:variant'?: UndMoreMenuElement['variant'];
        /** Accessible name of the icon button. */
        'trigger-label'?: UndMoreMenuElement['triggerLabel'];
        'prop:triggerLabel'?: UndMoreMenuElement['triggerLabel'];
        /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
        placement?: UndMoreMenuElement['placement'];
        'prop:placement'?: UndMoreMenuElement['placement'];
        /** Whether the menu is open. */
        open?: boolean;
        'prop:open'?: UndMoreMenuElement['open'];
        /** Accessible name of the menu. Defaults to the trigger's name. */
        label?: UndMoreMenuElement['label'];
        'prop:label'?: UndMoreMenuElement['label'];
        /** Where the menu opens: `popover` (default), `bottom-sheet` (a modal sheet from the bottom edge, titled with the menu's name) or `adaptive` (a sheet on a narrow screen with a coarse pointer). Submenus always open beside their item. */
        presentation?: UndMoreMenuElement['presentation'];
        'prop:presentation'?: UndMoreMenuElement['presentation'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
        'onUnd-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
      };
      'und-multi-select': SolidJSX.HTMLAttributes<UndMultiSelectElement> & {
        /** Where the list opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list or the search field owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
        presentation?: UndMultiSelectElement['presentation'];
        'prop:presentation'?: UndMultiSelectElement['presentation'];
        /** Look of the trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
        variant?: UndMultiSelectElement['variant'];
        'prop:variant'?: UndMultiSelectElement['variant'];
        /** Hides the label (and description) visually; the label stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndMultiSelectElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndMultiSelectElement['optional'];
        /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
        status?: UndMultiSelectElement['status'];
        'prop:status'?: UndMultiSelectElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndMultiSelectElement['statusMessage'];
        'prop:statusMessage'?: UndMultiSelectElement['statusMessage'];
        /** Where the status or error message sits: `attached` (default), `detached`, or `tooltip` (only the icon; the message is its tooltip and part of the trigger's description). */
        'status-variant'?: UndMultiSelectElement['statusVariant'];
        'prop:statusVariant'?: UndMultiSelectElement['statusVariant'];
        /** Adds a "Select all" option at the top of the list. It is checked when every enabled option is chosen and mixed when some are. */
        'select-all'?: boolean;
        'prop:selectAll'?: UndMultiSelectElement['selectAll'];
        /** Text of the "Select all" option. */
        'select-all-label'?: UndMultiSelectElement['selectAllLabel'];
        'prop:selectAllLabel'?: UndMultiSelectElement['selectAllLabel'];
        /** Adds a search field at the top of the popup that filters the options by label. Focus moves into it when the popup opens. */
        search?: boolean;
        'prop:search'?: UndMultiSelectElement['search'];
        /** Accessible name of the search field. */
        'search-label'?: UndMultiSelectElement['searchLabel'];
        'prop:searchLabel'?: UndMultiSelectElement['searchLabel'];
        /** Placeholder of the search field. */
        'search-placeholder'?: UndMultiSelectElement['searchPlaceholder'];
        'prop:searchPlaceholder'?: UndMultiSelectElement['searchPlaceholder'];
        /** Text shown when the search matches no option. */
        'no-results-text'?: UndMultiSelectElement['noResultsText'];
        'prop:noResultsText'?: UndMultiSelectElement['noResultsText'];
        /** What the trigger shows: `auto` (labels up to `summary-max`, then a count), `count`, `labels` (every label, truncated) or `badges`. */
        'trigger-display'?: UndMultiSelectElement['triggerDisplay'];
        'prop:triggerDisplay'?: UndMultiSelectElement['triggerDisplay'];
        /** The chosen values. Until it is set, options marked `selected` are the chosen ones. */
        value?: UndMultiSelectElement['value'];
        'prop:value'?: UndMultiSelectElement['value'];
        /** Options as data. When set, light-DOM options are ignored. */
        options?: UndMultiSelectElement['options'];
        'prop:options'?: UndMultiSelectElement['options'];
        /** Visible label text, shown above the trigger and used as its accessible name. */
        label?: UndMultiSelectElement['label'];
        'prop:label'?: UndMultiSelectElement['label'];
        /** Help text under the label, announced as the trigger's description. */
        description?: UndMultiSelectElement['description'];
        'prop:description'?: UndMultiSelectElement['description'];
        /** Error message. Marks the control invalid and shows the message with a visually hidden "Error:" prefix. */
        error?: UndMultiSelectElement['error'];
        'prop:error'?: UndMultiSelectElement['error'];
        /** Text shown in the trigger while nothing is chosen. */
        placeholder?: UndMultiSelectElement['placeholder'];
        'prop:placeholder'?: UndMultiSelectElement['placeholder'];
        /** Form field name; each chosen value is submitted as its own entry. */
        name?: UndMultiSelectElement['name'];
        'prop:name'?: UndMultiSelectElement['name'];
        /** Size of the control. */
        size?: UndMultiSelectElement['size'];
        'prop:size'?: UndMultiSelectElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndMultiSelectElement['disabled'];
        /** Requires at least one choice. */
        required?: boolean;
        'prop:required'?: UndMultiSelectElement['required'];
        /** Whether the listbox is open. */
        open?: boolean;
        'prop:open'?: UndMultiSelectElement['open'];
        /** Shows the choices as removable tokens below the trigger; the trigger then only shows the count. */
        tokens?: boolean;
        'prop:tokens'?: UndMultiSelectElement['tokens'];
        /** Most labels listed in the trigger before it switches to "N selected". */
        'summary-max'?: UndMultiSelectElement['summaryMax'];
        'prop:summaryMax'?: UndMultiSelectElement['summaryMax'];
        /** Trigger text for a count; `{count}` is replaced. */
        'selected-message'?: UndMultiSelectElement['selectedMessage'];
        'prop:selectedMessage'?: UndMultiSelectElement['selectedMessage'];
        /** Accessible name of each token's remove button; `{label}` is replaced. */
        'remove-label'?: UndMultiSelectElement['removeLabel'];
        'prop:removeLabel'?: UndMultiSelectElement['removeLabel'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-nav-icon': SolidJSX.HTMLAttributes<UndNavIconElement> & {
        /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
        label?: UndNavIconElement['label'];
        'prop:label'?: UndNavIconElement['label'];
      };
      'und-nav-item': SolidJSX.HTMLAttributes<UndNavItemElement> & {
        /** Size: `sm`, `md` or `lg` (minimum height 32, 40 or 48px). */
        size?: UndNavItemElement['size'];
        'prop:size'?: UndNavItemElement['size'];
        /** Marks the current page (`aria-current="page"`). */
        current?: boolean;
        'prop:current'?: UndNavItemElement['current'];
        /** Disables the item. A disabled link has no destination. */
        disabled?: boolean;
        'prop:disabled'?: UndNavItemElement['disabled'];
        /** Renders a native link. Only http(s), mailto, tel and relative URLs are linked. */
        href?: UndNavItemElement['href'];
        'prop:href'?: UndNavItemElement['href'];
        /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndNavItemElement['target'];
        'prop:target'?: UndNavItemElement['target'];
        /** Link relationship. */
        rel?: UndNavItemElement['rel'];
        'prop:rel'?: UndNavItemElement['rel'];
        /** Accessible name for an icon-only item. */
        label?: UndNavItemElement['label'];
        'prop:label'?: UndNavItemElement['label'];
      };
      'und-nav-menu': SolidJSX.HTMLAttributes<UndNavMenuElement> & {
        /** Size: `sm` (160px), `md` (200px) or `lg` (240px) minimum width. The items take their padding from it. */
        size?: UndNavMenuElement['size'];
        'prop:size'?: UndNavMenuElement['size'];
        /** Accessible name of the menu, when its heading does not name it through `aria-labelledby`. */
        label?: UndNavMenuElement['label'];
        'prop:label'?: UndNavMenuElement['label'];
        /** A short heading shown above the items. It also names the menu when `label` is not set. Use the `heading` slot for rich content. */
        heading?: UndNavMenuElement['heading'];
        'prop:heading'?: UndNavMenuElement['heading'];
        'onUnd-close'?: (event: CustomEvent<{ reason: 'select' | 'escape' }>) => void;
      };
      'und-nav-menu-item': SolidJSX.HTMLAttributes<UndNavMenuItemElement> & {
        /** Follows this address when chosen. Only http(s), mailto, tel and relative URLs are followed. */
        href?: UndNavMenuItemElement['href'];
        'prop:href'?: UndNavMenuItemElement['href'];
        /** Link target. Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndNavMenuItemElement['target'];
        'prop:target'?: UndNavMenuItemElement['target'];
        /** Link relationship. */
        rel?: UndNavMenuItemElement['rel'];
        'prop:rel'?: UndNavMenuItemElement['rel'];
        /** Disables the item. It takes focus but cannot be chosen. */
        disabled?: boolean;
        'prop:disabled'?: UndNavMenuItemElement['disabled'];
      };
      'und-number-input': SolidJSX.HTMLAttributes<UndNumberInputElement> & {
        /** The numeric value, or `null` when empty. The `value` attribute also sets the default that a form reset restores. */
        value?: UndNumberInputElement['value'];
        'prop:value'?: UndNumberInputElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndNumberInputElement['defaultValue'];
        'prop:defaultValue'?: UndNumberInputElement['defaultValue'];
        /** Smallest allowed value. Typed values are clamped to it on commit. */
        min?: UndNumberInputElement['min'];
        'prop:min'?: UndNumberInputElement['min'];
        /** Largest allowed value. Typed values are clamped to it on commit. */
        max?: UndNumberInputElement['max'];
        'prop:max'?: UndNumberInputElement['max'];
        /** Amount of Up, Down and the stepper buttons. */
        step?: UndNumberInputElement['step'];
        'prop:step'?: UndNumberInputElement['step'];
        /** Amount of Page Up and Page Down (default: ten steps). */
        'large-step'?: UndNumberInputElement['largeStep'];
        'prop:largeStep'?: UndNumberInputElement['largeStep'];
        /** BCP 47 locale used to format and parse (for example `en-IN`, `de-DE`, `hi-IN-u-nu-deva`). Defaults to the page language. */
        locale?: UndNumberInputElement['locale'];
        'prop:locale'?: UndNumberInputElement['locale'];
        /** ISO 4217 currency code (`INR`): formats as money. */
        currency?: UndNumberInputElement['currency'];
        'prop:currency'?: UndNumberInputElement['currency'];
        /** Fewest fraction digits shown. */
        'minimum-fraction-digits'?: UndNumberInputElement['minimumFractionDigits'];
        'prop:minimumFractionDigits'?: UndNumberInputElement['minimumFractionDigits'];
        /** Most fraction digits shown (default 3, or the digits of `step`). */
        'maximum-fraction-digits'?: UndNumberInputElement['maximumFractionDigits'];
        'prop:maximumFractionDigits'?: UndNumberInputElement['maximumFractionDigits'];
        /** Turns thousands grouping off. */
        'no-grouping'?: boolean;
        'prop:noGrouping'?: UndNumberInputElement['noGrouping'];
        /** Hides the stepper buttons (keyboard and wheel-free stepping still work). */
        'no-steppers'?: boolean;
        'prop:noSteppers'?: UndNumberInputElement['noSteppers'];
        /** Size of the field. */
        size?: UndNumberInputElement['size'];
        'prop:size'?: UndNumberInputElement['size'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndNumberInputElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndNumberInputElement['placeholder'];
        'prop:placeholder'?: UndNumberInputElement['placeholder'];
        /** Shows a clear button while the field has a value. */
        clearable?: boolean;
        'prop:clearable'?: UndNumberInputElement['clearable'];
        /** Unit text shown after the number ("kg", "%"), outside the value. */
        units?: UndNumberInputElement['units'];
        'prop:units'?: UndNumberInputElement['units'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndNumberInputElement['label'];
        'prop:label'?: UndNumberInputElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndNumberInputElement['description'];
        'prop:description'?: UndNumberInputElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndNumberInputElement['error'];
        'prop:error'?: UndNumberInputElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndNumberInputElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndNumberInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndNumberInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndNumberInputElement['name'];
        'prop:name'?: UndNumberInputElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndNumberInputElement['status'];
        'prop:status'?: UndNumberInputElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndNumberInputElement['statusMessage'];
        'prop:statusMessage'?: UndNumberInputElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndNumberInputElement['statusVariant'];
        'prop:statusVariant'?: UndNumberInputElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndNumberInputElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndNumberInputElement['labelTooltip'];
        'prop:labelTooltip'?: UndNumberInputElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-value-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-clear'?: (event: CustomEvent<unknown>) => void;
      };
      'und-outline': SolidJSX.HTMLAttributes<UndOutlineElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndOutlineElement['label'];
        'prop:label'?: UndOutlineElement['label'];
        /** Visible title above the list. Empty hides it (the landmark keeps `label`). */
        heading?: UndOutlineElement['heading'];
        'prop:heading'?: UndOutlineElement['heading'];
        /** CSS selector of the container whose headings are listed, resolved in the tree that holds this element. Ignored when `items` or `targetElement` is set. */
        target?: UndOutlineElement['target'];
        'prop:target'?: UndOutlineElement['target'];
        /** Shallowest heading level to list (default 2, so `h1` page titles are skipped). */
        'min-level'?: UndOutlineElement['minLevel'];
        'prop:minLevel'?: UndOutlineElement['minLevel'];
        /** Deepest heading level to list. */
        'max-level'?: UndOutlineElement['maxLevel'];
        'prop:maxLevel'?: UndOutlineElement['maxLevel'];
        /** `id` of the current section. Updated while reading; set it to override. */
        current?: UndOutlineElement['current'];
        'prop:current'?: UndOutlineElement['current'];
        /** Entries to show instead of scanning headings. Property only. */
        items?: UndOutlineElement['items'];
        'prop:items'?: UndOutlineElement['items'];
        /** The container to scan, as an element. Property only; wins over `target`. */
        targetElement?: UndOutlineElement['targetElement'];
        'prop:targetElement'?: UndOutlineElement['targetElement'];
        /** Row spacing: `default` or `compact` (half the block padding). */
        density?: UndOutlineElement['density'];
        'prop:density'?: UndOutlineElement['density'];
        'onUnd-current-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-overflow-list': SolidJSX.HTMLAttributes<UndOverflowListElement> & {
        /** Wrap items across up to this many rows before collapsing the rest (rows of equal height). 1 keeps one line. */
        'max-rows'?: UndOverflowListElement['maxRows'];
        'prop:maxRows'?: UndOverflowListElement['maxRows'];
        /** Show at most this many items even when more fit; the rest collapse. */
        'max-visible'?: UndOverflowListElement['maxVisible'];
        'prop:maxVisible'?: UndOverflowListElement['maxVisible'];
        /** Which end items collapse from: `end` (default) or `start` (the button then comes first). */
        'collapse-from'?: UndOverflowListElement['collapseFrom'];
        'prop:collapseFrom'?: UndOverflowListElement['collapseFrom'];
        /** How the button reads: `more` ("+N more", default), `count` (a "+N" chip, for tags) or `menu` ("+N" and a chevron, for toolbars). The accessible name always includes `more-label`. */
        indicator?: UndOverflowListElement['indicator'];
        'prop:indicator'?: UndOverflowListElement['indicator'];
        /** The word after the count on the button ("+3 more"). Localise it; the number is formatted for the page language. */
        'more-label'?: UndOverflowListElement['moreLabel'];
        'prop:moreLabel'?: UndOverflowListElement['moreLabel'];
        /** Whether the panel of collapsed items is open. */
        open?: boolean;
        'prop:open'?: UndOverflowListElement['open'];
        'onUnd-overflow-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-overlay': SolidJSX.HTMLAttributes<UndOverlayElement> & {
        /** The scrim behind the content: `dark` (default; content in the dark scheme), `light` (content in the light scheme) or `none`. */
        scrim?: UndOverlayElement['scrim'];
        'prop:scrim'?: UndOverlayElement['scrim'];
        /** Where the content layer sits: `fill` (default, the whole media), `bottom` or `top` (a strip that hugs its content). */
        position?: UndOverlayElement['position'];
        'prop:position'?: UndOverlayElement['position'];
        /** Horizontal alignment of the content: `start`, `center` or `end` (default). `center` also centres it vertically in a `fill` layer. */
        align?: UndOverlayElement['align'];
        'prop:align'?: UndOverlayElement['align'];
        /** When the content shows: `always` (default), `hover` (pointer over the media, or focus inside it), `hover-or-focus` (the same) or `focus`. */
        'show-on'?: UndOverlayElement['showOn'];
        'prop:showOn'?: UndOverlayElement['showOn'];
        /** Controls visibility from code: `open` shows the content, `open="false"` hides it (and makes it inert). Unset follows `show-on`. */
        open?: UndOverlayElement['open'];
        'prop:open'?: UndOverlayElement['open'];
      };
      'und-pagination': SolidJSX.HTMLAttributes<UndPaginationElement> & {
        /** The current page (1-based). */
        page?: UndPaginationElement['page'];
        'prop:page'?: UndPaginationElement['page'];
        /** Number of pages. */
        total?: UndPaginationElement['total'];
        'prop:total'?: UndPaginationElement['total'];
        /** Pages shown on each side of the current page. */
        siblings?: UndPaginationElement['siblings'];
        'prop:siblings'?: UndPaginationElement['siblings'];
        /** Pages always shown at the start and the end. */
        boundaries?: UndPaginationElement['boundaries'];
        'prop:boundaries'?: UndPaginationElement['boundaries'];
        /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
        'href-template'?: UndPaginationElement['hrefTemplate'];
        'prop:hrefTemplate'?: UndPaginationElement['hrefTemplate'];
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndPaginationElement['label'];
        'prop:label'?: UndPaginationElement['label'];
        /** Accessible name of the previous-page control (localise it). */
        'previous-label'?: UndPaginationElement['previousLabel'];
        'prop:previousLabel'?: UndPaginationElement['previousLabel'];
        /** Accessible name of the next-page control (localise it). */
        'next-label'?: UndPaginationElement['nextLabel'];
        'prop:nextLabel'?: UndPaginationElement['nextLabel'];
        /** Accessible name of each page; `{page}` is replaced by the formatted number. */
        'page-label'?: UndPaginationElement['pageLabel'];
        'prop:pageLabel'?: UndPaginationElement['pageLabel'];
        /** What sits between the previous and next controls: numbered `pages` (default), a row of `dots` (one per page), `compact` text such as "Page 5 of 10", or `count` text such as "21–40 of 200" (needs `page-size` and `item-count`). */
        variant?: UndPaginationElement['variant'];
        'prop:variant'?: UndPaginationElement['variant'];
        /** Items per page, for the `count` variant. */
        'page-size'?: UndPaginationElement['pageSize'];
        'prop:pageSize'?: UndPaginationElement['pageSize'];
        /** Comma-separated page sizes (`10,25,50`). Shows a page-size select; choosing a size fires `und-page-size-change` and resets to page 1. */
        'page-size-options'?: UndPaginationElement['pageSizeOptions'];
        'prop:pageSizeOptions'?: UndPaginationElement['pageSizeOptions'];
        /** Control size: `md` (default) or `sm`. */
        size?: UndPaginationElement['size'];
        'prop:size'?: UndPaginationElement['size'];
        /** Accessible name of the page-size select. */
        'page-size-label'?: UndPaginationElement['pageSizeLabel'];
        'prop:pageSizeLabel'?: UndPaginationElement['pageSizeLabel'];
        /** Total items, for the `count` variant. */
        'item-count'?: UndPaginationElement['itemCount'];
        'prop:itemCount'?: UndPaginationElement['itemCount'];
        /** Text of the `compact` variant; `{page}` and `{total}` are replaced. */
        'compact-label'?: UndPaginationElement['compactLabel'];
        'prop:compactLabel'?: UndPaginationElement['compactLabel'];
        /** Text of the `count` variant; `{start}`, `{end}` and `{count}` are replaced. */
        'count-label'?: UndPaginationElement['countLabel'];
        'prop:countLabel'?: UndPaginationElement['countLabel'];
        'onUnd-page-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-popover': SolidJSX.HTMLAttributes<UndPopoverElement> & {
        /** Whether the popover is open. Mirrors the native popover state. */
        open?: boolean;
        'prop:open'?: UndPopoverElement['open'];
        /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. A bare side (`bottom`) lines the popover up with the trigger's start edge, `-end` with its end edge and `-center` centres it; start and end follow the text direction. */
        placement?: UndPopoverElement['placement'];
        'prop:placement'?: UndPopoverElement['placement'];
        /** Gap between the trigger and the popover, in pixels. */
        offset?: UndPopoverElement['offset'];
        'prop:offset'?: UndPopoverElement['offset'];
        /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
        for?: UndPopoverElement['htmlFor'];
        'prop:htmlFor'?: UndPopoverElement['htmlFor'];
        /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
        mode?: UndPopoverElement['mode'];
        'prop:mode'?: UndPopoverElement['mode'];
        /** Accessible name of the popover (it is exposed as a non-modal dialog). */
        label?: UndPopoverElement['label'];
        'prop:label'?: UndPopoverElement['label'];
        /** Inner padding as a spacing-scale step: `0`, `1`, `2`, `3` (default, 0.75rem), `4`, `5`, `6` or `8`. Use `0` for edge-to-edge content. */
        padding?: UndPopoverElement['padding'];
        'prop:padding'?: UndPopoverElement['padding'];
        /** Fixed inline size: a CSS length (`18rem`) or a number of pixels. It is still capped to the viewport. Without it the popover fits its content. */
        width?: UndPopoverElement['width'];
        'prop:width'?: UndPopoverElement['width'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-power-search': SolidJSX.HTMLAttributes<UndPowerSearchElement> & {
        /** The fields the user can filter by. */
        fields?: UndPowerSearchElement['fields'];
        'prop:fields'?: UndPowerSearchElement['fields'];
        /** The applied filters. Set it to replace them. */
        filters?: UndPowerSearchElement['filters'];
        'prop:filters'?: UndPowerSearchElement['filters'];
        /** Accessible name of the search input. Default "Search". */
        label?: UndPowerSearchElement['label'];
        'prop:label'?: UndPowerSearchElement['label'];
        /** Placeholder shown while there are no filters. */
        placeholder?: UndPowerSearchElement['placeholder'];
        'prop:placeholder'?: UndPowerSearchElement['placeholder'];
        /** Form field name; the form receives the query text. */
        name?: UndPowerSearchElement['name'];
        'prop:name'?: UndPowerSearchElement['name'];
        /** Size of the control. */
        size?: UndPowerSearchElement['size'];
        'prop:size'?: UndPowerSearchElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndPowerSearchElement['disabled'];
        /** Shows the filters without letting the user change them. */
        readonly?: boolean;
        'prop:readOnly'?: UndPowerSearchElement['readOnly'];
        /** Only structured filters: free text is not accepted. */
        strict?: boolean;
        'prop:strict'?: UndPowerSearchElement['strict'];
        /** Hides the clear-all button. */
        'no-clear'?: boolean;
        'prop:noClear'?: UndPowerSearchElement['noClear'];
        /** Field key that free text is stored under (default `''`, a plain text search). */
        'content-field'?: UndPowerSearchElement['contentField'];
        'prop:contentField'?: UndPowerSearchElement['contentField'];
        /** Maximum suggestions for typed text (the empty input lists every field). */
        'max-results'?: UndPowerSearchElement['maxResults'];
        'prop:maxResults'?: UndPowerSearchElement['maxResults'];
        /** Number of results the current filters match, shown at the end of the field ("5 results"). Unset: nothing is shown. */
        'result-count'?: UndPowerSearchElement['resultCount'];
        'prop:resultCount'?: UndPowerSearchElement['resultCount'];
        /** How a token is edited when activated: `popover` (default) opens a filter editor with field, operator and value selectors and Delete, Cancel and Apply; `inline` puts the filter back into the input to retype it. Free-text filters are always edited inline. */
        'edit-mode'?: UndPowerSearchElement['editMode'];
        'prop:editMode'?: UndPowerSearchElement['editMode'];
        /** Whether the suggestions are open. */
        open?: boolean;
        'prop:open'?: UndPowerSearchElement['open'];
        /** The text currently in the input. */
        inputValue?: UndPowerSearchElement['inputValue'];
        'prop:inputValue'?: UndPowerSearchElement['inputValue'];
        /** The filters as query text (for example `status:open "road repair"`). Setting it parses the text with the current `fields`; invalid terms are dropped. */
        value?: UndPowerSearchElement['value'];
        'prop:value'?: UndPowerSearchElement['value'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      };
      'und-progress': SolidJSX.HTMLAttributes<UndProgressElement> & {
        /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
        value?: UndProgressElement['value'];
        'prop:value'?: UndProgressElement['value'];
        /** Value at completion. */
        max?: UndProgressElement['max'];
        'prop:max'?: UndProgressElement['max'];
        /** A horizontal bar or a ring. */
        variant?: UndProgressElement['variant'];
        'prop:variant'?: UndProgressElement['variant'];
        /** Color intent of the indicator (`neutral` is the secondary text colour). */
        tone?: UndProgressElement['tone'];
        'prop:tone'?: UndProgressElement['tone'];
        /** Thickness (linear) or diameter (circular). */
        size?: UndProgressElement['size'];
        'prop:size'?: UndProgressElement['size'];
        /** Accessible name, such as "Uploading photo". Required. */
        label?: UndProgressElement['label'];
        'prop:label'?: UndProgressElement['label'];
        /** Overrides the spoken value, such as "3 of 10 files". */
        'value-text'?: UndProgressElement['valueText'];
        'prop:valueText'?: UndProgressElement['valueText'];
        /** Shows the label above the bar. */
        'show-label'?: boolean;
        'prop:showLabel'?: UndProgressElement['showLabel'];
        /** Shows the value text above the bar, at the inline end (not when indeterminate). */
        'show-value'?: boolean;
        'prop:showValue'?: UndProgressElement['showValue'];
        /** Dims the bar and its text, for a cancelled or paused task. */
        disabled?: boolean;
        'prop:disabled'?: UndProgressElement['disabled'];
      };
      'und-radio': SolidJSX.HTMLAttributes<UndRadioElement> & {
        /** Value submitted, and the group's `value`, when this option is checked. */
        value?: UndRadioElement['value'];
        'prop:value'?: UndRadioElement['value'];
        /** Visible label text (or pass the label as children). */
        label?: UndRadioElement['label'];
        'prop:label'?: UndRadioElement['label'];
        /** Help text under the option label. */
        description?: UndRadioElement['description'];
        'prop:description'?: UndRadioElement['description'];
        /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
        checked?: boolean;
        'prop:checked'?: UndRadioElement['checked'];
        /** Disables this option only. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioElement['disabled'];
      };
      'und-radio-group': SolidJSX.HTMLAttributes<UndRadioGroupElement> & {
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndRadioGroupElement['label'];
        'prop:label'?: UndRadioGroupElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndRadioGroupElement['description'];
        'prop:description'?: UndRadioGroupElement['description'];
        /** Error message for the group. Setting it marks the group invalid. */
        error?: UndRadioGroupElement['error'];
        'prop:error'?: UndRadioGroupElement['error'];
        /** Value of the checked option (`''` when none is checked). */
        value?: UndRadioGroupElement['value'];
        'prop:value'?: UndRadioGroupElement['value'];
        /** Value checked after a form reset (defaults to the initial value). */
        'default-value'?: UndRadioGroupElement['defaultValue'];
        'prop:defaultValue'?: UndRadioGroupElement['defaultValue'];
        /** Name shared by the options and submitted with the form data. */
        name?: UndRadioGroupElement['name'];
        'prop:name'?: UndRadioGroupElement['name'];
        /** Requires a choice before the form submits. */
        required?: boolean;
        'prop:required'?: UndRadioGroupElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioGroupElement['disabled'];
        /** Layout of the options. Arrow keys work in both directions either way. */
        orientation?: UndRadioGroupElement['orientation'];
        'prop:orientation'?: UndRadioGroupElement['orientation'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-radio-list': SolidJSX.HTMLAttributes<UndRadioListElement> & {
        /** Draws a hairline between rows. */
        dividers?: boolean;
        'prop:dividers'?: UndRadioListElement['dividers'];
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndRadioListElement['label'];
        'prop:label'?: UndRadioListElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndRadioListElement['description'];
        'prop:description'?: UndRadioListElement['description'];
        /** Error message for the group. Setting it marks the group invalid. */
        error?: UndRadioListElement['error'];
        'prop:error'?: UndRadioListElement['error'];
        /** Value of the checked option (`''` when none is checked). */
        value?: UndRadioListElement['value'];
        'prop:value'?: UndRadioListElement['value'];
        /** Value checked after a form reset (defaults to the initial value). */
        'default-value'?: UndRadioListElement['defaultValue'];
        'prop:defaultValue'?: UndRadioListElement['defaultValue'];
        /** Name shared by the options and submitted with the form data. */
        name?: UndRadioListElement['name'];
        'prop:name'?: UndRadioListElement['name'];
        /** Requires a choice before the form submits. */
        required?: boolean;
        'prop:required'?: UndRadioListElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioListElement['disabled'];
        /** Layout of the options. Arrow keys work in both directions either way. */
        orientation?: UndRadioListElement['orientation'];
        'prop:orientation'?: UndRadioListElement['orientation'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-resize-handle': SolidJSX.HTMLAttributes<UndResizeHandleElement> & {
        /** `vertical` (default): a vertical bar that resizes width. `horizontal`: a horizontal bar that resizes height. */
        orientation?: UndResizeHandleElement['orientation'];
        'prop:orientation'?: UndResizeHandleElement['orientation'];
        /** Size of the resized element as a percentage of its container. Unset: measured from the layout. */
        value?: UndResizeHandleElement['value'];
        'prop:value'?: UndResizeHandleElement['value'];
        /** Smallest size, in percent. */
        min?: UndResizeHandleElement['min'];
        'prop:min'?: UndResizeHandleElement['min'];
        /** Largest size, in percent. */
        max?: UndResizeHandleElement['max'];
        'prop:max'?: UndResizeHandleElement['max'];
        /** Percent moved by one arrow key press. */
        step?: UndResizeHandleElement['step'];
        'prop:step'?: UndResizeHandleElement['step'];
        /** Lets Enter collapse the element to nothing and restore it. */
        collapsible?: boolean;
        'prop:collapsible'?: UndResizeHandleElement['collapsible'];
        /** The element is collapsed (size zero). */
        collapsed?: boolean;
        'prop:collapsed'?: UndResizeHandleElement['collapsed'];
        /** Id of the element to resize. Default: the previous sibling (the next one with `reverse`; with `for`, add `reverse` when the named element comes after the handle). */
        for?: UndResizeHandleElement['for'];
        'prop:for'?: UndResizeHandleElement['for'];
        /** The element to resize sits after the handle (an end panel), so dragging toward it shrinks it. */
        reverse?: boolean;
        'prop:reverse'?: UndResizeHandleElement['reverse'];
        /** Shows the grab pill only on hover, keyboard focus and drag instead of at rest. */
        'hover-pill'?: boolean;
        'prop:hoverPill'?: UndResizeHandleElement['hoverPill'];
        /** Accessible name (English default; override per locale). An `aria-label` or `aria-labelledby` attribute wins. */
        label?: UndResizeHandleElement['label'];
        'prop:label'?: UndResizeHandleElement['label'];
        'onUnd-resize'?: (event: CustomEvent<unknown>) => void;
      };
      'und-scroll-area': SolidJSX.HTMLAttributes<UndScrollAreaElement> & {
        /** Scroll direction: `vertical` (default), `horizontal`, or `both`. Edge fades follow the main axis (the block axis for `both`). */
        orientation?: UndScrollAreaElement['orientation'];
        'prop:orientation'?: UndScrollAreaElement['orientation'];
        /** Accessible name. With it, an overflowing area is exposed as a region landmark. */
        label?: UndScrollAreaElement['label'];
        'prop:label'?: UndScrollAreaElement['label'];
      };
      'und-section': SolidJSX.HTMLAttributes<UndSectionElement> & {
        /** Accessible name of the region. Takes precedence over the heading text. */
        label?: UndSectionElement['label'];
        'prop:label'?: UndSectionElement['label'];
        /** Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `5` (20 px). */
        padding?: UndSectionElement['padding'];
        'prop:padding'?: UndSectionElement['padding'];
        /** Inline (start and end) padding, a space step. Wins over `padding`. */
        'padding-inline'?: UndSectionElement['paddingInline'];
        'prop:paddingInline'?: UndSectionElement['paddingInline'];
        /** Block (top and bottom) padding, a space step. Wins over `padding`. */
        'padding-block'?: UndSectionElement['paddingBlock'];
        'prop:paddingBlock'?: UndSectionElement['paddingBlock'];
        /** Inline-start padding, a space step. Wins over `padding-inline`. */
        'padding-inline-start'?: UndSectionElement['paddingInlineStart'];
        'prop:paddingInlineStart'?: UndSectionElement['paddingInlineStart'];
        /** Inline-end padding, a space step. Wins over `padding-inline`. */
        'padding-inline-end'?: UndSectionElement['paddingInlineEnd'];
        'prop:paddingInlineEnd'?: UndSectionElement['paddingInlineEnd'];
        /** Block-start padding, a space step. Wins over `padding-block`. */
        'padding-block-start'?: UndSectionElement['paddingBlockStart'];
        'prop:paddingBlockStart'?: UndSectionElement['paddingBlockStart'];
        /** Block-end padding, a space step. Wins over `padding-block`. */
        'padding-block-end'?: UndSectionElement['paddingBlockEnd'];
        'prop:paddingBlockEnd'?: UndSectionElement['paddingBlockEnd'];
        /** Background: `section` (default, the surface colour), `transparent` or `muted`. */
        variant?: UndSectionElement['variant'];
        'prop:variant'?: UndSectionElement['variant'];
        /** Legacy background, wins over `variant`: `default` (none) or `subtle`. */
        tone?: UndSectionElement['tone'];
        'prop:tone'?: UndSectionElement['tone'];
        /** Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`. */
        dividers?: UndSectionElement['dividers'];
        'prop:dividers'?: UndSectionElement['dividers'];
      };
      'und-segmented-control': SolidJSX.HTMLAttributes<UndSegmentedControlElement> & {
        /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
        orientation?: UndSegmentedControlElement['orientation'];
        'prop:orientation'?: UndSegmentedControlElement['orientation'];
        /** `md` (default) or `sm` (20px segments, 12px text). */
        size?: UndSegmentedControlElement['size'];
        'prop:size'?: UndSegmentedControlElement['size'];
        /** `hug` (default) sizes segments to their content; `fill` stretches the control to its container and shares the width equally. */
        layout?: UndSegmentedControlElement['layout'];
        'prop:layout'?: UndSegmentedControlElement['layout'];
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndSegmentedControlElement['label'];
        'prop:label'?: UndSegmentedControlElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndSegmentedControlElement['description'];
        'prop:description'?: UndSegmentedControlElement['description'];
        /** Error message for the group. Setting it marks the group invalid. */
        error?: UndSegmentedControlElement['error'];
        'prop:error'?: UndSegmentedControlElement['error'];
        /** Value of the checked option (`''` when none is checked). */
        value?: UndSegmentedControlElement['value'];
        'prop:value'?: UndSegmentedControlElement['value'];
        /** Value checked after a form reset (defaults to the initial value). */
        'default-value'?: UndSegmentedControlElement['defaultValue'];
        'prop:defaultValue'?: UndSegmentedControlElement['defaultValue'];
        /** Name shared by the options and submitted with the form data. */
        name?: UndSegmentedControlElement['name'];
        'prop:name'?: UndSegmentedControlElement['name'];
        /** Requires a choice before the form submits. */
        required?: boolean;
        'prop:required'?: UndSegmentedControlElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndSegmentedControlElement['disabled'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-segmented-control-item': SolidJSX.HTMLAttributes<UndSegmentedControlItemElement> & {
        /** Shows only the icon; the label still names the segment for assistive technology. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSegmentedControlItemElement['labelHidden'];
        /** Value submitted, and the group's `value`, when this option is checked. */
        value?: UndSegmentedControlItemElement['value'];
        'prop:value'?: UndSegmentedControlItemElement['value'];
        /** Visible label text (or pass the label as children). */
        label?: UndSegmentedControlItemElement['label'];
        'prop:label'?: UndSegmentedControlItemElement['label'];
        /** Help text under the option label. */
        description?: UndSegmentedControlItemElement['description'];
        'prop:description'?: UndSegmentedControlItemElement['description'];
        /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
        checked?: boolean;
        'prop:checked'?: UndSegmentedControlItemElement['checked'];
        /** Disables this option only. */
        disabled?: boolean;
        'prop:disabled'?: UndSegmentedControlItemElement['disabled'];
      };
      'und-select': SolidJSX.HTMLAttributes<UndSelectElement> & {
        /** Where the custom listbox opens: `popover` (default), `bottom-sheet` (a sheet from the bottom edge, where the list owns the keyboard) or `adaptive` (a sheet on a narrow screen with a coarse pointer). */
        presentation?: UndSelectElement['presentation'];
        'prop:presentation'?: UndSelectElement['presentation'];
        /** Look of the custom trigger: `default` (bordered field) or `ghost` (borderless, sized to its text, for toolbars). */
        variant?: UndSelectElement['variant'];
        'prop:variant'?: UndSelectElement['variant'];
        /** Hides the label (and description) visually; the label stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSelectElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndSelectElement['optional'];
        /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, swaps the chevron for a status icon and shows `status-message`. */
        status?: UndSelectElement['status'];
        'prop:status'?: UndSelectElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndSelectElement['statusMessage'];
        'prop:statusMessage'?: UndSelectElement['statusMessage'];
        /** Where the status or error message sits: `attached` (default, tucked under the trigger), `detached`, or `tooltip` (only the icon; the status message is its tooltip and part of the trigger's description). */
        'status-variant'?: UndSelectElement['statusVariant'];
        'prop:statusVariant'?: UndSelectElement['statusVariant'];
        /** Shows a clear button while a non-empty option is selected (custom mode). Clearing selects the option with an empty value, or none. */
        clearable?: boolean;
        'prop:clearable'?: UndSelectElement['clearable'];
        /** Accessible name of the clear button. */
        'clear-label'?: UndSelectElement['clearLabel'];
        'prop:clearLabel'?: UndSelectElement['clearLabel'];
        /** How the custom trigger shows an option with a `data-description`: `label` (default, the label only), `inline` (label and description on one line) or `stacked` (the description on a second line). */
        'value-layout'?: UndSelectElement['valueLayout'];
        'prop:valueLayout'?: UndSelectElement['valueLayout'];
        /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
        mode?: UndSelectElement['mode'];
        'prop:mode'?: UndSelectElement['mode'];
        /** Size of the control. */
        size?: UndSelectElement['size'];
        'prop:size'?: UndSelectElement['size'];
        /** Visible label text, shown above the select as on `und-text-field`. It is also the accessible name; a `<label for>` on the inner select, `aria-labelledby` or `aria-label` works too. */
        label?: UndSelectElement['label'];
        'prop:label'?: UndSelectElement['label'];
        /** Help text under the label, announced as the select's description. */
        description?: UndSelectElement['description'];
        'prop:description'?: UndSelectElement['description'];
        /** Error message. Marks the select invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
        error?: UndSelectElement['error'];
        'prop:error'?: UndSelectElement['error'];
        /** Text shown in the custom trigger while the value is empty. */
        placeholder?: UndSelectElement['placeholder'];
        'prop:placeholder'?: UndSelectElement['placeholder'];
        /** Form field name in custom mode. Defaults to the inner select's `name`. */
        name?: UndSelectElement['name'];
        'prop:name'?: UndSelectElement['name'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndSelectElement['disabled'];
        /** Requires a non-empty value (the inner select's `required` also counts). */
        required?: boolean;
        'prop:required'?: UndSelectElement['required'];
        /** Whether the custom listbox is open. */
        open?: boolean;
        'prop:open'?: UndSelectElement['open'];
        /** The current value: the `value` of the selected option. */
        value?: UndSelectElement['value'];
        'prop:value'?: UndSelectElement['value'];
        'onChange'?: (event: Event) => void;
        'onInput'?: (event: Event) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-selectable-card': SolidJSX.HTMLAttributes<UndSelectableCardElement> & {
        /** Resting shadow depth: `none` (default), `low`, `med` or `high`. The selection ring layers on top. */
        elevation?: UndSelectableCardElement['elevation'];
        'prop:elevation'?: UndSelectableCardElement['elevation'];
        /** Fills the card with a tone (`blue`, `cyan`, `green`, `orange`, `pink`, `purple`, `red`, `teal`, `yellow`, `gray`); the selection ring takes the tone's edge colour. */
        color?: UndSelectableCardElement['color'];
        'prop:color'?: UndSelectableCardElement['color'];
        /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
        type?: UndSelectableCardElement['type'];
        'prop:type'?: UndSelectableCardElement['type'];
        /** Hides the check circle or box: the selected ring alone shows the state. The native input stays for keyboard, forms and assistive technology. */
        'hide-indicator'?: boolean;
        'prop:hideIndicator'?: UndSelectableCardElement['hideIndicator'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSelectableCardElement['checked'];
        /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndSelectableCardElement['defaultChecked'];
        'prop:defaultChecked'?: UndSelectableCardElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndSelectableCardElement['value'];
        'prop:value'?: UndSelectableCardElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSelectableCardElement['label'];
        'prop:label'?: UndSelectableCardElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSelectableCardElement['description'];
        'prop:description'?: UndSelectableCardElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSelectableCardElement['error'];
        'prop:error'?: UndSelectableCardElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSelectableCardElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSelectableCardElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSelectableCardElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSelectableCardElement['name'];
        'prop:name'?: UndSelectableCardElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndSelectableCardElement['status'];
        'prop:status'?: UndSelectableCardElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndSelectableCardElement['statusMessage'];
        'prop:statusMessage'?: UndSelectableCardElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndSelectableCardElement['statusVariant'];
        'prop:statusVariant'?: UndSelectableCardElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSelectableCardElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndSelectableCardElement['labelTooltip'];
        'prop:labelTooltip'?: UndSelectableCardElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-selectable-card-group': SolidJSX.HTMLAttributes<UndSelectableCardGroupElement> & {
        /** Visible group label; names the group. */
        label?: UndSelectableCardGroupElement['label'];
        'prop:label'?: UndSelectableCardGroupElement['label'];
        /** Hint under the label, referenced by `aria-describedby`. */
        description?: UndSelectableCardGroupElement['description'];
        'prop:description'?: UndSelectableCardGroupElement['description'];
        /** Error message under the cards; marks every card's input invalid. */
        error?: UndSelectableCardGroupElement['error'];
        'prop:error'?: UndSelectableCardGroupElement['error'];
        /** Form name given to every card's input (a generated one when unset). */
        name?: UndSelectableCardGroupElement['name'];
        'prop:name'?: UndSelectableCardGroupElement['name'];
        /** `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics. */
        type?: UndSelectableCardGroupElement['type'];
        'prop:type'?: UndSelectableCardGroupElement['type'];
        /** `horizontal` (default): cards in a wrapping row. `vertical`: one column. */
        orientation?: UndSelectableCardGroupElement['orientation'];
        'prop:orientation'?: UndSelectableCardGroupElement['orientation'];
        /** Disables every card. */
        disabled?: boolean;
        'prop:disabled'?: UndSelectableCardGroupElement['disabled'];
        /** Shows the "Required" marker after the label. */
        required?: boolean;
        'prop:required'?: UndSelectableCardGroupElement['required'];
        /** Hides the label and description visually (they still name the group). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSelectableCardGroupElement['labelHidden'];
        /** Initial choice: the `value` of the card to check (comma-separated for `multiple`). Read the live selection with the `value` property. */
        value?: UndSelectableCardGroupElement['initialValue'] | UndSelectableCardGroupElement['value'];
        'prop:initialValue'?: UndSelectableCardGroupElement['initialValue'];
        'prop:value'?: UndSelectableCardGroupElement['value'];
        'onChange'?: (event: Event) => void;
      };
      'und-side-nav': SolidJSX.HTMLAttributes<UndSideNavElement> & {
        /** Set by `und-app-shell` while the nav is shown in its narrow-layout drawer: the nav fills the panel and its `title` heading moves to the drawer header. */
        'in-drawer'?: boolean;
        'prop:inDrawer'?: UndSideNavElement['inDrawer'];
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndSideNavElement['label'];
        'prop:label'?: UndSideNavElement['label'];
        /** Collapsed to an icon rail. */
        collapsed?: boolean;
        'prop:collapsed'?: UndSideNavElement['collapsed'];
        /** Shows the button that collapses and expands the nav. */
        collapsible?: boolean;
        'prop:collapsible'?: UndSideNavElement['collapsible'];
        /** Name of the collapse button while the nav is expanded. */
        'collapse-label'?: UndSideNavElement['collapseLabel'];
        'prop:collapseLabel'?: UndSideNavElement['collapseLabel'];
        /** Name of the collapse button while the nav is collapsed. */
        'expand-label'?: UndSideNavElement['expandLabel'];
        'prop:expandLabel'?: UndSideNavElement['expandLabel'];
        'onUnd-collapse-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-side-nav-heading': SolidJSX.HTMLAttributes<UndSideNavHeadingElement> & {
        /** Smaller text under a `title` heading (an account name, a plan). */
        subheading?: UndSideNavHeadingElement['subheading'];
        'prop:subheading'?: UndSideNavHeadingElement['subheading'];
        /** Accessible name of the chevron button that opens the `menu` slot. */
        'menu-label'?: UndSideNavHeadingElement['menuLabel'];
        'prop:menuLabel'?: UndSideNavHeadingElement['menuLabel'];
        /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
        rail?: boolean;
        'prop:rail'?: UndSideNavHeadingElement['rail'];
        /** `group` (default) is a small group label; `title` is the app heading. */
        variant?: UndSideNavHeadingElement['variant'];
        'prop:variant'?: UndSideNavHeadingElement['variant'];
      };
      'und-side-nav-item': SolidJSX.HTMLAttributes<UndSideNavItemElement> & {
        /** Link target. Without it the item renders as a button. */
        href?: UndSideNavItemElement['href'];
        'prop:href'?: UndSideNavItemElement['href'];
        /** Marks the item as the current page (`aria-current="page"`). */
        current?: boolean;
        'prop:current'?: UndSideNavItemElement['current'];
        /** Disables the item. */
        disabled?: boolean;
        'prop:disabled'?: UndSideNavItemElement['disabled'];
        /** Accessible name when it differs from the text content (icon-only items). */
        label?: UndSideNavItemElement['label'];
        'prop:label'?: UndSideNavItemElement['label'];
        /** Where to open the link (`_blank` adds `rel="noopener noreferrer"`). */
        target?: UndSideNavItemElement['target'];
        'prop:target'?: UndSideNavItemElement['target'];
        /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
        rail?: boolean;
        'prop:rail'?: UndSideNavItemElement['rail'];
      };
      'und-side-nav-section': SolidJSX.HTMLAttributes<UndSideNavSectionElement> & {
        /** The text of the section button. */
        label?: UndSideNavSectionElement['label'];
        'prop:label'?: UndSideNavSectionElement['label'];
        /** Whether the nested items are shown. */
        expanded?: boolean;
        'prop:expanded'?: UndSideNavSectionElement['expanded'];
        /** Set by the parent `und-side-nav` while it is collapsed to the rail. */
        rail?: boolean;
        'prop:rail'?: UndSideNavSectionElement['rail'];
        'onUnd-toggle'?: (event: CustomEvent<unknown>) => void;
      };
      'und-skeleton': SolidJSX.HTMLAttributes<UndSkeletonElement> & {
        /** Placeholder shape. */
        shape?: UndSkeletonElement['shape'];
        'prop:shape'?: UndSkeletonElement['shape'];
        /** Number of text lines (`text` shape). The last of several lines is shorter. */
        lines?: UndSkeletonElement['lines'];
        'prop:lines'?: UndSkeletonElement['lines'];
        /** Corner radius: `none`/`0` square, `1` 4px, `2` 8px, `3`/`4` 12px (the default), `rounded` a pill. A circle stays round. */
        radius?: UndSkeletonElement['radius'];
        'prop:radius'?: UndSkeletonElement['radius'];
        /** Animation: `pulse` (a stepped fade), `shimmer` (a moving highlight) or `none`. */
        effect?: UndSkeletonElement['effect'];
        'prop:effect'?: UndSkeletonElement['effect'];
        /** Position in a group of skeletons; each step delays the fade by 100ms so the group fades in a wave. */
        index?: UndSkeletonElement['index'];
        'prop:index'?: UndSkeletonElement['index'];
      };
      'und-slider': SolidJSX.HTMLAttributes<UndSliderElement> & {
        /** `text` shows the formatted value after the track (`none`, the default, shows nothing). */
        'value-display'?: UndSliderElement['valueDisplay'];
        'prop:valueDisplay'?: UndSliderElement['valueDisplay'];
        /** Unit for the shown and announced value, as an `Intl.NumberFormat` unit (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set. */
        unit?: UndSliderElement['unit'];
        'prop:unit'?: UndSliderElement['unit'];
        /** Tick marks along the track: comma-separated values, each optionally `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`). */
        marks?: UndSliderElement['marks'];
        'prop:marks'?: UndSliderElement['marks'];
        /** The value (single mode) or the start of the range (range mode). */
        value?: UndSliderElement['value'];
        'prop:value'?: UndSliderElement['value'];
        /** The end of the range (range mode). Defaults to `max`. */
        'value-end'?: UndSliderElement['valueEnd'];
        'prop:valueEnd'?: UndSliderElement['valueEnd'];
        /** Smallest value. */
        min?: UndSliderElement['min'];
        'prop:min'?: UndSliderElement['min'];
        /** Largest value. */
        max?: UndSliderElement['max'];
        'prop:max'?: UndSliderElement['max'];
        /** Granularity of the value (arrow keys move one step). */
        step?: UndSliderElement['step'];
        'prop:step'?: UndSliderElement['step'];
        /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
        'large-step'?: UndSliderElement['largeStep'];
        'prop:largeStep'?: UndSliderElement['largeStep'];
        /** Two thumbs: `value` is the start and `value-end` the end of the range. */
        range?: boolean;
        'prop:range'?: UndSliderElement['range'];
        /** Accessible name suffix of the start thumb in range mode. */
        'start-label'?: UndSliderElement['startLabel'];
        'prop:startLabel'?: UndSliderElement['startLabel'];
        /** Accessible name suffix of the end thumb in range mode. */
        'end-label'?: UndSliderElement['endLabel'];
        'prop:endLabel'?: UndSliderElement['endLabel'];
        /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
        formatOptions?: UndSliderElement['formatOptions'];
        'prop:formatOptions'?: UndSliderElement['formatOptions'];
        /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
        valueText?: UndSliderElement['valueText'];
        'prop:valueText'?: UndSliderElement['valueText'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSliderElement['label'];
        'prop:label'?: UndSliderElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSliderElement['description'];
        'prop:description'?: UndSliderElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSliderElement['error'];
        'prop:error'?: UndSliderElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSliderElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSliderElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSliderElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSliderElement['name'];
        'prop:name'?: UndSliderElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndSliderElement['status'];
        'prop:status'?: UndSliderElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndSliderElement['statusMessage'];
        'prop:statusMessage'?: UndSliderElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndSliderElement['statusVariant'];
        'prop:statusVariant'?: UndSliderElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSliderElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndSliderElement['labelTooltip'];
        'prop:labelTooltip'?: UndSliderElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-snap-paging': SolidJSX.HTMLAttributes<UndSnapPagingElement> & {
        /** What one flick moves: `view` lands on the item start nearest one viewport on; `item` moves one item. */
        pages?: UndSnapPagingElement['pages'];
        'prop:pages'?: UndSnapPagingElement['pages'];
        /** Accessible name of the scrolling row. */
        label?: UndSnapPagingElement['label'];
        'prop:label'?: UndSnapPagingElement['label'];
        'onUnd-page-change'?: (event: CustomEvent<{ page: number; pages: number }>) => void;
      };
      'und-spinner': SolidJSX.HTMLAttributes<UndSpinnerElement> & {
        /** Size of the spinner. */
        size?: UndSpinnerElement['size'];
        'prop:size'?: UndSpinnerElement['size'];
        /** Colour: `default` (accent), `subtle` (secondary text colour), `on-media` (white, for dark or photo backgrounds) or `inherit` (the current text colour, such as inside a button). */
        shade?: UndSpinnerElement['shade'];
        'prop:shade'?: UndSpinnerElement['shade'];
        /** Accessible name. Localize it. */
        label?: UndSpinnerElement['label'];
        'prop:label'?: UndSpinnerElement['label'];
        /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
        decorative?: boolean;
        'prop:decorative'?: UndSpinnerElement['decorative'];
        /** Shows the `label` text under the ring. Rich content (a title and a hint) can be slotted instead; the `label` attribute stays the spoken name. */
        'show-label'?: boolean;
        'prop:showLabel'?: UndSpinnerElement['showLabel'];
      };
      'und-stack': SolidJSX.HTMLAttributes<UndStackElement> & {
        /** Main axis: `column` (default) or `vertical`, `row` or `horizontal`. */
        direction?: UndStackElement['direction'];
        'prop:direction'?: UndStackElement['direction'];
        /** Gap between items, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `4`. */
        gap?: UndStackElement['gap'];
        'prop:gap'?: UndStackElement['gap'];
        /** Cross-axis alignment. */
        'align-items'?: UndStackElement['alignItems'];
        'prop:alignItems'?: UndStackElement['alignItems'];
        /** Main-axis distribution. */
        'justify-content'?: UndStackElement['justifyContent'];
        'prop:justifyContent'?: UndStackElement['justifyContent'];
        /** Horizontal alignment whatever the direction: the main axis of a row (`start`, `center`, `end`, `between`, `around`, `evenly`), the cross axis of a column (`start`, `center`, `end`, `stretch`). Wins over `align-items` and `justify-content`. */
        'h-align'?: UndStackElement['hAlign'];
        'prop:hAlign'?: UndStackElement['hAlign'];
        /** Vertical alignment whatever the direction: the cross axis of a row (`start`, `center`, `end`, `stretch`), the main axis of a column (`start`, `center`, `end`, `between`, `around`, `evenly`). */
        'v-align'?: UndStackElement['vAlign'];
        'prop:vAlign'?: UndStackElement['vAlign'];
        /** Lets items wrap onto further lines. A bare attribute wraps; the values `wrap`, `wrap-reverse` and `nowrap` are accepted too. */
        wrap?: UndStackElement['wrap'];
        'prop:wrap'?: UndStackElement['wrap'];
        /** Shrinks to its content instead of filling the line. */
        inline?: boolean;
        'prop:inline'?: UndStackElement['inline'];
        /** Scrolls its own overflow (`overflow: auto`). Give it a size, and an `aria-label` plus `tabindex="0"` when the content has nothing focusable. */
        scrollable?: boolean;
        'prop:scrollable'?: UndStackElement['scrollable'];
        /** Padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). */
        padding?: UndStackElement['padding'];
        'prop:padding'?: UndStackElement['padding'];
        /** Inline (start and end) padding, a space step. Wins over `padding`. */
        'padding-inline'?: UndStackElement['paddingInline'];
        'prop:paddingInline'?: UndStackElement['paddingInline'];
        /** Block (top and bottom) padding, a space step. Wins over `padding`. */
        'padding-block'?: UndStackElement['paddingBlock'];
        'prop:paddingBlock'?: UndStackElement['paddingBlock'];
        /** Inline-start padding, a space step. Wins over `padding-inline`. */
        'padding-inline-start'?: UndStackElement['paddingInlineStart'];
        'prop:paddingInlineStart'?: UndStackElement['paddingInlineStart'];
        /** Inline-end padding, a space step. Wins over `padding-inline`. */
        'padding-inline-end'?: UndStackElement['paddingInlineEnd'];
        'prop:paddingInlineEnd'?: UndStackElement['paddingInlineEnd'];
        /** Block-start padding, a space step. Wins over `padding-block`. */
        'padding-block-start'?: UndStackElement['paddingBlockStart'];
        'prop:paddingBlockStart'?: UndStackElement['paddingBlockStart'];
        /** Block-end padding, a space step. Wins over `padding-block`. */
        'padding-block-end'?: UndStackElement['paddingBlockEnd'];
        'prop:paddingBlockEnd'?: UndStackElement['paddingBlockEnd'];
      };
      'und-status-dot': SolidJSX.HTMLAttributes<UndStatusDotElement> & {
        /** Color intent and shape. */
        tone?: UndStatusDotElement['tone'];
        'prop:tone'?: UndStatusDotElement['tone'];
        /** Accessible name of a dot that has no visible text ("Online"). Ignored when the element has text. */
        label?: UndStatusDotElement['label'];
        'prop:label'?: UndStatusDotElement['label'];
        /** `auto` draws a different shape per tone; `dot` a round dot for every tone (only next to visible text). */
        shape?: UndStatusDotElement['shape'];
        'prop:shape'?: UndStatusDotElement['shape'];
        /** Pulses the dot to show ongoing activity (still under reduced motion). */
        pulse?: boolean;
        'prop:pulse'?: UndStatusDotElement['pulse'];
      };
      'und-step': SolidJSX.HTMLAttributes<UndStepElement> & {
        /** Visible label (or pass the label as children). */
        label?: UndStepElement['label'];
        'prop:label'?: UndStepElement['label'];
        /** Supporting text under the label. */
        description?: UndStepElement['description'];
        'prop:description'?: UndStepElement['description'];
        /** Flags the step: `error` (red cross), `success` (green check) or `accent` (current-step mark). Otherwise the stepper derives the look from `current`. */
        status?: UndStepElement['status'];
        'prop:status'?: UndStepElement['status'];
        /** The indicator: `auto` (check, current mark or number), `number`, or `none`. Put an icon in `slot="indicator"` for a custom one. */
        indicator?: UndStepElement['indicator'];
        'prop:indicator'?: UndStepElement['indicator'];
        /** Marks the step as optional and shows `optional-label` next to the label. */
        optional?: boolean;
        'prop:optional'?: UndStepElement['optional'];
        /** Text shown next to the label of an optional step. */
        'optional-label'?: UndStepElement['optionalLabel'];
        'prop:optionalLabel'?: UndStepElement['optionalLabel'];
        /** The step's state, managed by `und-stepper`. */
        state?: UndStepElement['state'];
        'prop:state'?: UndStepElement['state'];
        /** Layout, managed by `und-stepper`. */
        orientation?: UndStepElement['orientation'];
        'prop:orientation'?: UndStepElement['orientation'];
        'on-track'?: boolean;
        'prop:onTrack'?: UndStepElement['onTrack'];
        index?: UndStepElement['index'];
        'prop:index'?: UndStepElement['index'];
        total?: UndStepElement['total'];
        'prop:total'?: UndStepElement['total'];
        clickable?: boolean;
        'prop:clickable'?: UndStepElement['clickable'];
      };
      'und-stepper': SolidJSX.HTMLAttributes<UndStepperElement> & {
        /** Where the indicator sits: `inline` (default, a rail above or beside each step) or `on-track` (indicators joined by a connector line). */
        'indicator-position'?: UndStepperElement['indicatorPosition'];
        'prop:indicatorPosition'?: UndStepperElement['indicatorPosition'];
        /** Horizontal only: when the steps would each get less than this width (px), the stepper collapses to the current step with previous and next buttons. */
        'minimum-step-width'?: UndStepperElement['minimumStepWidth'];
        'prop:minimumStepWidth'?: UndStepperElement['minimumStepWidth'];
        /** Set while the horizontal stepper is collapsed to the current step. */
        collapsed?: boolean;
        'prop:collapsed'?: UndStepperElement['collapsed'];
        /** Zero-based position of the current step. A value past the last step marks every step completed. */
        current?: UndStepperElement['current'];
        'prop:current'?: UndStepperElement['current'];
        /** Layout of the steps. */
        orientation?: UndStepperElement['orientation'];
        'prop:orientation'?: UndStepperElement['orientation'];
        /** Accessible name of the list (`aria-label`), for example "Checkout progress". */
        label?: UndStepperElement['label'];
        'prop:label'?: UndStepperElement['label'];
        /** Makes the steps the user can go to buttons. */
        clickable?: boolean;
        'prop:clickable'?: UndStepperElement['clickable'];
        /** With `clickable`, lets the user go to any step, not only completed ones. */
        'non-linear'?: boolean;
        'prop:nonLinear'?: UndStepperElement['nonLinear'];
        'onUnd-step-select'?: (event: CustomEvent<unknown>) => void;
      };
      'und-swipe': SolidJSX.HTMLAttributes<UndSwipeElement> & {
        /** What a swipe does: `reveal` rests the row open with every action a real button; `commit` runs the outermost action when the swipe goes far enough. */
        behavior?: UndSwipeElement['behavior'];
        'prop:behavior'?: UndSwipeElement['behavior'];
        /** The side currently open (`leading` or `trailing`), if any. Set it to open a side from code, or remove it to close. */
        open?: UndSwipeElement['open'];
        'prop:open'?: UndSwipeElement['open'];
        /** Turns the gesture off. The actions stay in the DOM. */
        disabled?: boolean;
        'prop:disabled'?: UndSwipeElement['disabled'];
        'onUnd-swipe-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-swipe-action'?: (event: CustomEvent<unknown>) => void;
      };
      'und-swipe-action': SolidJSX.HTMLAttributes<UndSwipeActionElement> & {
        /** Color: `accent`, `neutral`, `danger`, `success` or `warning`. */
        variant?: UndSwipeActionElement['variant'];
        'prop:variant'?: UndSwipeActionElement['variant'];
        /** Disables the action. */
        disabled?: boolean;
        'prop:disabled'?: UndSwipeActionElement['disabled'];
        /** Accessible name when the visible label is an icon only. */
        label?: UndSwipeActionElement['label'];
        'prop:label'?: UndSwipeActionElement['label'];
      };
      'und-switch': SolidJSX.HTMLAttributes<UndSwitchElement> & {
        /** Which side of the switch the label sits on: `end` (default) or `start`. */
        'label-position'?: UndSwitchElement['labelPosition'];
        'prop:labelPosition'?: UndSwitchElement['labelPosition'];
        /** `hug` (default) keeps the label next to the switch; `spread` pushes the label and the switch to opposite ends of the row (settings lists). */
        'label-spacing'?: UndSwitchElement['labelSpacing'];
        'prop:labelSpacing'?: UndSwitchElement['labelSpacing'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSwitchElement['checked'];
        /** Initial checked state, restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndSwitchElement['defaultChecked'];
        'prop:defaultChecked'?: UndSwitchElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndSwitchElement['value'];
        'prop:value'?: UndSwitchElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSwitchElement['label'];
        'prop:label'?: UndSwitchElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSwitchElement['description'];
        'prop:description'?: UndSwitchElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSwitchElement['error'];
        'prop:error'?: UndSwitchElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSwitchElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSwitchElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSwitchElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSwitchElement['name'];
        'prop:name'?: UndSwitchElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndSwitchElement['status'];
        'prop:status'?: UndSwitchElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndSwitchElement['statusMessage'];
        'prop:statusMessage'?: UndSwitchElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndSwitchElement['statusVariant'];
        'prop:statusVariant'?: UndSwitchElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndSwitchElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndSwitchElement['labelTooltip'];
        'prop:labelTooltip'?: UndSwitchElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-tab': SolidJSX.HTMLAttributes<UndTabElement> & {
        /** Makes the tab a menu button: `und-menu-item` children with `slot="menu"` become its options. The tab is selected while the tabs' `value` is one of the item values, and then shows that item's label. */
        menu?: boolean;
        'prop:menu'?: UndTabElement['menu'];
        /** Label of a `menu` tab while none of its items is selected. */
        label?: UndTabElement['label'];
        'prop:label'?: UndTabElement['label'];
        /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
        value?: UndTabElement['value'];
        'prop:value'?: UndTabElement['value'];
        /** Disables the tab. Arrow keys skip it and it cannot be selected. */
        disabled?: boolean;
        'prop:disabled'?: UndTabElement['disabled'];
        /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
        selected?: boolean;
        'prop:selected'?: UndTabElement['selected'];
        selectedLabel?: UndTabElement['selectedLabel'];
        'prop:selectedLabel'?: UndTabElement['selectedLabel'];
        pattern?: UndTabElement['pattern'];
        'prop:pattern'?: UndTabElement['pattern'];
        boldText?: UndTabElement['boldText'];
        'prop:boldText'?: UndTabElement['boldText'];
      };
      'und-tab-menu': SolidJSX.HTMLAttributes<UndTabMenuElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndTabMenuElement['label'];
        'prop:label'?: UndTabMenuElement['label'];
        /** Layout of the links. */
        orientation?: UndTabMenuElement['orientation'];
        'prop:orientation'?: UndTabMenuElement['orientation'];
        /** Draws a rail under horizontal links (vertical links always have one). */
        divider?: boolean;
        'prop:divider'?: UndTabMenuElement['divider'];
      };
      'und-tab-panel': SolidJSX.HTMLAttributes<UndTabPanelElement> & {
        /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
        value?: UndTabPanelElement['value'];
        'prop:value'?: UndTabPanelElement['value'];
      };
      'und-table': SolidJSX.HTMLAttributes<UndTableElement> & {
        /** Accessible name of the scroll region. Defaults to the caption text. */
        label?: UndTableElement['label'];
        'prop:label'?: UndTableElement['label'];
        /** Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the default) and `spacious` (12/16 px). */
        density?: UndTableElement['density'];
        'prop:density'?: UndTableElement['density'];
        /** Shades every other body row. */
        striped?: boolean;
        'prop:striped'?: UndTableElement['striped'];
        /** Tints the body row under the pointer. */
        hoverable?: boolean;
        'prop:hoverable'?: UndTableElement['hoverable'];
        /** Draws a divider between columns. */
        'column-dividers'?: boolean;
        'prop:columnDividers'?: UndTableElement['columnDividers'];
        /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
        'sticky-header'?: boolean;
        'prop:stickyHeader'?: UndTableElement['stickyHeader'];
        /** Keeps the table without a card even when `framed` is set (the default look since 0.5). */
        bare?: boolean;
        'prop:bare'?: UndTableElement['bare'];
        /** Draws a rounded card (border, radius, surface) around the table. Off by default: the table sits on its container. */
        framed?: boolean;
        'prop:framed'?: UndTableElement['framed'];
        /** Keeps the first column visible while the region scrolls horizontally. */
        'sticky-first-column'?: boolean;
        'prop:stickyFirstColumn'?: UndTableElement['stickyFirstColumn'];
        /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
        resizable?: boolean;
        'prop:resizable'?: UndTableElement['resizable'];
        /** Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless. */
        'hidden-columns'?: UndTableElement['hiddenColumns'];
        'prop:hiddenColumns'?: UndTableElement['hiddenColumns'];
        /** Hides the built-in selection bar, for a table whose bulk actions live in your own toolbar. Rows still get `data-selected` and the count is still announced. */
        'selection-bar-hidden'?: boolean;
        'prop:selectionBarHidden'?: UndTableElement['selectionBarHidden'];
        /** Text of the selected-count status; `{count}` is replaced. */
        'selection-message'?: UndTableElement['selectionMessage'];
        'prop:selectionMessage'?: UndTableElement['selectionMessage'];
        /** Accessible name of a resize handle; `{column}` is replaced by the header text. */
        'resize-label'?: UndTableElement['resizeLabel'];
        'prop:resizeLabel'?: UndTableElement['resizeLabel'];
        /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
        'sort-message'?: UndTableElement['sortMessage'];
        'prop:sortMessage'?: UndTableElement['sortMessage'];
        /** Word used for `{direction}` when sorting ascending. */
        'ascending-label'?: UndTableElement['ascendingLabel'];
        'prop:ascendingLabel'?: UndTableElement['ascendingLabel'];
        /** Word used for `{direction}` when sorting descending. */
        'descending-label'?: UndTableElement['descendingLabel'];
        'prop:descendingLabel'?: UndTableElement['descendingLabel'];
        'onUnd-sort'?: (event: CustomEvent<unknown>) => void;
        'onUnd-selection-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-column-resize'?: (event: CustomEvent<unknown>) => void;
        'onUnd-expand-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-columns-change'?: (event: CustomEvent<{ hidden: number[] }>) => void;
      };
      'und-tabs': SolidJSX.HTMLAttributes<UndTabsElement> & {
        /** `nav`: a navigation landmark of buttons marked with `aria-current` (the default). `tabs`: the WAI-ARIA tabs pattern. Unset: `tabs` when the element has `und-tab-panel` children, otherwise `nav`. */
        pattern?: UndTabsElement['pattern'];
        'prop:pattern'?: UndTabsElement['pattern'];
        /** `hug` (default) sizes tabs to their content; `fill` shares the width equally. */
        layout?: UndTabsElement['layout'];
        'prop:layout'?: UndTabsElement['layout'];
        /** Tab size: `md` (default) or `lg`. */
        size?: UndTabsElement['size'];
        'prop:size'?: UndTabsElement['size'];
        /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
        value?: UndTabsElement['value'];
        'prop:value'?: UndTabsElement['value'];
        /** Layout and arrow-key axis of the tab list. */
        orientation?: UndTabsElement['orientation'];
        'prop:orientation'?: UndTabsElement['orientation'];
        /** `manual` (default) waits for Enter, Space or a click; `automatic` selects a tab as soon as it receives focus (the behaviour before 0.5). */
        activation?: UndTabsElement['activation'];
        'prop:activation'?: UndTabsElement['activation'];
        /** Accessible name of the tab list. The `nav` pattern defaults to "Tabs". */
        label?: UndTabsElement['label'];
        'prop:label'?: UndTabsElement['label'];
        /** Draws a rail under a horizontal tab list (a vertical list always has one). */
        divider?: boolean;
        'prop:divider'?: UndTabsElement['divider'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-text': SolidJSX.HTMLAttributes<UndTextElement> & {
        /** Type scale step. `inherit` keeps the surrounding font size and line height. */
        size?: UndTextElement['size'];
        'prop:size'?: UndTextElement['size'];
        /** Type role from the type scale; wins over `size`. `body` 14/20, `large` 17/24 semibold, `label` 14/20 medium, `supporting` 12/20, `code` 14/20 monospace, `display-1` to `display-3` 42, 35 and 29 px regular. */
        type?: UndTextElement['type'];
        'prop:type'?: UndTextElement['type'];
        /** Font weight. Unset keeps the weight of the size. */
        weight?: UndTextElement['weight'];
        'prop:weight'?: UndTextElement['weight'];
        /** Color intent. */
        tone?: UndTextElement['tone'];
        'prop:tone'?: UndTextElement['tone'];
        /** Text alignment (logical: `start`, `center`, `end`). */
        align?: UndTextElement['align'];
        'prop:align'?: UndTextElement['align'];
        /** Line wrapping. */
        'text-wrap'?: UndTextElement['textWrap'];
        'prop:textWrap'?: UndTextElement['textWrap'];
        /** Draws a line through the text. */
        strikethrough?: boolean;
        'prop:strikethrough'?: UndTextElement['strikethrough'];
        /** Uses tabular (equal width) numbers, for figures that line up. */
        tabular?: boolean;
        'prop:tabular'?: UndTextElement['tabular'];
        /** Clamps the text to this many lines and ends it with an ellipsis (visual only; the full text stays available to assistive technology). Unset or 0 shows all of it. A clamped text is block level. */
        lines?: UndTextElement['lines'];
        'prop:lines'?: UndTextElement['lines'];
        /** Lays the text out as a block instead of inline. */
        block?: boolean;
        'prop:block'?: UndTextElement['block'];
      };
      'und-text-field': SolidJSX.HTMLAttributes<UndTextFieldElement> & {
        /** Shows a clear button while the input has a value. */
        clearable?: boolean;
        'prop:clearable'?: UndTextFieldElement['clearable'];
        /** Shows a spinner at the end of the input (async validation, search). */
        loading?: boolean;
        'prop:loading'?: UndTextFieldElement['loading'];
        /** Input type. */
        type?: UndTextFieldElement['type'];
        'prop:type'?: UndTextFieldElement['type'];
        /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
        value?: UndTextFieldElement['value'];
        'prop:value'?: UndTextFieldElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextFieldElement['defaultValue'];
        'prop:defaultValue'?: UndTextFieldElement['defaultValue'];
        /** Size of the field. */
        size?: UndTextFieldElement['size'];
        'prop:size'?: UndTextFieldElement['size'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextFieldElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextFieldElement['placeholder'];
        'prop:placeholder'?: UndTextFieldElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
        autocomplete?: UndTextFieldElement['autocomplete'];
        'prop:autocomplete'?: UndTextFieldElement['autocomplete'];
        /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
        inputmode?: UndTextFieldElement['inputMode'];
        'prop:inputMode'?: UndTextFieldElement['inputMode'];
        /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
        enterkeyhint?: UndTextFieldElement['enterKeyHint'];
        'prop:enterKeyHint'?: UndTextFieldElement['enterKeyHint'];
        /** Minimum length (native validation). */
        minlength?: UndTextFieldElement['minLength'];
        'prop:minLength'?: UndTextFieldElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextFieldElement['maxLength'];
        'prop:maxLength'?: UndTextFieldElement['maxLength'];
        /** Pattern the value must match (native validation). */
        pattern?: UndTextFieldElement['pattern'];
        'prop:pattern'?: UndTextFieldElement['pattern'];
        /** Minimum for `type="number"`. */
        min?: UndTextFieldElement['min'];
        'prop:min'?: UndTextFieldElement['min'];
        /** Maximum for `type="number"`. */
        max?: UndTextFieldElement['max'];
        'prop:max'?: UndTextFieldElement['max'];
        /** Step for `type="number"`. */
        step?: UndTextFieldElement['step'];
        'prop:step'?: UndTextFieldElement['step'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextFieldElement['label'];
        'prop:label'?: UndTextFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextFieldElement['description'];
        'prop:description'?: UndTextFieldElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextFieldElement['error'];
        'prop:error'?: UndTextFieldElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextFieldElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextFieldElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextFieldElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextFieldElement['name'];
        'prop:name'?: UndTextFieldElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndTextFieldElement['status'];
        'prop:status'?: UndTextFieldElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndTextFieldElement['statusMessage'];
        'prop:statusMessage'?: UndTextFieldElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndTextFieldElement['statusVariant'];
        'prop:statusVariant'?: UndTextFieldElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTextFieldElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndTextFieldElement['labelTooltip'];
        'prop:labelTooltip'?: UndTextFieldElement['labelTooltip'];
        'onUnd-clear'?: (event: CustomEvent<unknown>) => void;
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-textarea': SolidJSX.HTMLAttributes<UndTextareaElement> & {
        /** Size: `lg` adds block padding (`sm` and `md` look alike). */
        size?: UndTextareaElement['size'];
        'prop:size'?: UndTextareaElement['size'];
        /** Shows a character counter in the bottom corner. With `maxlength` it reads "12/200" and turns red at the limit. */
        'show-count'?: boolean;
        'prop:showCount'?: UndTextareaElement['showCount'];
        /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
        value?: UndTextareaElement['value'];
        'prop:value'?: UndTextareaElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextareaElement['defaultValue'];
        'prop:defaultValue'?: UndTextareaElement['defaultValue'];
        /** Visible rows (the minimum while auto-resizing). */
        rows?: UndTextareaElement['rows'];
        'prop:rows'?: UndTextareaElement['rows'];
        /** Grows the field with its content (up to `--und-textarea-max-height`). */
        'auto-resize'?: boolean;
        'prop:autoResize'?: UndTextareaElement['autoResize'];
        /** Which directions the user can resize the field in. */
        resize?: UndTextareaElement['resize'];
        'prop:resize'?: UndTextareaElement['resize'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextareaElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextareaElement['placeholder'];
        'prop:placeholder'?: UndTextareaElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5). */
        autocomplete?: UndTextareaElement['autocomplete'];
        'prop:autocomplete'?: UndTextareaElement['autocomplete'];
        /** Minimum length (native validation). */
        minlength?: UndTextareaElement['minLength'];
        'prop:minLength'?: UndTextareaElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextareaElement['maxLength'];
        'prop:maxLength'?: UndTextareaElement['maxLength'];
        /** Shows a spinner inside the box and marks the textarea `aria-busy`. */
        loading?: boolean;
        'prop:loading'?: UndTextareaElement['loading'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextareaElement['label'];
        'prop:label'?: UndTextareaElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextareaElement['description'];
        'prop:description'?: UndTextareaElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextareaElement['error'];
        'prop:error'?: UndTextareaElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextareaElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextareaElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextareaElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextareaElement['name'];
        'prop:name'?: UndTextareaElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndTextareaElement['status'];
        'prop:status'?: UndTextareaElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndTextareaElement['statusMessage'];
        'prop:statusMessage'?: UndTextareaElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndTextareaElement['statusVariant'];
        'prop:statusVariant'?: UndTextareaElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTextareaElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndTextareaElement['labelTooltip'];
        'prop:labelTooltip'?: UndTextareaElement['labelTooltip'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-thumbnail': SolidJSX.HTMLAttributes<UndThumbnailElement> & {
        /** Image URL. Only http(s), blob, `data:image/...` and relative URLs load. */
        src?: UndThumbnailElement['src'];
        'prop:src'?: UndThumbnailElement['src'];
        /** Text alternative. Required; `""` marks the image decorative. */
        alt?: UndThumbnailElement['alt'];
        'prop:alt'?: UndThumbnailElement['alt'];
        /** Accessible name when there is no `alt` (a placeholder or file chip, for example the file name). Shown to assistive technology only. */
        label?: UndThumbnailElement['label'];
        'prop:label'?: UndThumbnailElement['label'];
        /** Aspect ratio as `16/9`, `4:3` or a number (width over height). Default 1. */
        ratio?: UndThumbnailElement['ratio'];
        'prop:ratio'?: UndThumbnailElement['ratio'];
        /** How the image fills the box. */
        fit?: UndThumbnailElement['fit'];
        'prop:fit'?: UndThumbnailElement['fit'];
        /** Image loading strategy. */
        loading?: UndThumbnailElement['loading'];
        'prop:loading'?: UndThumbnailElement['loading'];
        /** Shows that the image is uploading or loading: a spinner over the image, or a shimmer while there is no image. Sets `aria-busy` on the host. */
        busy?: boolean;
        'prop:busy'?: UndThumbnailElement['busy'];
        /** Dims the thumbnail and makes the remove button inert. */
        disabled?: boolean;
        'prop:disabled'?: UndThumbnailElement['disabled'];
        /** Adds an overlaid remove button that fires `und-remove`. */
        removable?: boolean;
        'prop:removable'?: UndThumbnailElement['removable'];
        /** When the remove button shows: `hover` (on hover and keyboard focus, and always on touch screens) or `always`. */
        'show-remove-on'?: UndThumbnailElement['showRemoveOn'];
        'prop:showRemoveOn'?: UndThumbnailElement['showRemoveOn'];
        /** Accessible name of the remove button (localise it, and name the file, for example "Remove beach.jpg"). */
        'remove-label'?: UndThumbnailElement['removeLabel'];
        'prop:removeLabel'?: UndThumbnailElement['removeLabel'];
        'onUnd-load'?: (event: CustomEvent<undefined>) => void;
        'onUnd-error'?: (event: CustomEvent<undefined>) => void;
        'onUnd-remove'?: (event: CustomEvent<undefined>) => void;
      };
      'und-time-input': SolidJSX.HTMLAttributes<UndTimeInputElement> & {
        /** Shows a clear button while the field has a value. */
        clearable?: boolean;
        'prop:clearable'?: UndTimeInputElement['clearable'];
        /** Shows and accepts seconds. The value is then `HH:MM:SS`. */
        seconds?: boolean;
        'prop:seconds'?: UndTimeInputElement['seconds'];
        /** The time, `HH:MM` (24-hour), or empty. */
        value?: UndTimeInputElement['value'];
        'prop:value'?: UndTimeInputElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTimeInputElement['defaultValue'];
        'prop:defaultValue'?: UndTimeInputElement['defaultValue'];
        /** Earliest allowed time, `HH:MM`. */
        min?: UndTimeInputElement['min'];
        'prop:min'?: UndTimeInputElement['min'];
        /** Latest allowed time, `HH:MM`. */
        max?: UndTimeInputElement['max'];
        'prop:max'?: UndTimeInputElement['max'];
        /** Minutes added or removed by the Up and Down Arrow keys. */
        step?: UndTimeInputElement['step'];
        'prop:step'?: UndTimeInputElement['step'];
        /** BCP 47 tag for the format. Defaults to the page language. */
        locale?: UndTimeInputElement['locale'];
        'prop:locale'?: UndTimeInputElement['locale'];
        /** `auto` follows the locale (`en-IN` is 12-hour, `de` is 24-hour); `12` and `24` force it. */
        'hour-cycle'?: UndTimeInputElement['hourCycle'];
        'prop:hourCycle'?: UndTimeInputElement['hourCycle'];
        /** Size of the field. */
        size?: UndTimeInputElement['size'];
        'prop:size'?: UndTimeInputElement['size'];
        /** Makes the value read-only. */
        readonly?: boolean;
        'prop:readOnly'?: UndTimeInputElement['readOnly'];
        /** Placeholder. Defaults to the format pattern, such as `hh:mm am`. */
        placeholder?: UndTimeInputElement['placeholder'];
        'prop:placeholder'?: UndTimeInputElement['placeholder'];
        /** Autofill hint. Off by default. */
        autocomplete?: UndTimeInputElement['autocomplete'];
        'prop:autocomplete'?: UndTimeInputElement['autocomplete'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTimeInputElement['label'];
        'prop:label'?: UndTimeInputElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTimeInputElement['description'];
        'prop:description'?: UndTimeInputElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTimeInputElement['error'];
        'prop:error'?: UndTimeInputElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTimeInputElement['required'];
        /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTimeInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTimeInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTimeInputElement['name'];
        'prop:name'?: UndTimeInputElement['name'];
        /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
        status?: UndTimeInputElement['status'];
        'prop:status'?: UndTimeInputElement['status'];
        /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
        'status-message'?: UndTimeInputElement['statusMessage'];
        'prop:statusMessage'?: UndTimeInputElement['statusMessage'];
        /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
        'status-variant'?: UndTimeInputElement['statusVariant'];
        'prop:statusVariant'?: UndTimeInputElement['statusVariant'];
        /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTimeInputElement['labelHidden'];
        /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
        'label-tooltip'?: UndTimeInputElement['labelTooltip'];
        'prop:labelTooltip'?: UndTimeInputElement['labelTooltip'];
        'onUnd-change'?: (event: CustomEvent<{ value: string }>) => void;
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-timer': SolidJSX.HTMLAttributes<UndTimerElement> & {
        /** `elapsed` counts up from zero; `countdown` counts down from `duration`. */
        mode?: UndTimerElement['mode'];
        'prop:mode'?: UndTimerElement['mode'];
        /** Countdown length in seconds. */
        duration?: UndTimerElement['duration'];
        'prop:duration'?: UndTimerElement['duration'];
        /** Counts up from this moment (an ISO 8601 string or epoch milliseconds) and starts on its own, so `elapsed` shows the time since then. */
        'start-time'?: UndTimerElement['startTime'];
        'prop:startTime'?: UndTimerElement['startTime'];
        /** Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or `elapsed` (`5m 09s`, `1h 05m`). */
        format?: UndTimerElement['format'];
        'prop:format'?: UndTimerElement['format'];
        /** Starts when connected. */
        autostart?: boolean;
        'prop:autostart'?: UndTimerElement['autostart'];
        /** Accessible name. */
        label?: UndTimerElement['label'];
        'prop:label'?: UndTimerElement['label'];
        /** Announced when a countdown reaches zero. */
        'complete-label'?: UndTimerElement['completeLabel'];
        'prop:completeLabel'?: UndTimerElement['completeLabel'];
        /** Speak the time every this many seconds while running (0 never). */
        'announce-every'?: UndTimerElement['announceEvery'];
        'prop:announceEvery'?: UndTimerElement['announceEvery'];
        'onUnd-tick'?: (event: CustomEvent<unknown>) => void;
        'onUnd-complete'?: (event: CustomEvent<unknown>) => void;
      };
      'und-timestamp': SolidJSX.HTMLAttributes<UndTimestampElement> & {
        /** The moment: an ISO 8601 string, a `Date` or epoch milliseconds. */
        datetime?: UndTimestampElement['datetime'];
        'prop:datetime'?: UndTimestampElement['datetime'];
        /** `absolute` writes the date and time, `relative` writes "3 hours ago" and keeps it current while the element is visible. */
        mode?: UndTimestampElement['mode'];
        'prop:mode'?: UndTimestampElement['mode'];
        /** What an absolute timestamp shows: `datetime` ("Feb 19, 2026, 10:30 PM"), `date` ("Feb 19, 2026"), `time` ("10:30 PM"), `date-long` ("February 19, 2026"), `date-weekday` ("Thu, Feb 19, 2026"), or the locale-independent `system-date` ("2026-02-19"), `system-datetime` ("2026-02-19 22:30:00"), `system-time` ("22:30:00") and `unix-seconds`. `date-style` and `time-style` refine `datetime`, `date` and `time`. */
        format?: UndTimestampElement['format'];
        'prop:format'?: UndTimestampElement['format'];
        /** `Intl.DateTimeFormat` date style (default `medium`). */
        'date-style'?: UndTimestampElement['dateStyle'];
        'prop:dateStyle'?: UndTimestampElement['dateStyle'];
        /** `Intl.DateTimeFormat` time style (default `short`). */
        'time-style'?: UndTimestampElement['timeStyle'];
        'prop:timeStyle'?: UndTimestampElement['timeStyle'];
        /** Width of relative text ("3 hours ago", "3 hr. ago", "3h ago"). */
        'relative-style'?: UndTimestampElement['relativeStyle'];
        'prop:relativeStyle'?: UndTimestampElement['relativeStyle'];
        /** `auto` says "yesterday" and "now"; `always` says "1 day ago" and "0 seconds ago". */
        numeric?: UndTimestampElement['numeric'];
        'prop:numeric'?: UndTimestampElement['numeric'];
        /** Adds the short zone name ("GMT+5:30") to a user-facing time. System formats never carry a zone. */
        'show-time-zone'?: boolean;
        'prop:showTimeZone'?: UndTimestampElement['showTimeZone'];
        /** IANA time zone for absolute text (`Asia/Kolkata`). Default: the viewer's. */
        'time-zone'?: UndTimestampElement['timeZone'];
        'prop:timeZone'?: UndTimestampElement['timeZone'];
        /** BCP 47 language tag. Default: the `lang` of the page or an ancestor. */
        locale?: UndTimestampElement['locale'];
        'prop:locale'?: UndTimestampElement['locale'];
        /** Text style: `supporting` (12px), `body` (14px), `code` (14px monospace, for system formats) or `inherit` (the surrounding text). */
        type?: UndTimestampElement['type'];
        'prop:type'?: UndTimestampElement['type'];
        /** Text colour: `secondary`, `primary` or `inherit`. */
        color?: UndTimestampElement['color'];
        'prop:color'?: UndTimestampElement['color'];
      };
      'und-toast': SolidJSX.HTMLAttributes<UndToastElement> & {
        /** The title. */
        label?: UndToastElement['label'];
        'prop:label'?: UndToastElement['label'];
        /** Color intent. */
        tone?: UndToastElement['tone'];
        'prop:tone'?: UndToastElement['tone'];
        /** Look of the card: `inverted` (default, dark on a light page; `danger` paints it in the danger color) or `surface` (a raised card with a stripe in the tone color). */
        variant?: UndToastElement['variant'];
        'prop:variant'?: UndToastElement['variant'];
        /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
        duration?: UndToastElement['duration'];
        'prop:duration'?: UndToastElement['duration'];
        /** `assertive` interrupts the screen reader; reserve it for errors. */
        priority?: UndToastElement['priority'];
        'prop:priority'?: UndToastElement['priority'];
        /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
        dismissible?: boolean;
        'prop:dismissible'?: UndToastElement['dismissible'];
        /** Accessible name of the close button. */
        'close-label'?: UndToastElement['closeLabel'];
        'prop:closeLabel'?: UndToastElement['closeLabel'];
        'onUnd-dismiss'?: (event: CustomEvent<{ reason: string }>) => void;
      };
      'und-toaster': SolidJSX.HTMLAttributes<UndToasterElement> & {
        /** Corner or edge of the viewport where toasts appear. */
        placement?: UndToasterElement['placement'];
        'prop:placement'?: UndToasterElement['placement'];
        /** Accessible name of the region. */
        label?: UndToasterElement['label'];
        'prop:label'?: UndToasterElement['label'];
        /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
        hotkey?: UndToasterElement['hotkey'];
        'prop:hotkey'?: UndToasterElement['hotkey'];
      };
      'und-toggle-button': SolidJSX.HTMLAttributes<UndToggleButtonElement> & {
        /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
        toggle?: boolean;
        'prop:toggle'?: UndToggleButtonElement['toggle'];
        /** Visual style. */
        variant?: UndToggleButtonElement['variant'];
        'prop:variant'?: UndToggleButtonElement['variant'];
        /** Color intent. */
        tone?: UndToggleButtonElement['tone'];
        'prop:tone'?: UndToggleButtonElement['tone'];
        /** Size of the button. */
        size?: UndToggleButtonElement['size'];
        'prop:size'?: UndToggleButtonElement['size'];
        /** Behaviour inside a form, as on a native button. Ignored in link mode. */
        type?: UndToggleButtonElement['type'];
        'prop:type'?: UndToggleButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. */
        disabled?: boolean;
        'prop:disabled'?: UndToggleButtonElement['disabled'];
        /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
        'disabled-focusable'?: boolean;
        'prop:disabledFocusable'?: UndToggleButtonElement['disabledFocusable'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndToggleButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndToggleButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndToggleButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
        label?: UndToggleButtonElement['label'];
        'prop:label'?: UndToggleButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndToggleButtonElement['name'];
        'prop:name'?: UndToggleButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndToggleButtonElement['value'];
        'prop:value'?: UndToggleButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndToggleButtonElement['fullWidth'];
        /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
        elevation?: UndToggleButtonElement['elevation'];
        'prop:elevation'?: UndToggleButtonElement['elevation'];
        /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
        'icon-only'?: boolean;
        'prop:iconOnly'?: UndToggleButtonElement['iconOnly'];
        /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
        pressed?: boolean;
        'prop:pressed'?: UndToggleButtonElement['pressed'];
        /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
        href?: UndToggleButtonElement['href'];
        'prop:href'?: UndToggleButtonElement['href'];
        /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
        target?: UndToggleButtonElement['target'];
        'prop:target'?: UndToggleButtonElement['target'];
        /** Link relationship (link mode). */
        rel?: UndToggleButtonElement['rel'];
        'prop:rel'?: UndToggleButtonElement['rel'];
        /** Downloads the linked resource, optionally under this file name (link mode). */
        download?: UndToggleButtonElement['download'];
        'prop:download'?: UndToggleButtonElement['download'];
        /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
        command?: UndToggleButtonElement['command'];
        'prop:command'?: UndToggleButtonElement['command'];
        /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
        commandfor?: UndToggleButtonElement['commandFor'];
        'prop:commandFor'?: UndToggleButtonElement['commandFor'];
        'onUnd-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
      };
      'und-toggle-button-group': SolidJSX.HTMLAttributes<UndToggleButtonGroupElement> & {
        /** Allows more than one pressed item. */
        multiple?: boolean;
        'prop:multiple'?: UndToggleButtonGroupElement['multiple'];
        /** Values of the pressed items. As an attribute: space-separated values (use the property for values that contain spaces). The initial value is what a form reset restores. */
        value?: UndToggleButtonGroupElement['value'];
        'prop:value'?: UndToggleButtonGroupElement['value'];
        /** Name submitted with the form data, once per pressed item. */
        name?: UndToggleButtonGroupElement['name'];
        'prop:name'?: UndToggleButtonGroupElement['name'];
        /** Requires a selection: in single mode the pressed item cannot be cleared, and the form does not submit while nothing is pressed. */
        required?: boolean;
        'prop:required'?: UndToggleButtonGroupElement['required'];
        /** Disables every item. */
        disabled?: boolean;
        'prop:disabled'?: UndToggleButtonGroupElement['disabled'];
        /** `attached` joins the buttons into one strip; `separated` spaces them. */
        variant?: UndToggleButtonGroupElement['variant'];
        'prop:variant'?: UndToggleButtonGroupElement['variant'];
        /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
        label?: UndToggleButtonGroupElement['label'];
        'prop:label'?: UndToggleButtonGroupElement['label'];
        /** Direction the buttons are laid out in. */
        orientation?: UndToggleButtonGroupElement['orientation'];
        'prop:orientation'?: UndToggleButtonGroupElement['orientation'];
        /** Resting elevation of the whole group (`low`, `med` or `high`): one raised surface, such as a floating action bar. */
        elevation?: UndToggleButtonGroupElement['elevation'];
        'prop:elevation'?: UndToggleButtonGroupElement['elevation'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-token': SolidJSX.HTMLAttributes<UndTokenElement> & {
        /** Makes the token a button (icon and text): listen for `click`. The remove button stays a separate button after it. */
        clickable?: boolean;
        'prop:clickable'?: UndTokenElement['clickable'];
        /** Identifies the token in `und-remove`; defaults to its text. */
        value?: UndTokenElement['value'];
        'prop:value'?: UndTokenElement['value'];
        /** Shows the remove button. */
        removable?: boolean;
        'prop:removable'?: UndTokenElement['removable'];
        /** Disables the remove button. */
        disabled?: boolean;
        'prop:disabled'?: UndTokenElement['disabled'];
        /** Accessible name of the remove button; `{label}` is replaced by the token text. */
        'remove-label'?: UndTokenElement['removeLabel'];
        'prop:removeLabel'?: UndTokenElement['removeLabel'];
        /** Height: `sm` 20px, `md` 24px, `lg` 28px. */
        size?: UndTokenElement['size'];
        'prop:size'?: UndTokenElement['size'];
        /** Colour: `default` (a neutral tint) or a categorical colour (a tinted fill with dark text). */
        color?: UndTokenElement['color'];
        'prop:color'?: UndTokenElement['color'];
        'onUnd-remove'?: (event: CustomEvent<unknown>) => void;
      };
      'und-tokenizer': SolidJSX.HTMLAttributes<UndTokenizerElement> & {
        /** Hides the label (and description) visually; the label stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTokenizerElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndTokenizerElement['optional'];
        /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
        status?: UndTokenizerElement['status'];
        'prop:status'?: UndTokenizerElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndTokenizerElement['statusMessage'];
        'prop:statusMessage'?: UndTokenizerElement['statusMessage'];
        /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
        'status-variant'?: UndTokenizerElement['statusVariant'];
        'prop:statusVariant'?: UndTokenizerElement['statusVariant'];
        /** Shows a button that removes every token while there are tokens. */
        clearable?: boolean;
        'prop:clearable'?: UndTokenizerElement['clearable'];
        /** Accessible name of the clear-all button. */
        'clear-label'?: UndTokenizerElement['clearLabel'];
        'prop:clearLabel'?: UndTokenizerElement['clearLabel'];
        /** Tokens that do not fit on one line while the field is not focused: `wrap` (default, every token shows), `inline` (one line and a "+N more" count; focusing expands the field in place) or `layer` (the same, but the expanded field overlays the content below instead of pushing it down). */
        overflow?: UndTokenizerElement['overflow'];
        'prop:overflow'?: UndTokenizerElement['overflow'];
        /** Text of the hidden-token count; `{count}` is replaced. */
        'more-label'?: UndTokenizerElement['moreLabel'];
        'prop:moreLabel'?: UndTokenizerElement['moreLabel'];
        /** The token values. Set it to replace the tokens; the form gets one entry per value. Until it is set, `<option selected>` children are the first tokens. */
        value?: UndTokenizerElement['value'];
        'prop:value'?: UndTokenizerElement['value'];
        /** Suggestions as data. When set, light-DOM options are ignored. */
        options?: UndTokenizerElement['options'];
        'prop:options'?: UndTokenizerElement['options'];
        /** Visible label text, shown above the field and used as its accessible name. */
        label?: UndTokenizerElement['label'];
        'prop:label'?: UndTokenizerElement['label'];
        /** Help text under the label, announced as the input's description. */
        description?: UndTokenizerElement['description'];
        'prop:description'?: UndTokenizerElement['description'];
        /** Error message. Marks the input invalid and shows the message with a visually hidden "Error:" prefix. */
        error?: UndTokenizerElement['error'];
        'prop:error'?: UndTokenizerElement['error'];
        /** Placeholder text of the input (hidden once there are tokens). */
        placeholder?: UndTokenizerElement['placeholder'];
        'prop:placeholder'?: UndTokenizerElement['placeholder'];
        /** Form field name; each token is submitted as its own entry. */
        name?: UndTokenizerElement['name'];
        'prop:name'?: UndTokenizerElement['name'];
        /** Size of the control. */
        size?: UndTokenizerElement['size'];
        'prop:size'?: UndTokenizerElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndTokenizerElement['disabled'];
        /** Requires at least one token. */
        required?: boolean;
        'prop:required'?: UndTokenizerElement['required'];
        /** Whether the suggestions are open. */
        open?: boolean;
        'prop:open'?: UndTokenizerElement['open'];
        /** Maximum number of tokens (0 means no limit). */
        max?: UndTokenizerElement['max'];
        'prop:max'?: UndTokenizerElement['max'];
        /** Accept free text as a token. When off, only listed options can be added. */
        'allow-custom'?: boolean;
        'prop:allowCustom'?: UndTokenizerElement['allowCustom'];
        /** Allow the same value twice. */
        'allow-duplicates'?: boolean;
        'prop:allowDuplicates'?: UndTokenizerElement['allowDuplicates'];
        /** Turn pending text into a token when focus leaves the control. */
        'add-on-blur'?: boolean;
        'prop:addOnBlur'?: UndTokenizerElement['addOnBlur'];
        /** Characters that end a token while typing or pasting (Enter always does). */
        separators?: UndTokenizerElement['separators'];
        'prop:separators'?: UndTokenizerElement['separators'];
        /** Accessible name of each remove button; `{label}` is replaced by the token text. */
        'remove-label'?: UndTokenizerElement['removeLabel'];
        'prop:removeLabel'?: UndTokenizerElement['removeLabel'];
        /** Announcement after adding; `{label}` is replaced. */
        'added-message'?: UndTokenizerElement['addedMessage'];
        'prop:addedMessage'?: UndTokenizerElement['addedMessage'];
        /** Announcement after removing; `{label}` is replaced. */
        'removed-message'?: UndTokenizerElement['removedMessage'];
        'prop:removedMessage'?: UndTokenizerElement['removedMessage'];
        /** Announcement when the limit is reached; `{max}` is replaced. */
        'max-message'?: UndTokenizerElement['maxMessage'];
        'prop:maxMessage'?: UndTokenizerElement['maxMessage'];
        /** The text currently in the input. */
        inputValue?: UndTokenizerElement['inputValue'];
        'prop:inputValue'?: UndTokenizerElement['inputValue'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      };
      'und-toolbar': SolidJSX.HTMLAttributes<UndToolbarElement> & {
        /** Height of the bar and of its controls: `sm`, `md` (default) or `lg`. Give the controls the same `size`. */
        size?: UndToolbarElement['size'];
        'prop:size'?: UndToolbarElement['size'];
        /** `muted` fills the bar with the canvas colour. */
        variant?: UndToolbarElement['variant'];
        'prop:variant'?: UndToolbarElement['variant'];
        /** Space-separated edges that get a divider line: `top`, `bottom`. */
        dividers?: UndToolbarElement['dividers'];
        'prop:dividers'?: UndToolbarElement['dividers'];
        /** Accessible name of the toolbar (`aria-label`). Required when a page has more than one toolbar. */
        label?: UndToolbarElement['label'];
        'prop:label'?: UndToolbarElement['label'];
        /** Layout and arrow-key axis. */
        orientation?: UndToolbarElement['orientation'];
        'prop:orientation'?: UndToolbarElement['orientation'];
      };
      'und-tooltip': SolidJSX.HTMLAttributes<UndTooltipElement> & {
        /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
        open?: boolean;
        'prop:open'?: UndTooltipElement['open'];
        /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
        for?: UndTooltipElement['htmlFor'];
        'prop:htmlFor'?: UndTooltipElement['htmlFor'];
        /** Preferred side; flips when there is not enough room. */
        placement?: UndTooltipElement['placement'];
        'prop:placement'?: UndTooltipElement['placement'];
        /** Gap between the trigger and the tooltip, in pixels. */
        offset?: UndTooltipElement['offset'];
        'prop:offset'?: UndTooltipElement['offset'];
        /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
        'open-delay'?: UndTooltipElement['openDelay'];
        'prop:openDelay'?: UndTooltipElement['openDelay'];
        /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
        'close-delay'?: UndTooltipElement['closeDelay'];
        'prop:closeDelay'?: UndTooltipElement['closeDelay'];
        /** Stops the tooltip from showing. */
        disabled?: boolean;
        'prop:disabled'?: UndTooltipElement['disabled'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      };
      'und-top-nav': SolidJSX.HTMLAttributes<UndTopNavElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndTopNavElement['label'];
        'prop:label'?: UndTopNavElement['label'];
      };
      'und-top-nav-featured-card': SolidJSX.HTMLAttributes<UndTopNavFeaturedCardElement> & {
        heading?: UndTopNavFeaturedCardElement['heading'];
        'prop:heading'?: UndTopNavFeaturedCardElement['heading'];
        description?: UndTopNavFeaturedCardElement['description'];
        'prop:description'?: UndTopNavFeaturedCardElement['description'];
        /** Image URL. */
        image?: UndTopNavFeaturedCardElement['image'];
        'prop:image'?: UndTopNavFeaturedCardElement['image'];
        /** Alternative text of the image (empty for a decorative one). */
        'image-alt'?: UndTopNavFeaturedCardElement['imageAlt'];
        'prop:imageAlt'?: UndTopNavFeaturedCardElement['imageAlt'];
        /** Text of the link. */
        'link-label'?: UndTopNavFeaturedCardElement['linkLabel'];
        'prop:linkLabel'?: UndTopNavFeaturedCardElement['linkLabel'];
        /** Target of the link. */
        'link-href'?: UndTopNavFeaturedCardElement['linkHref'];
        'prop:linkHref'?: UndTopNavFeaturedCardElement['linkHref'];
      };
      'und-top-nav-heading': SolidJSX.HTMLAttributes<UndTopNavHeadingElement> & {
        /** Link target of the whole heading. */
        href?: UndTopNavHeadingElement['href'];
        'prop:href'?: UndTopNavHeadingElement['href'];
        /** The heading text (or put text in the default slot). */
        heading?: UndTopNavHeadingElement['heading'];
        'prop:heading'?: UndTopNavHeadingElement['heading'];
      };
      'und-top-nav-item': SolidJSX.HTMLAttributes<UndTopNavItemElement> & {
        /** Link target. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`); anything else renders without `href`. */
        href?: UndTopNavItemElement['href'];
        'prop:href'?: UndTopNavItemElement['href'];
        /** Marks this item as the current page. */
        current?: boolean;
        'prop:current'?: UndTopNavItemElement['current'];
      };
      'und-top-nav-menu': SolidJSX.HTMLAttributes<UndTopNavMenuElement> & {
        /** Whether the panel is open. */
        open?: boolean;
        'prop:open'?: UndTopNavMenuElement['open'];
        /** The button label. Use the `label` slot for rich content. */
        label?: UndTopNavMenuElement['label'];
        'prop:label'?: UndTopNavMenuElement['label'];
        /** `dropdown` is a small panel under the button; `mega` spans the bar with columns and an optional featured card. */
        variant?: UndTopNavMenuElement['variant'];
        'prop:variant'?: UndTopNavMenuElement['variant'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      };
      'und-top-nav-menu-item': SolidJSX.HTMLAttributes<UndTopNavMenuItemElement> & {
        /** Link target. */
        href?: UndTopNavMenuItemElement['href'];
        'prop:href'?: UndTopNavMenuItemElement['href'];
        /** The title (or put text in the default slot). */
        label?: UndTopNavMenuItemElement['label'];
        'prop:label'?: UndTopNavMenuItemElement['label'];
        /** One line under the title. */
        description?: UndTopNavMenuItemElement['description'];
        'prop:description'?: UndTopNavMenuItemElement['description'];
        /** Marks the item as the current page. */
        current?: boolean;
        'prop:current'?: UndTopNavMenuItemElement['current'];
      };
      'und-transfer-list': SolidJSX.HTMLAttributes<UndTransferListElement> & {
        /** Options as data. When set, `<option>` children are ignored. */
        options?: UndTransferListElement['options'];
        'prop:options'?: UndTransferListElement['options'];
        /** Accessible name of the whole control, shown above it. */
        label?: UndTransferListElement['label'];
        'prop:label'?: UndTransferListElement['label'];
        /** Hides the label visually; it stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTransferListElement['labelHidden'];
        /** Supporting text under the label. */
        description?: UndTransferListElement['description'];
        'prop:description'?: UndTransferListElement['description'];
        /** Form field name; each selected value is submitted as its own entry. */
        name?: UndTransferListElement['name'];
        'prop:name'?: UndTransferListElement['name'];
        /** Heading of the selected list. Default "Selected". */
        'selected-label'?: UndTransferListElement['selectedLabel'];
        'prop:selectedLabel'?: UndTransferListElement['selectedLabel'];
        /** Heading of the available list. Default "Available". */
        'available-label'?: UndTransferListElement['availableLabel'];
        'prop:availableLabel'?: UndTransferListElement['availableLabel'];
        /** Shows a search field that filters both lists by label, description and group. */
        search?: boolean;
        'prop:search'?: UndTransferListElement['search'];
        /** Accessible name of the search field. Default "Search {label}". */
        'search-label'?: UndTransferListElement['searchLabel'];
        'prop:searchLabel'?: UndTransferListElement['searchLabel'];
        /** Placeholder of the search field. */
        'search-placeholder'?: UndTransferListElement['searchPlaceholder'];
        'prop:searchPlaceholder'?: UndTransferListElement['searchPlaceholder'];
        /** Shows "Add all" for the available options that can move. */
        'select-all'?: boolean;
        'prop:selectAll'?: UndTransferListElement['selectAll'];
        /** Shows "Clear" for the selected options that can move. */
        clearable?: boolean;
        'prop:clearable'?: UndTransferListElement['clearable'];
        /** Lets the selected options be reordered with a handle on each row. */
        reorderable?: boolean;
        'prop:reorderable'?: UndTransferListElement['reorderable'];
        /** Disables every transfer, reorder and bulk action. */
        disabled?: boolean;
        'prop:disabled'?: UndTransferListElement['disabled'];
        /** Shown while nothing is selected. */
        'selected-empty-text'?: UndTransferListElement['selectedEmptyText'];
        'prop:selectedEmptyText'?: UndTransferListElement['selectedEmptyText'];
        /** Shown while every option is selected. */
        'available-empty-text'?: UndTransferListElement['availableEmptyText'];
        'prop:availableEmptyText'?: UndTransferListElement['availableEmptyText'];
        /** Shown in a list while the search matches none of its options. */
        'no-results-text'?: UndTransferListElement['noResultsText'];
        'prop:noResultsText'?: UndTransferListElement['noResultsText'];
        /** The selected values, in order. Until it is set, `<option selected>` children are selected. */
        value?: UndTransferListElement['value'];
        'prop:value'?: UndTransferListElement['value'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-tree-item': SolidJSX.HTMLAttributes<UndTreeItemElement> & {
        /** Identifies the item in `und-select` events. Defaults to its label text. */
        value?: UndTreeItemElement['value'];
        'prop:value'?: UndTreeItemElement['value'];
        /** Whether the branch is open. */
        expanded?: boolean;
        'prop:expanded'?: UndTreeItemElement['expanded'];
        /** Whether the item is selected (see `selection` on the tree). */
        selected?: boolean;
        'prop:selected'?: UndTreeItemElement['selected'];
        /** Disables the item: it is skipped by the arrow keys and cannot be selected. */
        disabled?: boolean;
        'prop:disabled'?: UndTreeItemElement['disabled'];
        /** The item has children that are not in the DOM yet. Opening it fires `und-load-children`. */
        lazy?: boolean;
        'prop:lazy'?: UndTreeItemElement['lazy'];
        /** Children are loading: shows a spinner and sets `aria-busy`. Set by the element when it asks for children; clear it when they arrive or fail. */
        loading?: boolean;
        'prop:loading'?: UndTreeItemElement['loading'];
        'onUnd-expand-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-load-children'?: (event: CustomEvent<{ value: string }>) => void;
        'onUnd-activate'?: (event: CustomEvent<{ value: string }>) => void;
      };
      'und-tree-list': SolidJSX.HTMLAttributes<UndTreeListElement> & {
        /** `line-guides` (default) draws a hairline under each parent's chevron; `no-guides` leaves the nested items without one. */
        variant?: UndTreeListElement['variant'];
        'prop:variant'?: UndTreeListElement['variant'];
        /** Accessible name of the tree (localise it). */
        label?: UndTreeListElement['label'];
        'prop:label'?: UndTreeListElement['label'];
        /** `single` keeps one selected item, `multiple` allows many, `none` turns selection off (items are only expanded and activated). */
        selection?: UndTreeListElement['selection'];
        'prop:selection'?: UndTreeListElement['selection'];
        /** Row height: `compact` (4 px row padding), `balanced` (8 px, default) or `spacious` (12 px). */
        density?: UndTreeListElement['density'];
        'prop:density'?: UndTreeListElement['density'];
        /** The values of the selected items. Setting it selects the items with those values. */
        value?: UndTreeListElement['value'];
        'prop:value'?: UndTreeListElement['value'];
        'onUnd-select'?: (event: CustomEvent<unknown>) => void;
      };
      'und-typeahead': SolidJSX.HTMLAttributes<UndTypeaheadElement> & {
        /** Fewest characters that start a search and open the popup. */
        'min-length'?: UndTypeaheadElement['minLength'];
        'prop:minLength'?: UndTypeaheadElement['minLength'];
        /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
        filter?: UndTypeaheadElement['filter'];
        'prop:filter'?: UndTypeaheadElement['filter'];
        /** Delay in ms before `und-search` fires after typing (0 fires at once). */
        debounce?: UndTypeaheadElement['debounce'];
        'prop:debounce'?: UndTypeaheadElement['debounce'];
        /** Opens the list (unfiltered) when the input is clicked or focused with the pointer, before anything is typed. */
        'open-on-focus'?: boolean;
        'prop:openOnFocus'?: UndTypeaheadElement['openOnFocus'];
        /** Most options shown at once (0: no limit). */
        'max-results'?: UndTypeaheadElement['maxResults'];
        'prop:maxResults'?: UndTypeaheadElement['maxResults'];
        /** Hides the label (and description) visually; the label stays the accessible name. */
        'label-hidden'?: boolean;
        'prop:labelHidden'?: UndTypeaheadElement['labelHidden'];
        /** Shows an "optional" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndTypeaheadElement['optional'];
        /** Non-blocking status: `warning` or `success` (an error is the `error` property). Colours the border, shows a status icon and `status-message`. */
        status?: UndTypeaheadElement['status'];
        'prop:status'?: UndTypeaheadElement['status'];
        /** Message shown for `status`. */
        'status-message'?: UndTypeaheadElement['statusMessage'];
        'prop:statusMessage'?: UndTypeaheadElement['statusMessage'];
        /** Where the status or error message sits: `attached` (default, tucked under the field), `detached`, or `tooltip` (only the icon). */
        'status-variant'?: UndTypeaheadElement['statusVariant'];
        'prop:statusVariant'?: UndTypeaheadElement['statusVariant'];
        /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
        value?: UndTypeaheadElement['value'];
        'prop:value'?: UndTypeaheadElement['value'];
        /** Visible label text, shown above the input as on `und-text-field`. It is also the accessible name; a `<label for>`, `aria-labelledby` or `aria-label` on the element works too. */
        label?: UndTypeaheadElement['label'];
        'prop:label'?: UndTypeaheadElement['label'];
        /** Help text under the label, announced as the input's description. */
        description?: UndTypeaheadElement['description'];
        'prop:description'?: UndTypeaheadElement['description'];
        /** Error message. Marks the input invalid (`aria-invalid`, a custom validity error) and shows the message, prefixed with a visually hidden "Error:". A native "required" message also shows after a failed submit. */
        error?: UndTypeaheadElement['error'];
        'prop:error'?: UndTypeaheadElement['error'];
        /** Placeholder text of the input. */
        placeholder?: UndTypeaheadElement['placeholder'];
        'prop:placeholder'?: UndTypeaheadElement['placeholder'];
        /** Form field name. */
        name?: UndTypeaheadElement['name'];
        'prop:name'?: UndTypeaheadElement['name'];
        /** Size of the control. */
        size?: UndTypeaheadElement['size'];
        'prop:size'?: UndTypeaheadElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndTypeaheadElement['disabled'];
        /** Requires a non-empty value. */
        required?: boolean;
        'prop:required'?: UndTypeaheadElement['required'];
        /** Whether the listbox is open. */
        open?: boolean;
        'prop:open'?: UndTypeaheadElement['open'];
        /** Accept free text as the value instead of only listed options. */
        'allow-custom-value'?: boolean;
        'prop:allowCustomValue'?: UndTypeaheadElement['allowCustomValue'];
        /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
        loading?: boolean;
        'prop:loading'?: UndTypeaheadElement['loading'];
        /** Text shown (and announced) when no option matches. */
        'no-results-text'?: UndTypeaheadElement['noResultsText'];
        'prop:noResultsText'?: UndTypeaheadElement['noResultsText'];
        /** Text shown while `loading`. */
        'loading-text'?: UndTypeaheadElement['loadingText'];
        'prop:loadingText'?: UndTypeaheadElement['loadingText'];
        /** Options as data. When set, light-DOM options are ignored. */
        options?: UndTypeaheadElement['options'];
        'prop:options'?: UndTypeaheadElement['options'];
        /** The text currently in the input. */
        inputValue?: UndTypeaheadElement['inputValue'];
        'prop:inputValue'?: UndTypeaheadElement['inputValue'];
        /** Builds the polite announcement for the number of visible options. Override it to localise. */
        resultsMessage?: UndTypeaheadElement['resultsMessage'];
        'prop:resultsMessage'?: UndTypeaheadElement['resultsMessage'];
        'onUnd-search'?: (event: CustomEvent<unknown>) => void;
        'onChange'?: (event: Event) => void;
        'onInput'?: (event: Event) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-visually-hidden': SolidJSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-app-shell', 'und-aspect-ratio', 'und-avatar', 'und-avatar-group', 'und-avatar-group-overflow', 'und-badge', 'und-banner', 'und-blockquote', 'und-bottom-sheet', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-button-group', 'und-calendar', 'und-card', 'und-carousel', 'und-center', 'und-chat-composer', 'und-chat-composer-drawer', 'und-chat-dictation-button', 'und-chat-layout', 'und-chat-layout-scroll-button', 'und-chat-message', 'und-chat-message-bubble', 'und-chat-message-list', 'und-chat-message-metadata', 'und-chat-send-button', 'und-chat-suggestions', 'und-chat-system-message', 'und-chat-tokenized-text', 'und-chat-tool-calls', 'und-checkbox', 'und-checkbox-list', 'und-citation', 'und-clickable-card', 'und-code', 'und-code-block', 'und-code-diff', 'und-collapsible', 'und-combobox', 'und-command-palette', 'und-comment-pin', 'und-complex-select', 'und-context-menu', 'und-date-input', 'und-date-range-input', 'und-date-time-input', 'und-dialog', 'und-divider', 'und-drawer', 'und-empty-state', 'und-file-input', 'und-form-field', 'und-form-layout', 'und-grid', 'und-grid-item', 'und-heading', 'und-hover-card', 'und-icon', 'und-icon-button', 'und-indicator', 'und-info-tip', 'und-input-group', 'und-item', 'und-kbd', 'und-layout', 'und-lightbox', 'und-link', 'und-list', 'und-list-input', 'und-list-item', 'und-markdown', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-metadata-item', 'und-metadata-list', 'und-mobile-nav', 'und-more-menu', 'und-multi-select', 'und-nav-icon', 'und-nav-item', 'und-nav-menu', 'und-nav-menu-item', 'und-number-input', 'und-outline', 'und-overflow-list', 'und-overlay', 'und-pagination', 'und-popover', 'und-power-search', 'und-progress', 'und-radio', 'und-radio-group', 'und-radio-list', 'und-resize-handle', 'und-scroll-area', 'und-section', 'und-segmented-control', 'und-segmented-control-item', 'und-select', 'und-selectable-card', 'und-selectable-card-group', 'und-side-nav', 'und-side-nav-heading', 'und-side-nav-item', 'und-side-nav-section', 'und-skeleton', 'und-slider', 'und-snap-paging', 'und-spinner', 'und-stack', 'und-status-dot', 'und-step', 'und-stepper', 'und-swipe', 'und-swipe-action', 'und-switch', 'und-tab', 'und-tab-menu', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text', 'und-text-field', 'und-textarea', 'und-thumbnail', 'und-time-input', 'und-timer', 'und-timestamp', 'und-toast', 'und-toaster', 'und-toggle-button', 'und-toggle-button-group', 'und-token', 'und-tokenizer', 'und-toolbar', 'und-tooltip', 'und-top-nav', 'und-top-nav-featured-card', 'und-top-nav-heading', 'und-top-nav-item', 'und-top-nav-menu', 'und-top-nav-menu-item', 'und-transfer-list', 'und-tree-item', 'und-tree-list', 'und-typeahead', 'und-visually-hidden'] as const;
