import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

interface MediaQueryListLike {
  readonly matches: boolean;
  addEventListener?: (type: 'change', listener: (e: { matches: boolean }) => void) => void;
  removeEventListener?: (type: 'change', listener: (e: { matches: boolean }) => void) => void;
}

type MatchMedia = (query: string) => MediaQueryListLike;

function webMatchMedia(): MatchMedia | undefined {
  const g = globalThis as { matchMedia?: MatchMedia };
  return typeof g.matchMedia === 'function' ? g.matchMedia.bind(globalThis) : undefined;
}

/**
 * The OS "more contrast" setting, kept live.
 *
 * - iOS: Increase Contrast (`isDarkerSystemColorsEnabled`).
 * - Android: High contrast text (`isHighTextContrastEnabled`).
 * - Web: `prefers-contrast: more`.
 */
export function useSystemHighContrast(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let active = true;
    const set = (value: boolean) => {
      if (active) setEnabled(value);
    };

    if (Platform.OS === 'ios') {
      AccessibilityInfo.isDarkerSystemColorsEnabled()
        .then(set)
        .catch(() => undefined);
      const sub = AccessibilityInfo.addEventListener('darkerSystemColorsChanged', set);
      return () => {
        active = false;
        sub.remove();
      };
    }

    if (Platform.OS === 'android') {
      AccessibilityInfo.isHighTextContrastEnabled()
        .then(set)
        .catch(() => undefined);
      const sub = AccessibilityInfo.addEventListener('highTextContrastChanged', set);
      return () => {
        active = false;
        sub.remove();
      };
    }

    const matchMedia = webMatchMedia();
    if (!matchMedia) return undefined;
    const mql = matchMedia('(prefers-contrast: more)');
    set(mql.matches);
    const listener = (e: { matches: boolean }) => set(e.matches);
    mql.addEventListener?.('change', listener);
    return () => {
      active = false;
      mql.removeEventListener?.('change', listener);
    };
  }, []);

  return enabled;
}
