import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

/**
 * The OS "reduce motion" setting, kept live.
 *
 * Reanimated's `useReducedMotion()` gives a synchronous first value (so the first frame is
 * already right), and `AccessibilityInfo` keeps it current when the user changes the setting.
 * On the web, react-native-web answers from `prefers-reduced-motion`.
 */
export function useSystemReduceMotion(): boolean {
  const initial = useReducedMotion();
  const [enabled, setEnabled] = useState<boolean>(initial);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (active) setEnabled(value);
      })
      .catch(() => undefined);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (value) => {
      setEnabled(value);
    });
    return () => {
      active = false;
      sub.remove();
    };
  }, []);

  return enabled;
}
