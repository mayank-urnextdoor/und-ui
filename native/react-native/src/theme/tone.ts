import type { UndColorRoles } from '@und-ui/tokens/react-native';

import { mixHex } from './color';

/** Colour intent shared by buttons and badges. */
export type UndTone = 'neutral' | 'primary' | 'danger' | 'success' | 'warning' | 'info';

export const undTones: readonly UndTone[] = [
  'neutral',
  'primary',
  'danger',
  'success',
  'warning',
  'info',
];

/** The semantic colour roles for one tone, resolved from the theme colours. */
export interface UndToneColors {
  /** Solid fill (step 9). */
  readonly solid: string;
  /** Solid fill when hovered or pressed (step 10). */
  readonly solidHover: string;
  /** Text and icons on `solid`. */
  readonly onSolid: string;
  /** Subtle fill (step 3). */
  readonly bg: string;
  /** Subtle fill when hovered (step 4). */
  readonly bgHover: string;
  /** Subtle fill when pressed (step 5). */
  readonly bgActive: string;
  /** Outline (step 7). */
  readonly border: string;
  /** Text and icons on transparent or subtle backgrounds (step 11). */
  readonly fg: string;
}

type StatusKey = 'Danger' | 'Success' | 'Warning' | 'Info';

const statusKey: Record<Exclude<UndTone, 'neutral' | 'primary'>, StatusKey> = {
  danger: 'Danger',
  success: 'Success',
  warning: 'Warning',
  info: 'Info',
};

/** Resolves `tone` against a theme's colour roles. */
export function resolveTone(c: UndColorRoles, tone: UndTone): UndToneColors {
  switch (tone) {
    case 'neutral':
      return {
        solid: c.bgInverse,
        solidHover: mixHex(c.bgInverse, c.fgInverse, 0.14),
        onSolid: c.fgInverse,
        bg: c.bgMuted,
        bgHover: c.bgMutedHover,
        bgActive: c.bgMutedActive,
        border: c.borderDefault,
        fg: c.fgDefault,
      };
    case 'primary':
      return {
        solid: c.accentSolid,
        solidHover: c.accentSolidHover,
        onSolid: c.fgOnAccent,
        bg: c.accentBg,
        bgHover: c.accentBgHover,
        bgActive: c.accentBgActive,
        border: c.accentBorder,
        fg: c.accentFg,
      };
    default: {
      const k = statusKey[tone];
      const bgHover = c[`status${k}BgHover`];
      const border = c[`status${k}Border`];
      return {
        solid: c[`status${k}Solid`],
        solidHover: c[`status${k}SolidHover`],
        onSolid: c[`status${k}OnSolid`],
        bg: c[`status${k}Bg`],
        bgHover,
        bgActive: mixHex(bgHover, border, 0.35),
        border,
        fg: c[`status${k}Fg`],
      };
    }
  }
}
