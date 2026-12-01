/**
 * The six UND UI themes (report section 7).
 *
 * A theme is a small seed object; the generator turns it into a DTCG override
 * file (tokens/themes/<name>.tokens.json). Theme overrides are deliberately
 * mode- and contrast-independent (they point at scale aliases, which the mode
 * sources resolve), so one resolver order works for every combination:
 *   base -> mode -> theme -> contrast -> density -> transparency -> motion.
 * Raat is dark-only: its theme context pulls in the dark mode sources itself.
 */

export type ThemeName = 'ujala' | 'kesar' | 'neem' | 'mitti' | 'raat' | 'sutra';
export type Character = 'crisp' | 'standard' | 'expressive';
export type Glass = 'chrome' | 'on' | 'off';

export interface ThemeDefinition {
  name: ThemeName;
  label: string;
  personality: string;
  /** Scale used for accent steps 1-12 (`scale.accent.*`). */
  accent: string;
  /** Scale used for neutral steps 1-12 (`scale.neutral.*`). */
  neutral: string;
  /** Scale used for accent text and links (`scale.accent-text.*`). Defaults to `accent`. */
  accentText?: string;
  modes: readonly ('light' | 'dark')[];
  radiusFactor: number;
  tempo: number;
  character: Character;
  density: 'comfortable' | 'compact';
  glass: Glass;
  typeface: { body: string; heading: string; display: string; code: string };
  /** Focus ring source. Default `accent` (accent step 11). */
  focus?: 'accent' | 'neutral';
  /** Extra semantic overrides (values are references). */
  overrides?: Record<string, string>;
}

const INTER = {
  body: '{font.sans}',
  heading: '{font.sans}',
  display: '{font.display}',
  code: '{font.mono}',
};

export const THEMES: readonly ThemeDefinition[] = [
  {
    name: 'ujala',
    label: 'Ujala',
    personality: 'Default. Confident, friendly, modern civic. The UND brand.',
    accent: 'indigo',
    neutral: 'neutral',
    modes: ['light', 'dark'],
    radiusFactor: 1,
    tempo: 1,
    character: 'standard',
    density: 'comfortable',
    glass: 'chrome',
    typeface: INTER,
  },
  {
    name: 'kesar',
    label: 'Kesar',
    personality: 'Festive, warm, celebratory: events, festivals, community drives.',
    accent: 'saffron',
    neutral: 'warm',
    modes: ['light', 'dark'],
    radiusFactor: 1.25,
    tempo: 1,
    character: 'expressive',
    density: 'comfortable',
    glass: 'on',
    typeface: {
      body: '{font.sans}',
      heading: '{font.anek}',
      display: '{font.anek}',
      code: '{font.mono}',
    },
    // Saffron step 9 is below 3:1 on light surfaces, so the ring is neutral-12 (report 6.1).
    focus: 'neutral',
  },
  {
    name: 'neem',
    label: 'Neem',
    personality: 'Calm, trustworthy, grounded: civic, health, education.',
    accent: 'green',
    neutral: 'sage',
    modes: ['light', 'dark'],
    radiusFactor: 1,
    tempo: 1,
    character: 'crisp',
    density: 'comfortable',
    glass: 'off',
    typeface: INTER,
  },
  {
    name: 'mitti',
    label: 'Mitti',
    personality: 'Editorial, tactile, handmade: long reads, local stories, marketplace.',
    accent: 'terracotta',
    neutral: 'sand',
    modes: ['light', 'dark'],
    radiusFactor: 1.5,
    tempo: 1.15,
    character: 'standard',
    density: 'comfortable',
    glass: 'off',
    typeface: {
      body: '{font.sans}',
      heading: '{font.serif}',
      display: '{font.serif}',
      code: '{font.mono}',
    },
  },
  {
    name: 'raat',
    label: 'Raat',
    personality: 'Immersive, cinematic, premium: media, live events. Dark-only.',
    accent: 'indigo',
    neutral: 'midnight',
    modes: ['dark'],
    radiusFactor: 1.25,
    tempo: 1,
    character: 'expressive',
    density: 'comfortable',
    glass: 'on',
    typeface: INTER,
  },
  {
    name: 'sutra',
    label: 'Sutra',
    personality: 'Precise, monochrome, enterprise: admin, dashboards, developer tools.',
    accent: 'gray',
    neutral: 'gray',
    accentText: 'blue',
    modes: ['light', 'dark'],
    radiusFactor: 0.5,
    tempo: 0.85,
    character: 'crisp',
    density: 'compact',
    glass: 'off',
    typeface: {
      body: '{font.geist}',
      heading: '{font.geist}',
      display: '{font.geist}',
      code: '{font.mono}',
    },
    focus: 'neutral',
    overrides: {
      // Neutral-12 solid: black buttons in light mode, white in dark mode. The solid
      // band of the accent scale (9, 10, their alpha twins and the on-solid contrast)
      // is repointed, so accent.solid, fg.on-accent and scale.accent.contrast agree.
      'scale.accent.9': '{color.gray.12}',
      'scale.accent.10': '{color.gray.11}',
      'scale.accent.a9': '{color.gray.a12}',
      'scale.accent.a10': '{color.gray.a11}',
      'scale.accent.contrast': '{color.gray.1}',
      // v0 component bridge: black/white tone instead of grey step 11.
      'color.accent': '{scale.neutral.12}',
    },
  },
];

export const DEFAULT_THEME: ThemeName = 'ujala';

export function themeByName(name: ThemeName): ThemeDefinition {
  const t = THEMES.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown theme ${name}`);
  return t;
}
