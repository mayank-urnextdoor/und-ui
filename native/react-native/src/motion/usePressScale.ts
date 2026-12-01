import { useCallback, useMemo } from 'react';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import type { UndThemeValue } from '../theme/context';
import { undSpring } from './springs';

/**
 * Press feedback from design language 4.5: scale down with `spring.snap` on press-in and back
 * with `spring.snappy` on release. Under reduced motion there is no scale at all. The action
 * never waits for the animation.
 */
export function usePressScale(theme: UndThemeValue, pressedScale: number) {
  const scale = useSharedValue(1);
  const reduce = theme.reduceMotion;
  const inCfg = useMemo(() => undSpring(theme, 'snap'), [theme]);
  const outCfg = useMemo(() => undSpring(theme, 'snappy'), [theme]);

  const onPressIn = useCallback(() => {
    if (reduce) return;
    scale.value = withSpring(pressedScale, inCfg);
  }, [reduce, scale, pressedScale, inCfg]);

  const onPressOut = useCallback(() => {
    if (reduce) {
      scale.value = 1;
      return;
    }
    scale.value = withSpring(1, outCfg);
  }, [reduce, scale, outCfg]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return { animatedStyle, onPressIn, onPressOut };
}
