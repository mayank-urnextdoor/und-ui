// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/toggle-button.js';
import type { UndToggleButton as UndToggleButtonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A button with a pressed state. */
export const UndToggleButton = defineComponent({
  name: 'UndToggleButton',
  props: {
    ...nativeListenerProps,
    /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
    toggle: { type: Boolean as PropType<UndToggleButtonElement['toggle']>, default: undefined },
    /** Visual style. */
    variant: { type: String as PropType<UndToggleButtonElement['variant']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndToggleButtonElement['tone']>, default: undefined },
    /** Size of the button. */
    size: { type: String as PropType<UndToggleButtonElement['size']>, default: undefined },
    /** Behaviour inside a form, as on a native button. Ignored in link mode. */
    type: { type: String as PropType<UndToggleButtonElement['type']>, default: undefined },
    /** Disables the button. It is removed from the tab order, as natively. */
    disabled: { type: Boolean as PropType<UndToggleButtonElement['disabled']>, default: undefined },
    /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
    disabledFocusable: { type: Boolean as PropType<UndToggleButtonElement['disabledFocusable']>, default: undefined },
    /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
    loading: { type: Boolean as PropType<UndToggleButtonElement['loading']>, default: undefined },
    /** Text announced through a polite live region when `loading` turns on. */
    loadingLabel: { type: String as PropType<UndToggleButtonElement['loadingLabel']>, default: undefined },
    /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
    label: { type: String as PropType<UndToggleButtonElement['label']>, default: undefined },
    /** Name submitted with the form data when this button submits the form. */
    name: { type: String as PropType<UndToggleButtonElement['name']>, default: undefined },
    /** Value submitted with `name` when this button submits the form. */
    value: { type: String as PropType<UndToggleButtonElement['value']>, default: undefined },
    /** Stretches the button to the inline size of its container. */
    fullWidth: { type: Boolean as PropType<UndToggleButtonElement['fullWidth']>, default: undefined },
    /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
    elevation: { type: String as PropType<UndToggleButtonElement['elevation']>, default: undefined },
    /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
    iconOnly: { type: Boolean as PropType<UndToggleButtonElement['iconOnly']>, default: undefined },
    /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
    pressed: { type: Boolean as PropType<UndToggleButtonElement['pressed']>, default: undefined },
    /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
    href: { type: String as PropType<UndToggleButtonElement['href']>, default: undefined },
    /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndToggleButtonElement['target']>, default: undefined },
    /** Link relationship (link mode). */
    rel: { type: String as PropType<UndToggleButtonElement['rel']>, default: undefined },
    /** Downloads the linked resource, optionally under this file name (link mode). */
    download: { type: String as PropType<UndToggleButtonElement['download']>, default: undefined },
    /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
    command: { type: String as PropType<UndToggleButtonElement['command']>, default: undefined },
    /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
    commandFor: { type: String as PropType<UndToggleButtonElement['commandFor']>, default: undefined },
  },
  emits: {
    'und-pressed-change': (_event: CustomEvent<{ pressed: boolean }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-toggle-button',
        {
          ...defined,
        onUndPressedChange: (event: CustomEvent<{ pressed: boolean }>) => emit('und-pressed-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
