// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
import type { HTMLAttributes } from 'svelte/elements';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCombobox as UndComboboxElement, UndPagination as UndPaginationElement, UndSelect as UndSelectElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-accordion': Omit<HTMLAttributes<UndAccordionElement>, 'type'> & {
      /** `single` keeps at most one item open; `multiple` lets items open independently. */
      type?: UndAccordionElement['type'];
    };
    'und-alert': Omit<HTMLAttributes<UndAlertElement>, 'tone' | 'live' | 'dismissible' | 'dismissLabel' | 'dismiss-label'> & {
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
    'und-breadcrumb': Omit<HTMLAttributes<UndBreadcrumbElement>, 'label'> & {
      /** Accessible name of the navigation landmark (localise it). */
      label?: UndBreadcrumbElement['label'];
    };
    'und-breadcrumb-item': Omit<HTMLAttributes<UndBreadcrumbItemElement>, 'href' | 'current'> & {
      /** Link target. Without it the item renders as plain text. */
      href?: UndBreadcrumbItemElement['href'];
      /** Marks this item as the current page. By default the last item is current. */
      current?: UndBreadcrumbItemElement['current'];
    };
    'und-button': Omit<HTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width'> & {
      /** Visual style. */
      variant?: UndButtonElement['variant'];
      /** Color intent. */
      tone?: UndButtonElement['tone'];
      /** Size of the button. */
      size?: UndButtonElement['size'];
      /** Behaviour inside a form, as on a native button. */
      type?: UndButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. For a focusable "disabled with explanation" button, use `loading` or wait for the planned `disabled-focusable` option. */
      disabled?: UndButtonElement['disabled'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner button). Prefer visible text when you can. */
      label?: UndButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndButtonElement['fullWidth'];
      'loading-label'?: UndButtonElement['loadingLabel'];
      'full-width'?: boolean;
    };
    'und-combobox': Omit<HTMLAttributes<UndComboboxElement>, 'value' | 'label' | 'placeholder' | 'name' | 'size' | 'disabled' | 'required' | 'open' | 'filter' | 'allowCustomValue' | 'allow-custom-value' | 'loading' | 'debounce' | 'noResultsText' | 'no-results-text' | 'loadingText' | 'loading-text' | 'options' | 'inputValue' | 'resultsMessage'> & {
      /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
      value?: UndComboboxElement['value'];
      /** Accessible name when there is no `<label for>` pointing at the element. */
      label?: UndComboboxElement['label'];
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
    'und-pagination': Omit<HTMLAttributes<UndPaginationElement>, 'page' | 'total' | 'siblings' | 'boundaries' | 'hrefTemplate' | 'href-template' | 'label' | 'previousLabel' | 'previous-label' | 'nextLabel' | 'next-label' | 'pageLabel' | 'page-label'> & {
      /** The current page (1-based). */
      page?: UndPaginationElement['page'];
      /** Number of pages. */
      total?: UndPaginationElement['total'];
      /** Pages shown on each side of the current page. */
      siblings?: UndPaginationElement['siblings'];
      /** Pages always shown at the start and the end. */
      boundaries?: UndPaginationElement['boundaries'];
      /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. */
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
    'und-select': Omit<HTMLAttributes<UndSelectElement>, 'mode' | 'size' | 'label' | 'placeholder' | 'name' | 'disabled' | 'required' | 'open' | 'value'> & {
      /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
      mode?: UndSelectElement['mode'];
      /** Size of the control. */
      size?: UndSelectElement['size'];
      /** Accessible name when there is no `<label>` for the inner select. */
      label?: UndSelectElement['label'];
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
    'und-tab': Omit<HTMLAttributes<UndTabElement>, 'value' | 'disabled' | 'selected'> & {
      /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
      value?: UndTabElement['value'];
      /** Disables the tab. Arrow keys skip it and it cannot be selected. */
      disabled?: UndTabElement['disabled'];
      /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
      selected?: UndTabElement['selected'];
    };
    'und-tab-panel': Omit<HTMLAttributes<UndTabPanelElement>, 'value'> & {
      /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
      value?: UndTabPanelElement['value'];
    };
    'und-table': Omit<HTMLAttributes<UndTableElement>, 'label' | 'density' | 'striped' | 'stickyHeader' | 'sticky-header' | 'sortMessage' | 'sort-message' | 'ascendingLabel' | 'ascending-label' | 'descendingLabel' | 'descending-label'> & {
      /** Accessible name of the scroll region. Defaults to the caption text. */
      label?: UndTableElement['label'];
      /** Cell spacing. */
      density?: UndTableElement['density'];
      /** Shades every other body row. */
      striped?: UndTableElement['striped'];
      /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
      stickyHeader?: UndTableElement['stickyHeader'];
      /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
      sortMessage?: UndTableElement['sortMessage'];
      /** Word used for `{direction}` when sorting ascending. */
      ascendingLabel?: UndTableElement['ascendingLabel'];
      /** Word used for `{direction}` when sorting descending. */
      descendingLabel?: UndTableElement['descendingLabel'];
      'sticky-header'?: boolean;
      'sort-message'?: UndTableElement['sortMessage'];
      'ascending-label'?: UndTableElement['ascendingLabel'];
      'descending-label'?: UndTableElement['descendingLabel'];
      'onund-sort'?: (event: CustomEvent<unknown>) => void;
    };
    'und-tabs': Omit<HTMLAttributes<UndTabsElement>, 'value' | 'orientation' | 'activation' | 'label'> & {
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
    'und-visually-hidden': Omit<HTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> & {
      /** Show the content while something inside it has focus (skip links). */
      focusable?: UndVisuallyHiddenElement['focusable'];
    };
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-combobox', 'und-pagination', 'und-select', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-visually-hidden'] as const;
