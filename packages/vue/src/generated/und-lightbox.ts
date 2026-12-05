// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/lightbox.js';
import type { UndLightbox as UndLightboxElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A full-screen viewer for one or more images. */
export const UndLightbox = defineComponent({
  name: 'UndLightbox',
  props: {
    ...nativeListenerProps,
    /** The images, instead of `<img>` children. */
    images: { type: null as unknown as PropType<UndLightboxElement['images']>, default: undefined },
    /** Index of the shown image. */
    index: { type: Number as PropType<UndLightboxElement['index']>, default: undefined },
    /** Adds the zoom button and click-to-zoom. */
    zoomable: { type: Boolean as PropType<UndLightboxElement['zoomable']>, default: undefined },
    /** Whether the image is shown at 200%. */
    zoomed: { type: Boolean as PropType<UndLightboxElement['zoomed']>, default: undefined },
    /** Accessible name of the Previous button. */
    previousLabel: { type: String as PropType<UndLightboxElement['previousLabel']>, default: undefined },
    /** Accessible name of the Next button. */
    nextLabel: { type: String as PropType<UndLightboxElement['nextLabel']>, default: undefined },
    /** Accessible name of the zoom button. */
    zoomLabel: { type: String as PropType<UndLightboxElement['zoomLabel']>, default: undefined },
    /** Text shown when an image cannot be loaded. */
    errorLabel: { type: String as PropType<UndLightboxElement['errorLabel']>, default: undefined },
    /** Builds the position text ("2 of 5"), shown and announced on every change. */
    counterLabel: { type: null as unknown as PropType<UndLightboxElement['counterLabel']>, default: undefined },
    /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
    size: { type: String as PropType<UndLightboxElement['size']>, default: undefined },
    /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
    label: { type: String as PropType<UndLightboxElement['label']>, default: undefined },
    /** Hides the close button. Make sure another way to close remains. */
    noCloseButton: { type: Boolean as PropType<UndLightboxElement['noCloseButton']>, default: undefined },
    /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
    open: { type: Boolean as PropType<UndLightboxElement['open']>, default: undefined },
    /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
    modal: { type: Boolean as PropType<UndLightboxElement['modal']>, default: undefined },
    /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
    variant: { type: String as PropType<UndLightboxElement['variant']>, default: undefined },
    /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
    closedBy: { type: String as PropType<UndLightboxElement['closedBy']>, default: undefined },
    /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
    description: { type: String as PropType<UndLightboxElement['description']>, default: undefined },
    /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
    initialFocus: { type: String as PropType<UndLightboxElement['initialFocus']>, default: undefined },
    /** Accessible name of the close button. */
    closeLabel: { type: String as PropType<UndLightboxElement['closeLabel']>, default: undefined },
    /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
    returnValue: { type: String as PropType<UndLightboxElement['returnValue']>, default: undefined },
  },
  emits: {
    'und-index-change': (_event: CustomEvent<{ index: number }>) => true,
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
        'und-lightbox',
        {
          ...defined,
        onUndIndexChange: (event: CustomEvent<{ index: number }>) => emit('und-index-change', event),
        onUndOpenChange: (event: CustomEvent<{ open: boolean; reason: string }>) => emit('und-open-change', event),
        onUndAfterOpen: (event: CustomEvent<undefined>) => emit('und-after-open', event),
        onUndAfterClose: (event: CustomEvent<undefined>) => emit('und-after-close', event),
        },
        slots.default?.(),
      );
    };
  },
});
