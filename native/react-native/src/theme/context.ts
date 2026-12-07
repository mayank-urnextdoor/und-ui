import { getTheme } from '@und-ui/tokens/react-native';
import type { UndColorRoles, UndRNTheme, UndThemeName } from '@und-ui/tokens/react-native';
import { createContext, useContext } from 'react';
import { I18nManager } from 'react-native';

/** Light, dark, or follow the OS (`system`, the default). */
export type UndColorMode = 'light' | 'dark' | 'system';

/** The resolved UND theme for a subtree. Read it with `useUndTheme()`. */
export interface UndThemeValue {
  /** Theme name: neutral (default), nabh, ujala, kesar, neem, mitti, raat (dark-only), sutra, stone, butter, chocolate, gothic (dark-only), matcha or y2k. */
  readonly name: UndThemeName;
  /** The mode that was asked for. */
  readonly mode: UndColorMode;
  /** The scheme in effect after `system` and the dark-only rule (Raat, Gothic) are applied. */
  readonly scheme: 'light' | 'dark';
  /** True when `scheme` is dark. */
  readonly dark: boolean;
  /** The "contrast more" colours are in effect. */
  readonly highContrast: boolean;
  /** Reduced motion is in effect: no scale, value changes are instant. */
  readonly reduceMotion: boolean;
  /**
   * True when reduce motion was forced by a prop instead of read from the OS. Animations then
   * use `ReduceMotion.Always` / `Never` instead of `ReduceMotion.System`.
   */
  readonly reduceMotionForced: boolean;
  /** The OS font scale (1 = default). Text scales with it; nothing is clamped by default. */
  readonly fontScale: number;
  /** Optional cap passed to every UND text (`undefined` = no cap). */
  readonly maxFontSizeMultiplier: number | undefined;
  /** Right-to-left layout. */
  readonly isRTL: boolean;
  /** Every resolved token for this theme, scheme, contrast and OS. */
  readonly tokens: UndRNTheme;
  /** Shortcut for `tokens.color`. */
  readonly colors: UndColorRoles;
}

let fallback: UndThemeValue | undefined;

/** The value used when no `UndThemeProvider` is mounted: Neutral, light, OS defaults. */
export function defaultThemeValue(): UndThemeValue {
  if (!fallback) {
    const tokens = getTheme({ theme: 'neutral', scheme: 'light', highContrast: false });
    fallback = {
      name: 'neutral',
      mode: 'light',
      scheme: 'light',
      dark: false,
      highContrast: false,
      reduceMotion: false,
      reduceMotionForced: false,
      fontScale: 1,
      maxFontSizeMultiplier: undefined,
      isRTL: I18nManager.isRTL,
      tokens,
      colors: tokens.color,
    };
  }
  return fallback;
}

export const UndThemeContext = createContext<UndThemeValue | null>(null);

/** The nearest UND theme, or the Neutral light default when there is no provider. */
export function useUndTheme(): UndThemeValue {
  return useContext(UndThemeContext) ?? defaultThemeValue();
}
