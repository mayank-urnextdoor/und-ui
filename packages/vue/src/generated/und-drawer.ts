// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/drawer.js';
import type { UndDrawer as UndDrawerElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A dialog that slides in from an edge of the screen. */
export const UndDrawer = defineComponent({
  name: 'UndDrawer',
  props: {
    ...nativeListenerProps,
    /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
    placement: { type: String as PropType<UndDrawerElement['placement']>, default: undefined },
    /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
    open: { type: Boolean as PropType<UndDrawerElement['open']>, default: undefined },
    /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
    modal: { type: Boolean as PropType<UndDrawerElement['modal']>, default: undefined },
    /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
    variant: { type: String as PropType<UndDrawerElement['variant']>, default: undefined },
    /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
    purpose: { type: String as PropType<UndDrawerElement['purpose']>, default: undefined },
    /** Renders the open dialog in the page flow as a static preview (docs, showcases): never modal, no backdrop, no focus move, Escape and outside presses do nothing. Not for production flows. */
    inline: { type: Boolean as PropType<UndDrawerElement['inline']>, default: undefined },
    /** Draws a hairline between the header (title and description) and the body. */
    headerDivider: { type: Boolean as PropType<UndDrawerElement['headerDivider']>, default: undefined },
    /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
    presentation: { type: String as PropType<UndDrawerElement['presentation']>, default: undefined },
    /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
    width: { type: String as PropType<UndDrawerElement['width']>, default: undefined },
    /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
    maxHeight: { type: String as PropType<UndDrawerElement['maxHeight']>, default: undefined },
    /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
    size: { type: String as PropType<UndDrawerElement['size']>, default: undefined },
    /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
    closedBy: { type: String as PropType<UndDrawerElement['closedBy']>, default: undefined },
    /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
    label: { type: String as PropType<UndDrawerElement['label']>, default: undefined },
    /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
    description: { type: String as PropType<UndDrawerElement['description']>, default: undefined },
    /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
    initialFocus: { type: String as PropType<UndDrawerElement['initialFocus']>, default: undefined },
    /** Accessible name of the close button. */
    closeLabel: { type: String as PropType<UndDrawerElement['closeLabel']>, default: undefined },
    /** Hides the close button. Make sure another way to close remains. */
    noCloseButton: { type: Boolean as PropType<UndDrawerElement['noCloseButton']>, default: undefined },
    /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
    labelHidden: { type: Boolean as PropType<UndDrawerElement['labelHidden']>, default: undefined },
    /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
    returnValue: { type: String as PropType<UndDrawerElement['returnValue']>, default: undefined },
  },
  emits: {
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
        'und-drawer',
        {
          ...defined,
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        onUndAfterOpen: (event: CustomEvent<undefined>) => emit('und-after-open', event),
        onUndAfterClose: (event: CustomEvent<undefined>) => emit('und-after-close', event),
        },
        slots.default?.(),
      );
    };
  },
});
