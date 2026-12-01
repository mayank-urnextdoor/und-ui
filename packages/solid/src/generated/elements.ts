// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
import type { JSX } from '@solidjs/web/jsx-runtime';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCombobox as UndComboboxElement, UndPagination as UndPaginationElement, UndSelect as UndSelectElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-accordion': JSX.HTMLAttributes<UndAccordionElement> & {
        /** `single` keeps at most one item open; `multiple` lets items open independently. */
        type?: UndAccordionElement['type'];
        'prop:type'?: UndAccordionElement['type'];
      };
      'und-alert': JSX.HTMLAttributes<UndAlertElement> & {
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
      'und-breadcrumb': JSX.HTMLAttributes<UndBreadcrumbElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndBreadcrumbElement['label'];
        'prop:label'?: UndBreadcrumbElement['label'];
      };
      'und-breadcrumb-item': JSX.HTMLAttributes<UndBreadcrumbItemElement> & {
        /** Link target. Without it the item renders as plain text. */
        href?: UndBreadcrumbItemElement['href'];
        'prop:href'?: UndBreadcrumbItemElement['href'];
        /** Marks this item as the current page. By default the last item is current. */
        current?: boolean;
        'prop:current'?: UndBreadcrumbItemElement['current'];
      };
      'und-button': JSX.HTMLAttributes<UndButtonElement> & {
        /** Visual style. */
        variant?: UndButtonElement['variant'];
        'prop:variant'?: UndButtonElement['variant'];
        /** Color intent. */
        tone?: UndButtonElement['tone'];
        'prop:tone'?: UndButtonElement['tone'];
        /** Size of the button. */
        size?: UndButtonElement['size'];
        'prop:size'?: UndButtonElement['size'];
        /** Behaviour inside a form, as on a native button. */
        type?: UndButtonElement['type'];
        'prop:type'?: UndButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
        disabled?: boolean;
        'prop:disabled'?: UndButtonElement['disabled'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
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
      };
      'und-combobox': JSX.HTMLAttributes<UndComboboxElement> & {
        /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
        value?: UndComboboxElement['value'];
        'prop:value'?: UndComboboxElement['value'];
        /** Accessible name when there is no `<label for>` pointing at the element. */
        label?: UndComboboxElement['label'];
        'prop:label'?: UndComboboxElement['label'];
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
      'und-pagination': JSX.HTMLAttributes<UndPaginationElement> & {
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
        /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. */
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
      'und-select': JSX.HTMLAttributes<UndSelectElement> & {
        /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
        mode?: UndSelectElement['mode'];
        'prop:mode'?: UndSelectElement['mode'];
        /** Size of the control. */
        size?: UndSelectElement['size'];
        'prop:size'?: UndSelectElement['size'];
        /** Accessible name when there is no `<label>` for the inner select. */
        label?: UndSelectElement['label'];
        'prop:label'?: UndSelectElement['label'];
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
      'und-tab': JSX.HTMLAttributes<UndTabElement> & {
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
      'und-tab-panel': JSX.HTMLAttributes<UndTabPanelElement> & {
        /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
        value?: UndTabPanelElement['value'];
        'prop:value'?: UndTabPanelElement['value'];
      };
      'und-table': JSX.HTMLAttributes<UndTableElement> & {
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
      'und-tabs': JSX.HTMLAttributes<UndTabsElement> & {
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
      'und-visually-hidden': JSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-combobox', 'und-pagination', 'und-select', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-visually-hidden'] as const;
