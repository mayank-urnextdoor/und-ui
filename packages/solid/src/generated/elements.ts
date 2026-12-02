// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndClickableCard as UndClickableCardElement, UndCombobox as UndComboboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndInputGroup as UndInputGroupElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMultiSelect as UndMultiSelectElement, UndNumberInput as UndNumberInputElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-accordion': SolidJSX.HTMLAttributes<UndAccordionElement> & {
        /** `single` keeps at most one item open; `multiple` lets items open independently. */
        type?: UndAccordionElement['type'];
        'prop:type'?: UndAccordionElement['type'];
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
      'und-avatar': SolidJSX.HTMLAttributes<UndAvatarElement> & {
        /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
        src?: UndAvatarElement['src'];
        'prop:src'?: UndAvatarElement['src'];
        /** Name of the person or entity: the accessible name and the source of the initials. */
        name?: UndAvatarElement['name'];
        'prop:name'?: UndAvatarElement['name'];
        /** Size of the avatar. */
        size?: UndAvatarElement['size'];
        'prop:size'?: UndAvatarElement['size'];
        /** Corner style. */
        shape?: UndAvatarElement['shape'];
        'prop:shape'?: UndAvatarElement['shape'];
        /** Presence indicator. It is part of the accessible name, not color only. */
        status?: UndAvatarElement['status'];
        'prop:status'?: UndAvatarElement['status'];
        /** Spoken text for `status` (defaults to the status value). Localize it. */
        'status-label'?: UndAvatarElement['statusLabel'];
        'prop:statusLabel'?: UndAvatarElement['statusLabel'];
        /** Hides the avatar from assistive technology (it sits next to a visible name). */
        decorative?: boolean;
        'prop:decorative'?: UndAvatarElement['decorative'];
        /** Image loading strategy. */
        loading?: UndAvatarElement['loading'];
        'prop:loading'?: UndAvatarElement['loading'];
        /** Referrer policy for the image request. */
        referrerpolicy?: UndAvatarElement['referrerPolicy'];
        'prop:referrerPolicy'?: UndAvatarElement['referrerPolicy'];
      };
      'und-avatar-group': SolidJSX.HTMLAttributes<UndAvatarGroupElement> & {
        /** Accessible name of the group, such as "Project members". */
        label?: UndAvatarGroupElement['label'];
        'prop:label'?: UndAvatarGroupElement['label'];
        /** Maximum number of avatars shown before the "+N" counter. */
        max?: UndAvatarGroupElement['max'];
        'prop:max'?: UndAvatarGroupElement['max'];
        /** Size of the "+N" counter; match it to the avatars. */
        size?: UndAvatarGroupElement['size'];
        'prop:size'?: UndAvatarGroupElement['size'];
        /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
        'more-label'?: UndAvatarGroupElement['moreLabel'];
        'prop:moreLabel'?: UndAvatarGroupElement['moreLabel'];
      };
      'und-badge': SolidJSX.HTMLAttributes<UndBadgeElement> & {
        /** Color intent. */
        tone?: UndBadgeElement['tone'];
        'prop:tone'?: UndBadgeElement['tone'];
        /** Visual style. */
        variant?: UndBadgeElement['variant'];
        'prop:variant'?: UndBadgeElement['variant'];
        /** Size of the badge. */
        size?: UndBadgeElement['size'];
        'prop:size'?: UndBadgeElement['size'];
        /** Shows a status dot before the text (decorative; the text carries the meaning). */
        dot?: boolean;
        'prop:dot'?: UndBadgeElement['dot'];
      };
      'und-breadcrumb': SolidJSX.HTMLAttributes<UndBreadcrumbElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndBreadcrumbElement['label'];
        'prop:label'?: UndBreadcrumbElement['label'];
      };
      'und-breadcrumb-item': SolidJSX.HTMLAttributes<UndBreadcrumbItemElement> & {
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
      };
      'und-card': SolidJSX.HTMLAttributes<UndCardElement> & {
        /** Surface style. */
        variant?: UndCardElement['variant'];
        'prop:variant'?: UndCardElement['variant'];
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
      'und-checkbox': SolidJSX.HTMLAttributes<UndCheckboxElement> & {
        /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
        indeterminate?: boolean;
        'prop:indeterminate'?: UndCheckboxElement['indeterminate'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndCheckboxElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndCheckboxElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndCheckboxElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndCheckboxElement['name'];
        'prop:name'?: UndCheckboxElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-checkbox-list': SolidJSX.HTMLAttributes<UndCheckboxListElement> & {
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
      'und-clickable-card': SolidJSX.HTMLAttributes<UndClickableCardElement> & {
        /** Disables the card. A button is disabled natively; a link is not rendered. */
        disabled?: boolean;
        'prop:disabled'?: UndClickableCardElement['disabled'];
        /** Surface style. */
        variant?: UndClickableCardElement['variant'];
        'prop:variant'?: UndClickableCardElement['variant'];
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
      'und-combobox': SolidJSX.HTMLAttributes<UndComboboxElement> & {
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
      'und-dialog': SolidJSX.HTMLAttributes<UndDialogElement> & {
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndDialogElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndDialogElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
        variant?: UndDialogElement['variant'];
        'prop:variant'?: UndDialogElement['variant'];
        /** Preferred width. */
        size?: UndDialogElement['size'];
        'prop:size'?: UndDialogElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDialogElement['closedBy'];
        'prop:closedBy'?: UndDialogElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDialogElement['label'];
        'prop:label'?: UndDialogElement['label'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
        'initial-focus'?: UndDialogElement['initialFocus'];
        'prop:initialFocus'?: UndDialogElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDialogElement['closeLabel'];
        'prop:closeLabel'?: UndDialogElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDialogElement['noCloseButton'];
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
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
        variant?: UndDrawerElement['variant'];
        'prop:variant'?: UndDrawerElement['variant'];
        /** Preferred width. */
        size?: UndDrawerElement['size'];
        'prop:size'?: UndDrawerElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDrawerElement['closedBy'];
        'prop:closedBy'?: UndDrawerElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDrawerElement['label'];
        'prop:label'?: UndDrawerElement['label'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
        'initial-focus'?: UndDrawerElement['initialFocus'];
        'prop:initialFocus'?: UndDrawerElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDrawerElement['closeLabel'];
        'prop:closeLabel'?: UndDrawerElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDrawerElement['noCloseButton'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndDrawerElement['returnValue'];
        'prop:returnValue'?: UndDrawerElement['returnValue'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndFileInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndFileInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndFileInputElement['name'];
        'prop:name'?: UndFileInputElement['name'];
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
        /** Shows an "(optional)" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndFormFieldElement['optional'];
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
      'und-input-group': SolidJSX.HTMLAttributes<UndInputGroupElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndInputGroupElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndInputGroupElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndInputGroupElement['name'];
        'prop:name'?: UndInputGroupElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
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
      };
      'und-menu-separator': SolidJSX.HTMLAttributes<UndMenuSeparatorElement> & {
      };
      'und-multi-select': SolidJSX.HTMLAttributes<UndMultiSelectElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndNumberInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndNumberInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndNumberInputElement['name'];
        'prop:name'?: UndNumberInputElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-value-change'?: (event: CustomEvent<unknown>) => void;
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
        'onUnd-page-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-popover': SolidJSX.HTMLAttributes<UndPopoverElement> & {
        /** Whether the popover is open. Mirrors the native popover state. */
        open?: boolean;
        'prop:open'?: UndPopoverElement['open'];
        /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. `-start`/`-end` follow the text direction. */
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
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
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
        /** Color intent of the indicator. */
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
      'und-segmented-control': SolidJSX.HTMLAttributes<UndSegmentedControlElement> & {
        /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
        orientation?: UndSegmentedControlElement['orientation'];
        'prop:orientation'?: UndSegmentedControlElement['orientation'];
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
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-selectable-card': SolidJSX.HTMLAttributes<UndSelectableCardElement> & {
        /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
        type?: UndSelectableCardElement['type'];
        'prop:type'?: UndSelectableCardElement['type'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSelectableCardElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSelectableCardElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSelectableCardElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSelectableCardElement['name'];
        'prop:name'?: UndSelectableCardElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-skeleton': SolidJSX.HTMLAttributes<UndSkeletonElement> & {
        /** Placeholder shape. */
        shape?: UndSkeletonElement['shape'];
        'prop:shape'?: UndSkeletonElement['shape'];
        /** Number of text lines (`text` shape). The last of several lines is shorter. */
        lines?: UndSkeletonElement['lines'];
        'prop:lines'?: UndSkeletonElement['lines'];
      };
      'und-slider': SolidJSX.HTMLAttributes<UndSliderElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSliderElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSliderElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSliderElement['name'];
        'prop:name'?: UndSliderElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-spinner': SolidJSX.HTMLAttributes<UndSpinnerElement> & {
        /** Size of the spinner. */
        size?: UndSpinnerElement['size'];
        'prop:size'?: UndSpinnerElement['size'];
        /** Accessible name. Localize it. */
        label?: UndSpinnerElement['label'];
        'prop:label'?: UndSpinnerElement['label'];
        /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
        decorative?: boolean;
        'prop:decorative'?: UndSpinnerElement['decorative'];
      };
      'und-step': SolidJSX.HTMLAttributes<UndStepElement> & {
        /** Visible label (or pass the label as children). */
        label?: UndStepElement['label'];
        'prop:label'?: UndStepElement['label'];
        /** Supporting text under the label. */
        description?: UndStepElement['description'];
        'prop:description'?: UndStepElement['description'];
        /** Set to `error` to flag the step. Otherwise the stepper derives the state. */
        status?: UndStepElement['status'];
        'prop:status'?: UndStepElement['status'];
        /** The step's state, managed by `und-stepper`. */
        state?: UndStepElement['state'];
        'prop:state'?: UndStepElement['state'];
        /** Layout, managed by `und-stepper`. */
        orientation?: UndStepElement['orientation'];
        'prop:orientation'?: UndStepElement['orientation'];
        index?: UndStepElement['index'];
        'prop:index'?: UndStepElement['index'];
        total?: UndStepElement['total'];
        'prop:total'?: UndStepElement['total'];
        clickable?: boolean;
        'prop:clickable'?: UndStepElement['clickable'];
      };
      'und-stepper': SolidJSX.HTMLAttributes<UndStepperElement> & {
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
      'und-switch': SolidJSX.HTMLAttributes<UndSwitchElement> & {
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSwitchElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSwitchElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSwitchElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSwitchElement['name'];
        'prop:name'?: UndSwitchElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-tab': SolidJSX.HTMLAttributes<UndTabElement> & {
        /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
        value?: UndTabElement['value'];
        'prop:value'?: UndTabElement['value'];
        /** Disables the tab. Arrow keys skip it and it cannot be selected. */
        disabled?: boolean;
        'prop:disabled'?: UndTabElement['disabled'];
        /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
        selected?: boolean;
        'prop:selected'?: UndTabElement['selected'];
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
        /** Cell spacing. */
        density?: UndTableElement['density'];
        'prop:density'?: UndTableElement['density'];
        /** Shades every other body row. */
        striped?: boolean;
        'prop:striped'?: UndTableElement['striped'];
        /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
        'sticky-header'?: boolean;
        'prop:stickyHeader'?: UndTableElement['stickyHeader'];
        /** Keeps the first column visible while the region scrolls horizontally. */
        'sticky-first-column'?: boolean;
        'prop:stickyFirstColumn'?: UndTableElement['stickyFirstColumn'];
        /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
        resizable?: boolean;
        'prop:resizable'?: UndTableElement['resizable'];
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
      };
      'und-tabs': SolidJSX.HTMLAttributes<UndTabsElement> & {
        /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
        value?: UndTabsElement['value'];
        'prop:value'?: UndTabsElement['value'];
        /** Layout and arrow-key axis of the tab list. */
        orientation?: UndTabsElement['orientation'];
        'prop:orientation'?: UndTabsElement['orientation'];
        /** `automatic` selects a tab when it receives focus; `manual` waits for Enter or Space. */
        activation?: UndTabsElement['activation'];
        'prop:activation'?: UndTabsElement['activation'];
        /** Accessible name of the tab list. */
        label?: UndTabsElement['label'];
        'prop:label'?: UndTabsElement['label'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-text-field': SolidJSX.HTMLAttributes<UndTextFieldElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextFieldElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextFieldElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextFieldElement['name'];
        'prop:name'?: UndTextFieldElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-textarea': SolidJSX.HTMLAttributes<UndTextareaElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextareaElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextareaElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextareaElement['name'];
        'prop:name'?: UndTextareaElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-toast': SolidJSX.HTMLAttributes<UndToastElement> & {
        /** The title. */
        label?: UndToastElement['label'];
        'prop:label'?: UndToastElement['label'];
        /** Color intent. */
        tone?: UndToastElement['tone'];
        'prop:tone'?: UndToastElement['tone'];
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
        /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
        label?: UndToggleButtonGroupElement['label'];
        'prop:label'?: UndToggleButtonGroupElement['label'];
        /** `attached` joins the buttons into one strip; `separated` spaces them. */
        variant?: UndToggleButtonGroupElement['variant'];
        'prop:variant'?: UndToggleButtonGroupElement['variant'];
        /** Direction the buttons are laid out in. */
        orientation?: UndToggleButtonGroupElement['orientation'];
        'prop:orientation'?: UndToggleButtonGroupElement['orientation'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-token': SolidJSX.HTMLAttributes<UndTokenElement> & {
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
        'onUnd-remove'?: (event: CustomEvent<unknown>) => void;
      };
      'und-tokenizer': SolidJSX.HTMLAttributes<UndTokenizerElement> & {
        /** The token values. Set it to replace the tokens; the form gets one entry per value. */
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
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-button-group', 'und-card', 'und-checkbox', 'und-checkbox-list', 'und-clickable-card', 'und-combobox', 'und-dialog', 'und-divider', 'und-drawer', 'und-file-input', 'und-form-field', 'und-icon-button', 'und-input-group', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-multi-select', 'und-number-input', 'und-pagination', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-radio-list', 'und-segmented-control', 'und-segmented-control-item', 'und-select', 'und-selectable-card', 'und-skeleton', 'und-slider', 'und-spinner', 'und-step', 'und-stepper', 'und-switch', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text-field', 'und-textarea', 'und-toast', 'und-toaster', 'und-toggle-button-group', 'und-token', 'und-tokenizer', 'und-toolbar', 'und-tooltip', 'und-typeahead', 'und-visually-hidden'] as const;
