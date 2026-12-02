// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
// The import is aliased: inside the augmentation an unaliased name resolves to
// the augmented module, so tsc drops the import from the emitted .d.ts.
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndClickableCard as UndClickableCardElement, UndCombobox as UndComboboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndInputGroup as UndInputGroupElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMultiSelect as UndMultiSelectElement, UndNumberInput as UndNumberInputElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-accordion': Omit<SvelteHTMLAttributes<UndAccordionElement>, 'type'> & {
      /** `single` keeps at most one item open; `multiple` lets items open independently. */
      type?: UndAccordionElement['type'];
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
    'und-avatar': Omit<SvelteHTMLAttributes<UndAvatarElement>, 'src' | 'name' | 'size' | 'shape' | 'status' | 'statusLabel' | 'status-label' | 'decorative' | 'loading' | 'referrerPolicy' | 'referrerpolicy'> & {
      /** Image URL. Loaded lazily; on error the initials are shown. Only http(s), blob, `data:image/...` and relative URLs are loaded (see `setAllowedUrlSchemes()`). */
      src?: UndAvatarElement['src'];
      /** Name of the person or entity: the accessible name and the source of the initials. */
      name?: UndAvatarElement['name'];
      /** Size of the avatar. */
      size?: UndAvatarElement['size'];
      /** Corner style. */
      shape?: UndAvatarElement['shape'];
      /** Presence indicator. It is part of the accessible name, not color only. */
      status?: UndAvatarElement['status'];
      /** Spoken text for `status` (defaults to the status value). Localize it. */
      statusLabel?: UndAvatarElement['statusLabel'];
      /** Hides the avatar from assistive technology (it sits next to a visible name). */
      decorative?: UndAvatarElement['decorative'];
      /** Image loading strategy. */
      loading?: UndAvatarElement['loading'];
      /** Referrer policy for the image request. */
      referrerPolicy?: UndAvatarElement['referrerPolicy'];
      'status-label'?: UndAvatarElement['statusLabel'];
      referrerpolicy?: UndAvatarElement['referrerPolicy'];
    };
    'und-avatar-group': Omit<SvelteHTMLAttributes<UndAvatarGroupElement>, 'label' | 'max' | 'size' | 'moreLabel' | 'more-label'> & {
      /** Accessible name of the group, such as "Project members". */
      label?: UndAvatarGroupElement['label'];
      /** Maximum number of avatars shown before the "+N" counter. */
      max?: UndAvatarGroupElement['max'];
      /** Size of the "+N" counter; match it to the avatars. */
      size?: UndAvatarGroupElement['size'];
      /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
      moreLabel?: UndAvatarGroupElement['moreLabel'];
      'more-label'?: UndAvatarGroupElement['moreLabel'];
    };
    'und-badge': Omit<SvelteHTMLAttributes<UndBadgeElement>, 'tone' | 'variant' | 'size' | 'dot'> & {
      /** Color intent. */
      tone?: UndBadgeElement['tone'];
      /** Visual style. */
      variant?: UndBadgeElement['variant'];
      /** Size of the badge. */
      size?: UndBadgeElement['size'];
      /** Shows a status dot before the text (decorative; the text carries the meaning). */
      dot?: UndBadgeElement['dot'];
    };
    'und-breadcrumb': Omit<SvelteHTMLAttributes<UndBreadcrumbElement>, 'label'> & {
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndBreadcrumbElement['label'];
    };
    'und-breadcrumb-item': Omit<SvelteHTMLAttributes<UndBreadcrumbItemElement>, 'href' | 'current'> & {
      /** Link target. Without it the item renders as plain text. Only http(s), mailto, tel and relative URLs are linked (see `setAllowedUrlSchemes()`). */
      href?: UndBreadcrumbItemElement['href'];
      /** Marks this item as the current page. By default the last item is current. */
      current?: UndBreadcrumbItemElement['current'];
    };
    'und-button': Omit<SvelteHTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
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
      commandfor?: UndButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-button-group': Omit<SvelteHTMLAttributes<UndButtonGroupElement>, 'label' | 'variant' | 'orientation'> & {
      /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
      label?: UndButtonGroupElement['label'];
      /** `attached` joins the buttons into one strip; `separated` spaces them. */
      variant?: UndButtonGroupElement['variant'];
      /** Direction the buttons are laid out in. */
      orientation?: UndButtonGroupElement['orientation'];
    };
    'und-card': Omit<SvelteHTMLAttributes<UndCardElement>, 'variant' | 'headingLevel' | 'heading-level' | 'href' | 'target' | 'rel'> & {
      /** Surface style. */
      variant?: UndCardElement['variant'];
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
    'und-checkbox': Omit<SvelteHTMLAttributes<UndCheckboxElement>, 'indeterminate' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
      indeterminate?: UndCheckboxElement['indeterminate'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndCheckboxElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndCheckboxElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndCheckboxElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndCheckboxElement['name'];
      'default-checked'?: UndCheckboxElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-checkbox-list': Omit<SvelteHTMLAttributes<UndCheckboxListElement>, 'label' | 'description' | 'error' | 'name' | 'required' | 'disabled' | 'value'> & {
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
    'und-clickable-card': Omit<SvelteHTMLAttributes<UndClickableCardElement>, 'disabled' | 'variant' | 'headingLevel' | 'heading-level' | 'href' | 'target' | 'rel'> & {
      /** Disables the card. A button is disabled natively; a link is not rendered. */
      disabled?: UndClickableCardElement['disabled'];
      /** Surface style. */
      variant?: UndClickableCardElement['variant'];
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
    'und-combobox': Omit<SvelteHTMLAttributes<UndComboboxElement>, 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'filter' | 'allowCustomValue' | 'allow-custom-value' | 'loading' | 'debounce' | 'noResultsText' | 'no-results-text' | 'loadingText' | 'loading-text' | 'options' | 'inputValue' | 'resultsMessage'> & {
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
      'allow-custom-value'?: boolean;
      'no-results-text'?: UndComboboxElement['noResultsText'];
      'loading-text'?: UndComboboxElement['loadingText'];
      'onchange'?: (event: Event) => void;
      'oninput'?: (event: Event) => void;
      'onund-search'?: (event: CustomEvent<unknown>) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-dialog': Omit<SvelteHTMLAttributes<UndDialogElement>, 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'closedby' | 'label' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'returnValue'> & {
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDialogElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDialogElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
      variant?: UndDialogElement['variant'];
      /** Preferred width. */
      size?: UndDialogElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDialogElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDialogElement['label'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
      initialFocus?: UndDialogElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDialogElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDialogElement['noCloseButton'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDialogElement['returnValue'];
      closedby?: UndDialogElement['closedBy'];
      'initial-focus'?: UndDialogElement['initialFocus'];
      'close-label'?: UndDialogElement['closeLabel'];
      'no-close-button'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-divider': Omit<SvelteHTMLAttributes<UndDividerElement>, 'orientation' | 'decorative'> & {
      /** Direction of the line. */
      orientation?: UndDividerElement['orientation'];
      /** Purely visual: hides the divider from assistive technology. */
      decorative?: UndDividerElement['decorative'];
    };
    'und-drawer': Omit<SvelteHTMLAttributes<UndDrawerElement>, 'placement' | 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'closedby' | 'label' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'returnValue'> & {
      /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
      placement?: UndDrawerElement['placement'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDrawerElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDrawerElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
      variant?: UndDrawerElement['variant'];
      /** Preferred width. */
      size?: UndDrawerElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDrawerElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDrawerElement['label'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
      initialFocus?: UndDrawerElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDrawerElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDrawerElement['noCloseButton'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDrawerElement['returnValue'];
      closedby?: UndDrawerElement['closedBy'];
      'initial-focus'?: UndDrawerElement['initialFocus'];
      'close-label'?: UndDrawerElement['closeLabel'];
      'no-close-button'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-file-input': Omit<SvelteHTMLAttributes<UndFileInputElement>, 'accept' | 'multiple' | 'maxSize' | 'max-size' | 'maxFiles' | 'max-files' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Accepted file types, as on a native file input: extensions (`.pdf`), MIME types (`image/png`) or wildcards (`image/*`), comma-separated. */
      accept?: UndFileInputElement['accept'];
      /** Allows choosing and dropping several files. */
      multiple?: UndFileInputElement['multiple'];
      /** Largest accepted size of one file, in bytes. */
      maxSize?: UndFileInputElement['maxSize'];
      /** Largest number of files (with `multiple`). */
      maxFiles?: UndFileInputElement['maxFiles'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndFileInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFileInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndFileInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndFileInputElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndFileInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndFileInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndFileInputElement['name'];
      'max-size'?: UndFileInputElement['maxSize'];
      'max-files'?: UndFileInputElement['maxFiles'];
      'onchange'?: (event: Event) => void;
      'onund-reject'?: (event: CustomEvent<unknown>) => void;
    };
    'und-form-field': Omit<SvelteHTMLAttributes<UndFormFieldElement>, 'label' | 'description' | 'error' | 'required' | 'optional'> & {
      /** Visible label text. */
      label?: UndFormFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFormFieldElement['description'];
      /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
      error?: UndFormFieldElement['error'];
      /** Marks the control required (also sets `required` on a native control). */
      required?: UndFormFieldElement['required'];
      /** Shows an "(optional)" marker after the label. */
      optional?: UndFormFieldElement['optional'];
    };
    'und-icon-button': Omit<SvelteHTMLAttributes<UndIconButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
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
      commandfor?: UndIconButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-input-group': Omit<SvelteHTMLAttributes<UndInputGroupElement>, 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndInputGroupElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndInputGroupElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndInputGroupElement['name'];
      'default-value'?: UndInputGroupElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndInputGroupElement['inputMode'];
      enterkeyhint?: UndInputGroupElement['enterKeyHint'];
      minlength?: UndInputGroupElement['minLength'];
      maxlength?: UndInputGroupElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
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
    'und-menu': Omit<SvelteHTMLAttributes<UndMenuElement>, 'open' | 'placement' | 'label'> & {
      /** Whether the menu is open. */
      open?: UndMenuElement['open'];
      /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
      placement?: UndMenuElement['placement'];
      /** Accessible name of the menu. Defaults to the trigger's name. */
      label?: UndMenuElement['label'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
    };
    'und-menu-group': Omit<SvelteHTMLAttributes<UndMenuGroupElement>, 'label'> & {
      /** The group label, shown above the items and used as the group's name. */
      label?: UndMenuGroupElement['label'];
    };
    'und-menu-item': Omit<SvelteHTMLAttributes<UndMenuItemElement>, 'type' | 'value' | 'checked' | 'disabled' | 'name' | 'keepOpen' | 'keep-open'> & {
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
      'keep-open'?: boolean;
    };
    'und-menu-separator': Omit<SvelteHTMLAttributes<UndMenuSeparatorElement>, never> & {
    };
    'und-multi-select': Omit<SvelteHTMLAttributes<UndMultiSelectElement>, 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'tokens' | 'summaryMax' | 'summary-max' | 'selectedMessage' | 'selected-message' | 'removeLabel' | 'remove-label'> & {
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
      'summary-max'?: UndMultiSelectElement['summaryMax'];
      'selected-message'?: UndMultiSelectElement['selectedMessage'];
      'remove-label'?: UndMultiSelectElement['removeLabel'];
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-number-input': Omit<SvelteHTMLAttributes<UndNumberInputElement>, 'value' | 'defaultValue' | 'default-value' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'locale' | 'currency' | 'minimumFractionDigits' | 'minimum-fraction-digits' | 'maximumFractionDigits' | 'maximum-fraction-digits' | 'noGrouping' | 'no-grouping' | 'noSteppers' | 'no-steppers' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndNumberInputElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndNumberInputElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndNumberInputElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndNumberInputElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndNumberInputElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndNumberInputElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndNumberInputElement['name'];
      'default-value'?: UndNumberInputElement['defaultValue'];
      'large-step'?: UndNumberInputElement['largeStep'];
      'minimum-fraction-digits'?: UndNumberInputElement['minimumFractionDigits'];
      'maximum-fraction-digits'?: UndNumberInputElement['maximumFractionDigits'];
      'no-grouping'?: boolean;
      'no-steppers'?: boolean;
      readonly?: boolean;
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
      'onund-value-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-pagination': Omit<SvelteHTMLAttributes<UndPaginationElement>, 'page' | 'total' | 'siblings' | 'boundaries' | 'hrefTemplate' | 'href-template' | 'label' | 'previousLabel' | 'previous-label' | 'nextLabel' | 'next-label' | 'pageLabel' | 'page-label'> & {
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
      'href-template'?: UndPaginationElement['hrefTemplate'];
      'previous-label'?: UndPaginationElement['previousLabel'];
      'next-label'?: UndPaginationElement['nextLabel'];
      'page-label'?: UndPaginationElement['pageLabel'];
      'onund-page-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-popover': Omit<SvelteHTMLAttributes<UndPopoverElement>, 'open' | 'placement' | 'offset' | 'htmlFor' | 'for' | 'mode' | 'label'> & {
      /** Whether the popover is open. Mirrors the native popover state. */
      open?: UndPopoverElement['open'];
      /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. `-start`/`-end` follow the text direction. */
      placement?: UndPopoverElement['placement'];
      /** Gap between the trigger and the popover, in pixels. */
      offset?: UndPopoverElement['offset'];
      /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
      htmlFor?: UndPopoverElement['htmlFor'];
      /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
      mode?: UndPopoverElement['mode'];
      /** Accessible name of the popover (it is exposed as a non-modal dialog). */
      label?: UndPopoverElement['label'];
      for?: UndPopoverElement['htmlFor'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-progress': Omit<SvelteHTMLAttributes<UndProgressElement>, 'value' | 'max' | 'variant' | 'tone' | 'size' | 'label' | 'valueText' | 'value-text'> & {
      /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
      value?: UndProgressElement['value'];
      /** Value at completion. */
      max?: UndProgressElement['max'];
      /** A horizontal bar or a ring. */
      variant?: UndProgressElement['variant'];
      /** Color intent of the indicator. */
      tone?: UndProgressElement['tone'];
      /** Thickness (linear) or diameter (circular). */
      size?: UndProgressElement['size'];
      /** Accessible name, such as "Uploading photo". Required. */
      label?: UndProgressElement['label'];
      /** Overrides the spoken value, such as "3 of 10 files". */
      valueText?: UndProgressElement['valueText'];
      'value-text'?: UndProgressElement['valueText'];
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
    'und-radio-list': Omit<SvelteHTMLAttributes<UndRadioListElement>, 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled' | 'orientation'> & {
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
    'und-segmented-control': Omit<SvelteHTMLAttributes<UndSegmentedControlElement>, 'orientation' | 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled'> & {
      /** Layout of the segments. Unlike a plain radio group, a segmented control is horizontal by default. The arrow keys work in both directions either way. */
      orientation?: UndSegmentedControlElement['orientation'];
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
    'und-segmented-control-item': Omit<SvelteHTMLAttributes<UndSegmentedControlItemElement>, 'value' | 'label' | 'description' | 'checked' | 'disabled'> & {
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
    };
    'und-select': Omit<SvelteHTMLAttributes<UndSelectElement>, 'mode' | 'size' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'disabled' | 'required' | 'open' | 'value'> & {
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
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: Event) => void;
      'onund-open-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-selectable-card': Omit<SvelteHTMLAttributes<UndSelectableCardElement>, 'type' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** `checkbox` toggles on its own; `radio` selects one card of those that share a `name`. */
      type?: UndSelectableCardElement['type'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSelectableCardElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSelectableCardElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSelectableCardElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSelectableCardElement['name'];
      'default-checked'?: UndSelectableCardElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-skeleton': Omit<SvelteHTMLAttributes<UndSkeletonElement>, 'shape' | 'lines'> & {
      /** Placeholder shape. */
      shape?: UndSkeletonElement['shape'];
      /** Number of text lines (`text` shape). The last of several lines is shorter. */
      lines?: UndSkeletonElement['lines'];
    };
    'und-slider': Omit<SvelteHTMLAttributes<UndSliderElement>, 'value' | 'valueEnd' | 'value-end' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'range' | 'startLabel' | 'start-label' | 'endLabel' | 'end-label' | 'formatOptions' | 'valueText' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSliderElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSliderElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSliderElement['name'];
      'value-end'?: UndSliderElement['valueEnd'];
      'large-step'?: UndSliderElement['largeStep'];
      'start-label'?: UndSliderElement['startLabel'];
      'end-label'?: UndSliderElement['endLabel'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-spinner': Omit<SvelteHTMLAttributes<UndSpinnerElement>, 'size' | 'label' | 'decorative'> & {
      /** Size of the spinner. */
      size?: UndSpinnerElement['size'];
      /** Accessible name. Localize it. */
      label?: UndSpinnerElement['label'];
      /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
      decorative?: UndSpinnerElement['decorative'];
    };
    'und-step': Omit<SvelteHTMLAttributes<UndStepElement>, 'label' | 'description' | 'status' | 'state' | 'orientation' | 'index' | 'total' | 'clickable'> & {
      /** Visible label (or pass the label as children). */
      label?: UndStepElement['label'];
      /** Supporting text under the label. */
      description?: UndStepElement['description'];
      /** Set to `error` to flag the step. Otherwise the stepper derives the state. */
      status?: UndStepElement['status'];
      /** The step's state, managed by `und-stepper`. */
      state?: UndStepElement['state'];
      /** Layout, managed by `und-stepper`. */
      orientation?: UndStepElement['orientation'];
      index?: UndStepElement['index'];
      total?: UndStepElement['total'];
      clickable?: UndStepElement['clickable'];
    };
    'und-stepper': Omit<SvelteHTMLAttributes<UndStepperElement>, 'current' | 'orientation' | 'label' | 'clickable' | 'nonLinear' | 'non-linear'> & {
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
      'non-linear'?: boolean;
      'onund-step-select'?: (event: CustomEvent<unknown>) => void;
    };
    'und-switch': Omit<SvelteHTMLAttributes<UndSwitchElement>, 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSwitchElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSwitchElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSwitchElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSwitchElement['name'];
      'default-checked'?: UndSwitchElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-tab': Omit<SvelteHTMLAttributes<UndTabElement>, 'value' | 'disabled' | 'selected'> & {
      /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
      value?: UndTabElement['value'];
      /** Disables the tab. Arrow keys skip it and it cannot be selected. */
      disabled?: UndTabElement['disabled'];
      /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
      selected?: UndTabElement['selected'];
    };
    'und-tab-panel': Omit<SvelteHTMLAttributes<UndTabPanelElement>, 'value'> & {
      /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
      value?: UndTabPanelElement['value'];
    };
    'und-table': Omit<SvelteHTMLAttributes<UndTableElement>, 'label' | 'density' | 'striped' | 'stickyHeader' | 'sticky-header' | 'stickyFirstColumn' | 'sticky-first-column' | 'resizable' | 'selectionMessage' | 'selection-message' | 'resizeLabel' | 'resize-label' | 'sortMessage' | 'sort-message' | 'ascendingLabel' | 'ascending-label' | 'descendingLabel' | 'descending-label'> & {
      /** Accessible name of the scroll region. Defaults to the caption text. */
      label?: UndTableElement['label'];
      /** Cell spacing. */
      density?: UndTableElement['density'];
      /** Shades every other body row. */
      striped?: UndTableElement['striped'];
      /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
      stickyHeader?: UndTableElement['stickyHeader'];
      /** Keeps the first column visible while the region scrolls horizontally. */
      stickyFirstColumn?: UndTableElement['stickyFirstColumn'];
      /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
      resizable?: UndTableElement['resizable'];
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
      'sticky-header'?: boolean;
      'sticky-first-column'?: boolean;
      'selection-message'?: UndTableElement['selectionMessage'];
      'resize-label'?: UndTableElement['resizeLabel'];
      'sort-message'?: UndTableElement['sortMessage'];
      'ascending-label'?: UndTableElement['ascendingLabel'];
      'descending-label'?: UndTableElement['descendingLabel'];
      'onund-sort'?: (event: CustomEvent<unknown>) => void;
      'onund-selection-change'?: (event: CustomEvent<unknown>) => void;
      'onund-column-resize'?: (event: CustomEvent<unknown>) => void;
      'onund-expand-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-tabs': Omit<SvelteHTMLAttributes<UndTabsElement>, 'value' | 'orientation' | 'activation' | 'label'> & {
      /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
      value?: UndTabsElement['value'];
      /** Layout and arrow-key axis of the tab list. */
      orientation?: UndTabsElement['orientation'];
      /** `automatic` selects a tab when it receives focus; `manual` waits for Enter or Space. */
      activation?: UndTabsElement['activation'];
      /** Accessible name of the tab list. */
      label?: UndTabsElement['label'];
      'onund-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-text-field': Omit<SvelteHTMLAttributes<UndTextFieldElement>, 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextFieldElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextFieldElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextFieldElement['name'];
      'default-value'?: UndTextFieldElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndTextFieldElement['inputMode'];
      enterkeyhint?: UndTextFieldElement['enterKeyHint'];
      minlength?: UndTextFieldElement['minLength'];
      maxlength?: UndTextFieldElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-textarea': Omit<SvelteHTMLAttributes<UndTextareaElement>, 'value' | 'defaultValue' | 'default-value' | 'rows' | 'autoResize' | 'auto-resize' | 'resize' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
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
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextareaElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextareaElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextareaElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextareaElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextareaElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextareaElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextareaElement['name'];
      'default-value'?: UndTextareaElement['defaultValue'];
      'auto-resize'?: boolean;
      readonly?: boolean;
      minlength?: UndTextareaElement['minLength'];
      maxlength?: UndTextareaElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-toast': Omit<SvelteHTMLAttributes<UndToastElement>, 'label' | 'tone' | 'duration' | 'priority' | 'dismissible' | 'closeLabel' | 'close-label'> & {
      /** The title. */
      label?: UndToastElement['label'];
      /** Color intent. */
      tone?: UndToastElement['tone'];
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
    'und-toggle-button-group': Omit<SvelteHTMLAttributes<UndToggleButtonGroupElement>, 'multiple' | 'value' | 'name' | 'required' | 'disabled' | 'label' | 'variant' | 'orientation'> & {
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
      /** Accessible name of the group (`aria-label`), for example "Text style". Prefer `aria-labelledby` on the host when a visible label exists. */
      label?: UndToggleButtonGroupElement['label'];
      /** `attached` joins the buttons into one strip; `separated` spaces them. */
      variant?: UndToggleButtonGroupElement['variant'];
      /** Direction the buttons are laid out in. */
      orientation?: UndToggleButtonGroupElement['orientation'];
      'onund-change'?: (event: CustomEvent<unknown>) => void;
    };
    'und-token': Omit<SvelteHTMLAttributes<UndTokenElement>, 'value' | 'removable' | 'disabled' | 'removeLabel' | 'remove-label'> & {
      /** Identifies the token in `und-remove`; defaults to its text. */
      value?: UndTokenElement['value'];
      /** Shows the remove button. */
      removable?: UndTokenElement['removable'];
      /** Disables the remove button. */
      disabled?: UndTokenElement['disabled'];
      /** Accessible name of the remove button; `{label}` is replaced by the token text. */
      removeLabel?: UndTokenElement['removeLabel'];
      'remove-label'?: UndTokenElement['removeLabel'];
      'onund-remove'?: (event: CustomEvent<unknown>) => void;
    };
    'und-tokenizer': Omit<SvelteHTMLAttributes<UndTokenizerElement>, 'value' | 'options' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'max' | 'allowCustom' | 'allow-custom' | 'allowDuplicates' | 'allow-duplicates' | 'addOnBlur' | 'add-on-blur' | 'separators' | 'removeLabel' | 'remove-label' | 'addedMessage' | 'added-message' | 'removedMessage' | 'removed-message' | 'maxMessage' | 'max-message' | 'inputValue'> & {
      /** The token values. Set it to replace the tokens; the form gets one entry per value. */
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
    'und-toolbar': Omit<SvelteHTMLAttributes<UndToolbarElement>, 'label' | 'orientation'> & {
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
    'und-typeahead': Omit<SvelteHTMLAttributes<UndTypeaheadElement>, 'minLength' | 'min-length' | 'filter' | 'debounce' | 'value' | 'label' | 'description' | 'error' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'allowCustomValue' | 'allow-custom-value' | 'loading' | 'noResultsText' | 'no-results-text' | 'loadingText' | 'loading-text' | 'options' | 'inputValue' | 'resultsMessage'> & {
      /** Fewest characters that start a search and open the popup. */
      minLength?: UndTypeaheadElement['minLength'];
      /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
      filter?: UndTypeaheadElement['filter'];
      /** Delay in ms before `und-search` fires after typing (0 fires at once). */
      debounce?: UndTypeaheadElement['debounce'];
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
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-button-group', 'und-card', 'und-checkbox', 'und-checkbox-list', 'und-clickable-card', 'und-combobox', 'und-dialog', 'und-divider', 'und-drawer', 'und-file-input', 'und-form-field', 'und-icon-button', 'und-input-group', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-multi-select', 'und-number-input', 'und-pagination', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-radio-list', 'und-segmented-control', 'und-segmented-control-item', 'und-select', 'und-selectable-card', 'und-skeleton', 'und-slider', 'und-spinner', 'und-step', 'und-stepper', 'und-switch', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text-field', 'und-textarea', 'und-toast', 'und-toaster', 'und-toggle-button-group', 'und-token', 'und-tokenizer', 'und-toolbar', 'und-tooltip', 'und-typeahead', 'und-visually-hidden'] as const;
