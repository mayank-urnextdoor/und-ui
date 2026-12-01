import { useCallback, useMemo, useRef, useState } from 'react';

/**
 * Hover and keyboard-focus tracking for Pressable-based controls. Focus that follows a pointer
 * press does not show the ring (a `:focus-visible` approximation for react-native-web and
 * Android with a keyboard).
 */
export function useInteractionState() {
  const [hovered, setHovered] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const pointerDown = useRef(false);

  const onHoverIn = useCallback(() => setHovered(true), []);
  const onHoverOut = useCallback(() => setHovered(false), []);
  const onPressInPointer = useCallback(() => {
    pointerDown.current = true;
  }, []);
  const onPressOutPointer = useCallback(() => {
    pointerDown.current = false;
  }, []);
  const onFocus = useCallback(() => {
    if (!pointerDown.current) setFocusVisible(true);
  }, []);
  const onBlur = useCallback(() => setFocusVisible(false), []);

  return useMemo(
    () => ({
      hovered,
      focusVisible,
      onHoverIn,
      onHoverOut,
      onPressInPointer,
      onPressOutPointer,
      onFocus,
      onBlur,
    }),
    [
      hovered,
      focusVisible,
      onHoverIn,
      onHoverOut,
      onPressInPointer,
      onPressOutPointer,
      onFocus,
      onBlur,
    ],
  );
}
