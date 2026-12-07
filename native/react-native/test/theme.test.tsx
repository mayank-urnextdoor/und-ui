import { afterEach, describe, expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, Text } from 'react-native';
import * as RN from 'react-native';

import {
  UndThemeProvider,
  mixHex,
  resolveTone,
  themeNames,
  undSpring,
  undTones,
  useUndTheme,
} from '../src';
import type { UndThemeProviderProps, UndThemeValue } from '../src';

function Probe({ onTheme }: { onTheme: (t: UndThemeValue) => void }) {
  const t = useUndTheme();
  onTheme(t);
  return <Text>{`${t.name}:${t.scheme}`}</Text>;
}

async function themeFor(props: Omit<UndThemeProviderProps, 'children'>): Promise<UndThemeValue> {
  let seen: UndThemeValue | undefined;
  await render(
    <UndThemeProvider {...props}>
      <Probe onTheme={(t) => (seen = t)} />
    </UndThemeProvider>,
  );
  if (!seen) throw new Error('theme not provided');
  return seen;
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('UndThemeProvider', () => {
  test('ships all 14 UND themes', () => {
    expect([...themeNames].sort()).toEqual(
      [
        'butter',
        'chocolate',
        'gothic',
        'kesar',
        'matcha',
        'mitti',
        'nabh',
        'neem',
        'neutral',
        'raat',
        'stone',
        'sutra',
        'ujala',
        'y2k',
      ].sort(),
    );
  });

  test('defaults to Neutral and follows the OS colour scheme', async () => {
    jest.spyOn(RN, 'useColorScheme').mockReturnValue('dark');
    const t = await themeFor({});
    expect(t.name).toBe('neutral');
    expect(t.mode).toBe('system');
    expect(t.scheme).toBe('dark');
    expect(t.dark).toBe(true);
    expect(screen.getByText('neutral:dark')).toBeTruthy();
  });

  test('an explicit mode wins over the OS', async () => {
    jest.spyOn(RN, 'useColorScheme').mockReturnValue('dark');
    const t = await themeFor({ theme: 'neem', mode: 'light' });
    expect(t.scheme).toBe('light');
    expect(t.dark).toBe(false);
  });

  test('Raat and Gothic are dark-only', async () => {
    for (const theme of ['raat', 'gothic'] as const) {
      const t = await themeFor({ theme, mode: 'light' });
      expect(t.scheme).toBe('dark');
      expect(t.dark).toBe(true);
    }
  });

  test('Ujala stays selectable', async () => {
    const t = await themeFor({ theme: 'ujala', mode: 'light' });
    expect(t.name).toBe('ujala');
    expect(t.scheme).toBe('light');
  });

  test('every theme gives different light and dark canvases', async () => {
    for (const name of themeNames.filter((n) => n !== 'raat' && n !== 'gothic')) {
      const light = await themeFor({ theme: name, mode: 'light' });
      const dark = await themeFor({ theme: name, mode: 'dark' });
      expect(light.colors.bgCanvas).not.toBe(dark.colors.bgCanvas);
    }
  });

  test('themes change the accent and shape', async () => {
    const ujala = await themeFor({ theme: 'ujala', mode: 'light' });
    const kesar = await themeFor({ theme: 'kesar', mode: 'light' });
    const sutra = await themeFor({ theme: 'sutra', mode: 'light' });
    expect(ujala.colors.accentSolid).not.toBe(kesar.colors.accentSolid);
    expect(sutra.tokens.radius.md).toBeLessThan(ujala.tokens.radius.md ?? 0);
  });

  test('high contrast can be forced and changes the colours', async () => {
    const normal = await themeFor({ mode: 'light', highContrast: false });
    const more = await themeFor({ mode: 'light', highContrast: true });
    expect(more.highContrast).toBe(true);
    expect(more.colors.fgMuted).not.toBe(normal.colors.fgMuted);
  });

  test('reads the OS reduce-motion setting', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const t = await themeFor({});
    expect(t.reduceMotion).toBe(true);
    expect(t.reduceMotionForced).toBe(false);
  });

  test('reduce motion can be forced off', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const t = await themeFor({ reduceMotion: false });
    expect(t.reduceMotion).toBe(false);
    expect(t.reduceMotionForced).toBe(true);
  });

  test('exposes the font scale and an optional cap', async () => {
    const t = await themeFor({ maxFontSizeMultiplier: 2 });
    expect(t.fontScale).toBeGreaterThan(0);
    expect(t.maxFontSizeMultiplier).toBe(2);
  });

  test('direction can be forced to RTL', async () => {
    const t = await themeFor({ direction: 'rtl' });
    expect(t.isRTL).toBe(true);
  });

  test('useUndTheme works without a provider (Neutral light)', async () => {
    let seen: UndThemeValue | undefined;
    await render(<Probe onTheme={(t) => (seen = t)} />);
    expect(seen?.name).toBe('neutral');
    expect(seen?.scheme).toBe('light');
  });
});

describe('motion', () => {
  test('springs come from the tokens', async () => {
    const t = await themeFor({});
    const snappy = undSpring(t, 'snappy');
    expect(snappy.stiffness).toBeCloseTo(322.3, 1);
    expect(snappy.damping).toBeCloseTo(30.52, 1);
    expect(snappy.mass).toBe(1);
  });

  test('theme tempo changes the spring (Mitti is gentler)', async () => {
    const ujala = await themeFor({ theme: 'ujala' });
    const mitti = await themeFor({ theme: 'mitti' });
    expect(undSpring(mitti, 'snappy').stiffness).toBeLessThan(
      undSpring(ujala, 'snappy').stiffness ?? 0,
    );
  });
});

describe('tones and colour helpers', () => {
  test('every tone resolves to non-empty colours', async () => {
    const t = await themeFor({ mode: 'light' });
    for (const tone of undTones) {
      const c = resolveTone(t.colors, tone);
      for (const value of Object.values(c)) expect(value).toMatch(/^#[0-9a-f]{6,8}$/i);
    }
  });

  test('mixHex blends sRGB hex colours', () => {
    expect(mixHex('#000000', '#ffffff', 0)).toBe('#000000');
    expect(mixHex('#000000', '#ffffff', 1)).toBe('#ffffff');
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('#808080');
    expect(mixHex('not-a-colour', '#ffffff', 0.5)).toBe('not-a-colour');
  });
});
