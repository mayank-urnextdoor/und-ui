/**
 * The UND UI scale seeds (report sections 1.5 and 7).
 *
 * Ten core scales (neutral + nine hues) plus five theme neutrals used by the
 * Kesar, Neem, Mitti, Raat and Sutra themes.
 */
import type { ScaleSpec } from './palette.js';

export const CORE_SCALES: readonly ScaleSpec[] = [
  {
    name: 'neutral',
    label: 'Neutral "Slate Dusk"',
    kind: 'neutral',
    hue: 275,
    cmax: 0.016,
    description: 'Brand-tinted neutral (hue 275).',
  },
  {
    name: 'indigo',
    label: 'UND Indigo',
    kind: 'chromatic',
    hue: 275.6,
    cmax: 0.24,
    seedL: 0.531,
    description: 'Brand accent, seed #504fec.',
  },
  {
    name: 'saffron',
    label: 'Saffron "Kesar"',
    kind: 'chromatic',
    hue: 55,
    cmax: 0.19,
    seedL: 0.72,
  },
  {
    name: 'green',
    label: 'Green "Neem"',
    kind: 'chromatic',
    hue: 152,
    cmax: 0.16,
    seedL: 0.53,
    description: 'Success.',
  },
  {
    name: 'amber',
    label: 'Amber "Haldi"',
    kind: 'chromatic',
    hue: 80,
    cmax: 0.17,
    seedL: 0.81,
    description: 'Warning.',
  },
  {
    name: 'red',
    label: 'Red "Sindoor"',
    kind: 'chromatic',
    hue: 25,
    cmax: 0.22,
    seedL: 0.575,
    description: 'Danger.',
  },
  {
    name: 'blue',
    label: 'Blue "Neel"',
    kind: 'chromatic',
    hue: 252,
    cmax: 0.19,
    seedL: 0.55,
    description: 'Info.',
  },
  { name: 'teal', label: 'Teal "Monsoon"', kind: 'chromatic', hue: 195, cmax: 0.13, seedL: 0.53 },
  {
    name: 'terracotta',
    label: 'Terracotta "Mitti"',
    kind: 'chromatic',
    hue: 38,
    cmax: 0.15,
    seedL: 0.56,
  },
  { name: 'pink', label: 'Pink "Gulabi"', kind: 'chromatic', hue: 350, cmax: 0.2, seedL: 0.58 },
];

/** Theme neutrals (report section 7). */
export const THEME_NEUTRALS: readonly ScaleSpec[] = [
  { name: 'warm', label: 'Warm neutral (Kesar)', kind: 'neutral', hue: 60, cmax: 0.01 },
  { name: 'sage', label: 'Sage neutral (Neem)', kind: 'neutral', hue: 150, cmax: 0.01 },
  {
    name: 'sand',
    label: 'Sand neutral (Mitti)',
    kind: 'neutral',
    hue: 70,
    cmax: 0.014,
    // Mitti's canvas is slightly cream in light mode (report section 7).
    stepOverrides: { light: { 1: { l: 0.985, c: 0.008, h: 80 } } },
  },
  {
    name: 'midnight',
    label: 'Deep midnight (Raat)',
    kind: 'neutral',
    hue: 270,
    cmax: 0.02,
    // Raat is dark-only: step 1 sits at L 0.13 with C 0.02 (report section 7).
    lightness: {
      dark: [0.13, 0.165, 0.205, 0.235, 0.265, 0.302, 0.36, 0.44, null, null, 0.8, 0.945],
    },
    chromaFactors: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.8, 0.6],
  },
  {
    name: 'gray',
    label: 'Pure neutral (Sutra)',
    kind: 'neutral',
    hue: 275,
    cmax: 0.002,
    chromaFactors: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
];

export const ALL_SCALES: readonly ScaleSpec[] = [...CORE_SCALES, ...THEME_NEUTRALS];

/** Status mapping (report 1.5). */
export const STATUS_SCALES = {
  success: 'green',
  warning: 'amber',
  danger: 'red',
  info: 'blue',
} as const;
