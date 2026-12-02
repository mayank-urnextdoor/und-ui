// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { PropType } from 'vue';

const listener = <E extends Event>() => ({
  type: null as unknown as PropType<(event: E) => void>,
  default: undefined,
});

/**
 * Native DOM listeners (`@click`, `@focus`, `@keydown`, ...) typed as optional
 * props, so they type-check with `strictTemplates`. They are forwarded to the
 * element as ordinary listeners.
 */
export const nativeListenerProps = {
  onClick: listener<MouseEvent>(),
  onDblclick: listener<MouseEvent>(),
  onContextmenu: listener<MouseEvent>(),
  onMouseenter: listener<MouseEvent>(),
  onMouseleave: listener<MouseEvent>(),
  onPointerdown: listener<PointerEvent>(),
  onPointerup: listener<PointerEvent>(),
  onPointerenter: listener<PointerEvent>(),
  onPointerleave: listener<PointerEvent>(),
  onFocus: listener<FocusEvent>(),
  onBlur: listener<FocusEvent>(),
  onFocusin: listener<FocusEvent>(),
  onFocusout: listener<FocusEvent>(),
  onKeydown: listener<KeyboardEvent>(),
  onKeyup: listener<KeyboardEvent>(),
};
