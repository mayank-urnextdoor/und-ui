/**
 * The UND UI themes: the default (Neutral, the look of the Astryx docs), Nabh
 * (the Astryx bare defaults), the six original themes (report section 7) and
 * the other ported themes (Stone, Butter, Chocolate, Gothic, Matcha, Y2K).
 *
 * A theme is a small seed object; the generator turns it into a DTCG override
 * file (tokens/themes/<name>.tokens.json). Theme overrides are deliberately
 * mode- and contrast-independent (they point at scale aliases, which the mode
 * sources resolve), so one resolver order works for every combination:
 *   base -> mode -> theme -> palette -> contrast -> density -> transparency -> motion.
 * Raat and Gothic are dark-only: their theme context pulls in the dark mode sources itself.
 *
 * Palette themes (Neutral, Nabh and the other ported themes) also carry literal light and dark
 * colours, shadows and the like. Those live in tokens/palettes/<name>.<mode>.tokens.json
 * and are selected by the `palette` modifier, whose input is derived from theme and mode.
 */

export type ThemeName =
  | 'nabh'
  | 'ujala'
  | 'kesar'
  | 'neem'
  | 'mitti'
  | 'raat'
  | 'sutra'
  | 'neutral'
  | 'stone'
  | 'butter'
  | 'chocolate'
  | 'gothic'
  | 'matcha'
  | 'y2k';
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
  /** References (`{font.sans}`) or literal font stacks. */
  typeface: Record<'body' | 'heading' | 'display' | 'code', string | readonly string[]>;
  /** Focus ring source. Default `accent` (accent step 11). */
  focus?: 'accent' | 'neutral';
  /** Extra semantic overrides (values are references). */
  overrides?: Record<string, string>;
  /**
   * Key of a ported source palette in src/themes/ported.ts. A palette theme gets
   * literal light and dark values for its colour roles, shadows, radii, type
   * scale and durations (see src/themes/ported-map.ts).
   */
  palette?: string;
  /** Web fonts the theme needs: `@und-ui/fonts/themes/<name>.css` loads exactly these families. */
  fonts?: readonly string[];
}

const INTER = {
  body: '{font.sans}',
  heading: '{font.sans}',
  display: '{font.display}',
  code: '{font.mono}',
};

/** Indic and system fallbacks appended to every ported stack, so Hindi and the other Indic scripts keep a good face. */
const INDIC_SANS = ['Noto Sans Devanagari', 'Noto Sans', 'Nirmala UI', 'Kohinoor Devanagari'];
const SYSTEM_SANS = [
  '-apple-system',
  'BlinkMacSystemFont',
  'Segoe UI',
  'Roboto',
  'Helvetica',
  'Arial',
  ...INDIC_SANS,
  'sans-serif',
];
const SERIF = [
  'Georgia',
  'Times New Roman',
  'Times',
  'Noto Serif Devanagari',
  'Nirmala UI',
  'serif',
];
/** Families that @und-ui/fonts ships with a metric-matched local() fallback face. */
const WITH_FALLBACK = new Set(['Figtree', 'Outfit', 'Albert Sans', 'Fustat', 'DM Sans', 'Poppins']);
const sans = (...families: string[]): string[] => [
  ...families.flatMap((f) => (WITH_FALLBACK.has(f) ? [f, `${f} Fallback`] : [f])),
  ...SYSTEM_SANS,
];
const JETBRAINS = [
  'JetBrains Mono',
  'JetBrains Mono Fallback',
  'SF Mono',
  'Monaco',
  'Consolas',
  'monospace',
];

type PortedSeed = Pick<ThemeDefinition, 'name' | 'label' | 'personality' | 'accent' | 'neutral'> &
  Partial<ThemeDefinition>;

/** A palette theme: literal per-mode colours, ported radii, type scale and motion, no glass. */
function ported(def: PortedSeed): ThemeDefinition {
  return {
    modes: ['light', 'dark'],
    radiusFactor: 1,
    tempo: 1,
    character: 'standard',
    density: 'comfortable',
    glass: 'off',
    typeface: { body: SYSTEM_SANS, heading: SYSTEM_SANS, display: SYSTEM_SANS, code: JETBRAINS },
    palette: def.name,
    ...def,
  };
}

export const THEMES: readonly ThemeDefinition[] = [
  ported({
    name: 'nabh',
    label: 'Nabh',
    personality:
      'Clear sky blue on cool greys, system fonts and crisp radii: calm and familiar on every platform.',
    accent: 'blue',
    neutral: 'neutral',
    palette: 'default',
    typeface: {
      body: SYSTEM_SANS,
      heading: SYSTEM_SANS,
      display: SYSTEM_SANS,
      code: ['SF Mono', 'Monaco', 'Consolas', 'monospace'],
    },
  }),
  {
    name: 'ujala',
    label: 'Ujala',
    personality:
      'Confident, friendly, modern civic: the UND brand indigo (the default theme before 0.3).',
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
  ported({
    name: 'neutral',
    label: 'Neutral',
    personality:
      'Default. Restrained greys, a near-black accent and Figtree. Minimal and quiet, so the content stays the focus.',
    accent: 'gray',
    neutral: 'gray',
    typeface: {
      body: sans('Figtree'),
      heading: sans('Figtree'),
      display: sans('Figtree'),
      code: [
        'ui-monospace',
        'SF Mono',
        'Monaco',
        'Consolas',
        'Liberation Mono',
        'Courier New',
        'monospace',
      ],
    },
    fonts: ['figtree'],
  }),
  ported({
    name: 'stone',
    label: 'Stone',
    personality:
      'Warm stone and slate, earthy and understated, with just enough character to feel handcrafted.',
    accent: 'neutral',
    neutral: 'neutral',
    typeface: {
      body: sans('Figtree'),
      heading: sans('Montserrat', 'Figtree'),
      display: sans('Montserrat', 'Figtree'),
      code: JETBRAINS,
    },
    fonts: ['figtree', 'montserrat', 'jetbrains-mono'],
  }),
  ported({
    name: 'butter',
    label: 'Butter',
    personality:
      'Warm, creamy yellows with a friendly blue accent. Playful enough for consumer surfaces, soft enough to stay readable.',
    accent: 'blue',
    neutral: 'warm',
    typeface: {
      body: sans('Outfit'),
      heading: sans('Outfit'),
      display: ['Sarina', 'Brush Script MT', 'Snell Roundhand', ...INDIC_SANS, 'cursive'],
      code: JETBRAINS,
    },
    fonts: ['outfit', 'sarina', 'jetbrains-mono'],
  }),
  ported({
    name: 'chocolate',
    label: 'Chocolate',
    personality:
      'Rich browns with Fraunces headings and Albert Sans body: warm, editorial and tactile.',
    accent: 'terracotta',
    neutral: 'sand',
    typeface: {
      body: sans('Albert Sans'),
      heading: ['Fraunces', ...SERIF],
      display: ['Fraunces', ...SERIF],
      code: JETBRAINS,
    },
    fonts: ['albert-sans', 'fraunces', 'jetbrains-mono'],
  }),
  ported({
    name: 'gothic',
    label: 'Gothic',
    personality:
      'Deep blue-greys and a blackletter display face. Dramatic and editorial, for surfaces that want to be remembered. Dark-only.',
    accent: 'gray',
    neutral: 'midnight',
    modes: ['dark'],
    typeface: {
      body: sans('Fustat'),
      heading: sans('Fustat'),
      display: ['Manufacturing Consent', 'UnifrakturMaguntia', 'Old English Text MT', ...SERIF],
      code: JETBRAINS,
    },
    fonts: ['fustat', 'manufacturing-consent', 'jetbrains-mono'],
  }),
  ported({
    name: 'matcha',
    label: 'Matcha',
    personality:
      'Earthy greens with a calm, organic feel and roomy spacing. Grounded, for wellness or content-first apps.',
    accent: 'green',
    neutral: 'sage',
    typeface: {
      body: sans('DM Sans'),
      heading: ['Playwrite US Trad', ...SERIF],
      display: ['Playwrite US Trad', ...SERIF],
      code: JETBRAINS,
    },
    fonts: ['dm-sans', 'playwrite-us-trad', 'jetbrains-mono'],
  }),
  ported({
    name: 'y2k',
    label: 'Y2K',
    personality:
      'Periwinkle, hot pink and lime with square corners and Poppins. Bubbly, playful and unmistakably retro.',
    accent: 'pink',
    neutral: 'neutral',
    typeface: {
      body: sans('Poppins'),
      heading: sans('Poppins'),
      display: ['Crimson Text', ...SERIF],
      code: JETBRAINS,
    },
    fonts: ['poppins', 'crimson-text', 'jetbrains-mono'],
  }),
];

/** Un-themed pages get this theme. */
export const DEFAULT_THEME: ThemeName = 'neutral';

export function themeByName(name: ThemeName): ThemeDefinition {
  const t = THEMES.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown theme ${name}`);
  return t;
}
