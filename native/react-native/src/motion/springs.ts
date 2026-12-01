import { ReduceMotion, withSpring } from 'react-native-reanimated';
import type { WithSpringConfig } from 'react-native-reanimated';

import type { UndThemeValue } from '../theme/context';

/** UND spring presets (design language 4.4). Core UI never goes past `snappy`. */
export type UndSpringName = 'snap' | 'smooth' | 'snappy' | 'gentle' | 'bouncy' | 'expressive';

/**
 * A Reanimated spring config for a UND preset. Stiffness and damping come from the theme
 * tokens (theme tempo already applied). Reduce motion follows the OS
 * (`ReduceMotion.System`) unless the provider forced it on or off.
 */
export function undSpring(theme: UndThemeValue, name: UndSpringName): WithSpringConfig {
  const s = theme.tokens.motion.spring[name] ?? theme.tokens.motion.spring.smooth;
  return {
    stiffness: s?.stiffness ?? 246.7,
    damping: s?.damping ?? 31.42,
    mass: s?.mass ?? 1,
    reduceMotion: theme.reduceMotionForced
      ? theme.reduceMotion
        ? ReduceMotion.Always
        : ReduceMotion.Never
      : ReduceMotion.System,
  };
}

/**
 * Animates to `target` with a UND spring, or returns `target` itself (an instant change) when
 * reduced motion is in effect. Use it when assigning a shared value from the JS thread.
 */
export function undAnimate(theme: UndThemeValue, target: number, name: UndSpringName): number {
  if (theme.reduceMotion) return target;
  return withSpring(target, undSpring(theme, name));
}
