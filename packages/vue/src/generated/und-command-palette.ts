// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/command-palette.js';
import type { UndCommandPalette as UndCommandPaletteElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A searchable list of commands in a modal dialog. */
export const UndCommandPalette = defineComponent({
  name: 'UndCommandPalette',
  props: {
    ...nativeListenerProps,
    /** Inline: starts with the first command active, so Enter runs it straight away (a modal palette always does). */
    highlightFirst: { type: Boolean as PropType<UndCommandPaletteElement['highlightFirst']>, default: undefined },
    /** Renders the palette in the page flow, always open, instead of as a modal dialog. Choosing a command fires `und-select` and keeps it open. */
    inline: { type: Boolean as PropType<UndCommandPaletteElement['inline']>, default: undefined },
    /** The current choice in picker mode: the command with this value shows a check mark and is active when the palette opens. */
    value: { type: String as PropType<UndCommandPaletteElement['value']>, default: undefined },
    /** The commands, instead of `<option>` children. */
    commands: { type: null as unknown as PropType<UndCommandPaletteElement['commands']>, default: undefined },
    /** Decides which commands match the typed text. Defaults to defaultPaletteFilter. */
    filter: { type: null as unknown as PropType<UndCommandPaletteElement['filter']>, default: undefined },
    /** Texts of the footer hints. */
    hints: { type: null as unknown as PropType<UndCommandPaletteElement['hints']>, default: undefined },
    /** Replaces the footer hints with your own key caps and labels, such as `[{ keys: ['↵'], label: 'Ask' }]`. */
    hintItems: { type: null as unknown as PropType<UndCommandPaletteElement['hintItems']>, default: undefined },
    /** Builds the spoken result count ("3 results"), announced as the search text changes. */
    resultCountLabel: { type: null as unknown as PropType<UndCommandPaletteElement['resultCountLabel']>, default: undefined },
    /** Placeholder of the search field. */
    placeholder: { type: String as PropType<UndCommandPaletteElement['placeholder']>, default: undefined },
    /** Accessible name of the search field. */
    searchLabel: { type: String as PropType<UndCommandPaletteElement['searchLabel']>, default: undefined },
    /** Text shown (and announced) when nothing matches. */
    emptyLabel: { type: String as PropType<UndCommandPaletteElement['emptyLabel']>, default: undefined },
    /** Opens and closes the palette with a keyboard shortcut anywhere on the page. Off unless set. */
    hotkey: { type: Boolean as PropType<UndCommandPaletteElement['hotkey']>, default: undefined },
    /** The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd. */
    hotkeyCombo: { type: String as PropType<UndCommandPaletteElement['hotkeyCombo']>, default: undefined },
    /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
    label: { type: String as PropType<UndCommandPaletteElement['label']>, default: undefined },
    /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
    open: { type: Boolean as PropType<UndCommandPaletteElement['open']>, default: undefined },
    /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
    modal: { type: Boolean as PropType<UndCommandPaletteElement['modal']>, default: undefined },
    /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
    variant: { type: String as PropType<UndCommandPaletteElement['variant']>, default: undefined },
    /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
    purpose: { type: String as PropType<UndCommandPaletteElement['purpose']>, default: undefined },
    /** Draws a hairline between the header (title and description) and the body. */
    headerDivider: { type: Boolean as PropType<UndCommandPaletteElement['headerDivider']>, default: undefined },
    /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
    presentation: { type: String as PropType<UndCommandPaletteElement['presentation']>, default: undefined },
    /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
    width: { type: String as PropType<UndCommandPaletteElement['width']>, default: undefined },
    /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
    maxHeight: { type: String as PropType<UndCommandPaletteElement['maxHeight']>, default: undefined },
    /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
    size: { type: String as PropType<UndCommandPaletteElement['size']>, default: undefined },
    /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
    closedBy: { type: String as PropType<UndCommandPaletteElement['closedBy']>, default: undefined },
    /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
    description: { type: String as PropType<UndCommandPaletteElement['description']>, default: undefined },
    /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
    initialFocus: { type: String as PropType<UndCommandPaletteElement['initialFocus']>, default: undefined },
    /** Accessible name of the close button. */
    closeLabel: { type: String as PropType<UndCommandPaletteElement['closeLabel']>, default: undefined },
    /** Hides the close button. Make sure another way to close remains. */
    noCloseButton: { type: Boolean as PropType<UndCommandPaletteElement['noCloseButton']>, default: undefined },
    /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
    labelHidden: { type: Boolean as PropType<UndCommandPaletteElement['labelHidden']>, default: undefined },
    /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
    returnValue: { type: String as PropType<UndCommandPaletteElement['returnValue']>, default: undefined },
  },
  emits: {
    'und-select': (_event: CustomEvent<{ value: string; label: string }>) => true,
    'und-query-change': (_event: CustomEvent<{ query: string }>) => true,
    'und-open-change': (_event: CustomEvent<{ open: boolean; reason: string }>) => true,
    'und-after-open': (_event: CustomEvent<undefined>) => true,
    'und-after-close': (_event: CustomEvent<undefined>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-command-palette',
        {
          ...defined,
        onUndSelect: (event: CustomEvent<{ value: string; label: string }>) => emit('und-select', event),
        onUndQueryChange: (event: CustomEvent<{ query: string }>) => emit('und-query-change', event),
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        onUndAfterOpen: (event: CustomEvent<undefined>) => emit('und-after-open', event),
        onUndAfterClose: (event: CustomEvent<undefined>) => emit('und-after-close', event),
        },
        slots.default?.(),
      );
    };
  },
});
