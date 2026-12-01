import type { UndColorRoles, UndTextStyle } from '@und-ui/tokens/react-native';
import { Children, useMemo } from 'react';
import type { ComponentRef, ReactNode, Ref } from 'react';
import { Platform, Text as RNText } from 'react-native';
import type { TextProps, TextStyle } from 'react-native';

import { useUndTheme } from '../theme/context';

/** The UND type ramp. */
export type UndTextVariant =
  | 'display2xl'
  | 'displayXl'
  | 'displayLg'
  | 'headingXl'
  | 'headingLg'
  | 'headingMd'
  | 'headingSm'
  | 'bodyLg'
  | 'bodyMd'
  | 'bodySm'
  | 'labelMd'
  | 'labelSm'
  | 'caption'
  | 'code';

/** Text colour roles. */
export type UndTextTone =
  | 'default'
  | 'muted'
  | 'subtle'
  | 'accent'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info'
  | 'disabled'
  | 'onAccent';

/** Script hint. `auto` detects Indic scripts in string children. */
export type UndScript = 'auto' | 'latin' | 'indic';

export interface UndTextProps extends TextProps {
  /** Type ramp step. Default `bodyMd`. */
  variant?: UndTextVariant;
  /** Colour role. Default `default`. */
  tone?: UndTextTone;
  /** Indic scripts get taller line heights and no tracking. Default `auto`. */
  script?: UndScript;
  /** Marks the text as a heading (role `header`; `aria-level` on the web). */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
  ref?: Ref<ComponentRef<typeof RNText>>;
}

// Devanagari, Bengali, Gurmukhi, Gujarati, Odia, Tamil, Telugu, Kannada, Malayalam, Sinhala.
const INDIC = /[ऀ-෿]/;

/** True when the string contains an Indic script character. */
export function hasIndicScript(text: string): boolean {
  return INDIC.test(text);
}

function childrenText(children: ReactNode): string {
  let out = '';
  Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') out += String(child);
  });
  return out;
}

const toneColor: Record<UndTextTone, keyof UndColorRoles> = {
  default: 'fgDefault',
  muted: 'fgMuted',
  subtle: 'fgSubtle',
  accent: 'accentFg',
  danger: 'statusDangerFg',
  success: 'statusSuccessFg',
  warning: 'statusWarningFg',
  info: 'statusInfoFg',
  disabled: 'fgDisabled',
  onAccent: 'fgOnAccent',
};

type FontWeight = NonNullable<TextStyle['fontWeight']>;

/** Token weights (for example `650`) rounded to the nearest weight every platform supports. */
export function toFontWeight(weight: string): FontWeight {
  const n = Number(weight);
  if (!Number.isFinite(n)) return 'normal';
  const rounded = Math.min(900, Math.max(100, Math.round(n / 100) * 100));
  return String(rounded) as FontWeight;
}

/** Resolves a type ramp step into a React Native text style. */
export function textStyleFor(
  style: UndTextStyle | undefined,
  indic: boolean,
  mono?: string,
): TextStyle {
  if (!style) return {};
  return {
    fontSize: style.fontSize,
    lineHeight: indic ? style.lineHeightIndic : style.lineHeight,
    fontWeight: toFontWeight(style.fontWeight),
    letterSpacing: indic ? 0 : style.letterSpacing,
    ...(mono ? { fontFamily: mono } : null),
  };
}

/**
 * Text on the UND type ramp. It scales with the OS font size (no cap unless the provider sets
 * `maxFontSizeMultiplier`), uses start alignment so it follows RTL, and gives Indic scripts
 * their own line height.
 */
export function UndText({
  ref,
  variant = 'bodyMd',
  tone = 'default',
  script = 'auto',
  headingLevel,
  style,
  children,
  maxFontSizeMultiplier,
  ...rest
}: UndTextProps) {
  const theme = useUndTheme();
  const indic = script === 'indic' || (script === 'auto' && hasIndicScript(childrenText(children)));
  const base = useMemo(
    () =>
      textStyleFor(
        theme.tokens.typography[variant],
        indic,
        variant === 'code' ? theme.tokens.fontFamily.mono : undefined,
      ),
    [theme.tokens, variant, indic],
  );

  const headingProps =
    headingLevel !== undefined
      ? ({
          accessibilityRole: 'header',
          ...(Platform.OS === 'web' ? { 'aria-level': headingLevel } : null),
        } as Partial<TextProps>)
      : null;

  return (
    <RNText
      ref={ref}
      maxFontSizeMultiplier={maxFontSizeMultiplier ?? theme.maxFontSizeMultiplier}
      {...headingProps}
      {...rest}
      style={[base, { color: theme.colors[toneColor[tone]], textAlign: 'auto' }, style]}
    >
      {children}
    </RNText>
  );
}
