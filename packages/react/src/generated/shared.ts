'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { useCallback, useLayoutEffect, useRef, type Ref, type RefCallback } from 'react';

/**
 * A DOM event whose `currentTarget` is the UND UI element the handler is on,
 * so `event.currentTarget.value` needs no cast.
 */
export type UndEvent<E extends Event, T extends EventTarget> = E & { currentTarget: T };

function assignRef<T>(ref: Ref<T> | undefined, value: T): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(value);
    return typeof cleanup === 'function' ? cleanup : () => ref(null);
  }
  if (ref) {
    ref.current = value;
    return () => {
      ref.current = null;
    };
  }
  return () => {};
}

/**
 * @internal Makes `prop` controlled, like `value` on a React `<input>`: after
 * the handler of a user change has run (`settle`) and after every render, the
 * element is put back to the latest `value` prop when they differ. A handler
 * that rejects the change (does not update state) therefore leaves the element
 * showing the state. `undefined` leaves the element uncontrolled.
 */
export function useControlledProp<E extends HTMLElement, K extends keyof E>(
  prop: K,
  value: E[K] | undefined,
  ref: Ref<E> | undefined,
): { ref: RefCallback<E>; settle: () => void } {
  const latest = useRef(value);
  const node = useRef<E | null>(null);
  const restore = useCallback((): void => {
    const el = node.current;
    const current = latest.current;
    if (el && current !== undefined && el[prop] !== current) el[prop] = current;
  }, [prop]);
  useLayoutEffect(() => {
    latest.current = value;
    restore();
  });
  const refCallback = useCallback(
    (el: E | null) => {
      if (!el) return;
      node.current = el;
      const release = assignRef(ref, el);
      return () => {
        node.current = null;
        release();
      };
    },
    [ref],
  );
  // Called after the user's handler: React flushes the state updates of a
  // discrete event in a microtask the handler queued, so this one runs after
  // that render has committed.
  const settle = useCallback((): void => queueMicrotask(restore), [restore]);
  return { ref: refCallback, settle };
}
