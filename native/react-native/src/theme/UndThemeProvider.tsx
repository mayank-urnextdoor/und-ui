import { getTheme } from '@und-ui/tokens/react-native';
import type { UndThemeName } from '@und-ui/tokens/react-native';
import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { I18nManager, useColorScheme, useWindowDimensions } from 'react-native';

import { useSystemHighContrast } from '../a11y/useSystemHighContrast';
import { useSystemReduceMotion } from '../a11y/useSystemReduceMotion';
import { UndThemeContext } from './context';
import type { UndColorMode, UndThemeValue } from './context';

export interface UndThemeProviderProps {
  /** Theme name. Default `ujala`. `raat` is dark-only and ignores `mode`. */
  theme?: UndThemeName;
  /** `system` (default) follows `useColorScheme()`. */
  mode?: UndColorMode;
  /** Force the "contrast more" colours on or off. Default: follow the OS setting. */
  highContrast?: boolean;
  /** Force reduced motion on or off. Default: follow the OS setting. */
  reduceMotion?: boolean;
  /**
   * Cap for text scaling, passed to every UND text. Default: no cap. Use sparingly; capping
   * hurts people who need large text.
   */
  maxFontSizeMultiplier?: number;
  /** Layout direction. Default: `I18nManager.isRTL`. */
  direction?: 'ltr' | 'rtl';
  children?: ReactNode;
}

/**
 * Provides the UND theme to a subtree: one of the six themes, light or dark (or the OS
 * setting), the OS high-contrast, reduce-motion and font-scale settings, and the layout
 * direction. Nest providers to theme part of a screen differently.
 */
export function UndThemeProvider({
  theme = 'ujala',
  mode = 'system',
  highContrast,
  reduceMotion,
  maxFontSizeMultiplier,
  direction,
  children,
}: UndThemeProviderProps) {
  const osScheme = useColorScheme();
  const osHighContrast = useSystemHighContrast();
  const osReduceMotion = useSystemReduceMotion();
  const { fontScale } = useWindowDimensions();

  const scheme: 'light' | 'dark' =
    theme === 'raat' ? 'dark' : mode === 'system' ? (osScheme === 'dark' ? 'dark' : 'light') : mode;
  const contrast = highContrast ?? osHighContrast;
  const motionReduced = reduceMotion ?? osReduceMotion;
  const isRTL = direction ? direction === 'rtl' : I18nManager.isRTL;

  const tokens = useMemo(
    () => getTheme({ theme, scheme, highContrast: contrast }),
    [theme, scheme, contrast],
  );

  const value = useMemo<UndThemeValue>(
    () => ({
      name: theme,
      mode,
      scheme,
      dark: tokens.dark,
      highContrast: contrast,
      reduceMotion: motionReduced,
      reduceMotionForced: reduceMotion !== undefined,
      fontScale,
      maxFontSizeMultiplier,
      isRTL,
      tokens,
      colors: tokens.color,
    }),
    [
      theme,
      mode,
      scheme,
      tokens,
      contrast,
      motionReduced,
      reduceMotion,
      fontScale,
      maxFontSizeMultiplier,
      isRTL,
    ],
  );

  return <UndThemeContext.Provider value={value}>{children}</UndThemeContext.Provider>;
}
