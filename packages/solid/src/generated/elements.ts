// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCalendar as UndCalendarElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndCombobox as UndComboboxElement, UndDateInput as UndDateInputElement, UndDateRangeInput as UndDateRangeInputElement, UndDateTimeInput as UndDateTimeInputElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSelect as UndSelectElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndTimeInput as UndTimeInputElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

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
        /** Hides the days of neighbouring months (always hidden with more than one month). */
        'hide-outside-days'?: boolean;
        'prop:hideOutsideDays'?: UndCalendarElement['hideOutsideDays'];
        /** Overrides "today" (`YYYY-MM-DD`), for tests and server rendering. */
        today?: UndCalendarElement['today'];
        'prop:today'?: UndCalendarElement['today'];
        /** Return `true` for a date that cannot be chosen. Receives `YYYY-MM-DD`. Disabled days stay reachable by keyboard and are exposed as `aria-disabled`. */
        isDateDisabled?: UndCalendarElement['isDateDisabled'];
        'prop:isDateDisabled'?: UndCalendarElement['isDateDisabled'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
        'onUnd-view-change'?: (event: CustomEvent<{ year: number; month: number }>) => void;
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
        /** `locale` shows and parses the locale order (`en-IN`: `dd/mm/yyyy`); `iso` shows `yyyy-mm-dd`. */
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndDateInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndDateInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndDateInputElement['name'];
        'prop:name'?: UndDateInputElement['name'];
        'onUnd-change'?: (event: CustomEvent<{ value: string }>) => void;
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-date-range-input': SolidJSX.HTMLAttributes<UndDateRangeInputElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndDateRangeInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndDateRangeInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndDateRangeInputElement['name'];
        'prop:name'?: UndDateRangeInputElement['name'];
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
      'und-time-input': SolidJSX.HTMLAttributes<UndTimeInputElement> & {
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
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTimeInputElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTimeInputElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTimeInputElement['name'];
        'prop:name'?: UndTimeInputElement['name'];
        'onUnd-change'?: (event: CustomEvent<{ value: string }>) => void;
        'onInput'?: (event: Event) => void;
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
      'und-visually-hidden': SolidJSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-calendar', 'und-card', 'und-checkbox', 'und-combobox', 'und-date-input', 'und-date-range-input', 'und-date-time-input', 'und-dialog', 'und-divider', 'und-drawer', 'und-form-field', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-pagination', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-select', 'und-skeleton', 'und-slider', 'und-spinner', 'und-switch', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text-field', 'und-textarea', 'und-time-input', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;
