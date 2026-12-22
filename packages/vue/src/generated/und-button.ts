// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/button.js';
import type { UndButton as UndButtonElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** Triggers an action, submits a form, or navigates (with `href`). */
export const UndButton = defineComponent({
  name: 'UndButton',
  props: {
    ...nativeListenerProps,
    /** Visual style. */
    variant: { type: String as PropType<UndButtonElement['variant']>, default: undefined },
    /** Color intent. */
    tone: { type: String as PropType<UndButtonElement['tone']>, default: undefined },
    /** Size of the button. */
    size: { type: String as PropType<UndButtonElement['size']>, default: undefined },
    /** Behaviour inside a form, as on a native button. Ignored in link mode. */
    type: { type: String as PropType<UndButtonElement['type']>, default: undefined },
    /** Disables the button. It is removed from the tab order, as natively. */
    disabled: { type: Boolean as PropType<UndButtonElement['disabled']>, default: undefined },
    /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
    disabledFocusable: { type: Boolean as PropType<UndButtonElement['disabledFocusable']>, default: undefined },
    /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
    loading: { type: Boolean as PropType<UndButtonElement['loading']>, default: undefined },
    /** Text announced through a polite live region when `loading` turns on. */
    loadingLabel: { type: String as PropType<UndButtonElement['loadingLabel']>, default: undefined },
    /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
    label: { type: String as PropType<UndButtonElement['label']>, default: undefined },
    /** Name submitted with the form data when this button submits the form. */
    name: { type: String as PropType<UndButtonElement['name']>, default: undefined },
    /** Value submitted with `name` when this button submits the form. */
    value: { type: String as PropType<UndButtonElement['value']>, default: undefined },
    /** Stretches the button to the inline size of its container. */
    fullWidth: { type: Boolean as PropType<UndButtonElement['fullWidth']>, default: undefined },
    /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
    elevation: { type: String as PropType<UndButtonElement['elevation']>, default: undefined },
    /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
    iconOnly: { type: Boolean as PropType<UndButtonElement['iconOnly']>, default: undefined },
    /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
    toggle: { type: Boolean as PropType<UndButtonElement['toggle']>, default: undefined },
    /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
    pressed: { type: Boolean as PropType<UndButtonElement['pressed']>, default: undefined },
    /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
    href: { type: String as PropType<UndButtonElement['href']>, default: undefined },
    /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
    target: { type: String as PropType<UndButtonElement['target']>, default: undefined },
    /** Link relationship (link mode). */
    rel: { type: String as PropType<UndButtonElement['rel']>, default: undefined },
    /** Downloads the linked resource, optionally under this file name (link mode). */
    download: { type: String as PropType<UndButtonElement['download']>, default: undefined },
    /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
    command: { type: String as PropType<UndButtonElement['command']>, default: undefined },
    /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
    commandFor: { type: String as PropType<UndButtonElement['commandFor']>, default: undefined },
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
        'und-button',
        {
          ...defined,
        onUndPressedChange: (event: CustomEvent<{ pressed: boolean }>) => emit('und-pressed-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
