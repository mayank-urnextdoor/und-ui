import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { AccessibilityInfo, ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import type { PressableProps, StyleProp, TextStyle, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { hitSlopFor } from '../a11y/target';
import { usePressScale } from '../motion/usePressScale';
import { useUndTheme } from '../theme/context';
import type { UndThemeValue } from '../theme/context';
import { resolveTone } from '../theme/tone';
import type { UndTone } from '../theme/tone';
import { FocusRing } from './FocusRing';
import { UndText } from './Text';
import type { UndTextVariant } from './Text';
import { useInteractionState } from './useInteractionState';

export type UndButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'link';
export type UndButtonSize = 'sm' | 'md' | 'lg';

export interface UndButtonProps extends Omit<PressableProps, 'children' | 'style' | 'disabled'> {
  /**
   * The label. Strings and numbers get the UND label style and the right colour. Any other
   * node is rendered as is; read colours with `buttonColors()` if you need them.
   */
  children?: ReactNode;
  /** Default `solid`. */
  variant?: UndButtonVariant;
  /** Default `primary`. */
  tone?: UndTone;
  /** Default `md`. */
  size?: UndButtonSize;
  /** Not interactive and announced as disabled. Uses disabled colours, never opacity. */
  disabled?: boolean;
  /** Shows a spinner, keeps the label width and focus, ignores presses and reports `busy`. */
  loading?: boolean;
  /** Announced when `loading` turns on, for example "Saving". */
  loadingLabel?: string;
  /** Icon before the label (start side, so it mirrors in RTL). */
  startIcon?: ReactNode;
  /** Icon after the label. */
  endIcon?: ReactNode;
  /** Stretch to the container width. */
  fullWidth?: boolean;
  /** Style for the outer (hit target) box. */
  style?: StyleProp<ViewStyle>;
}

interface SizeMetrics {
  height: number;
  paddingX: number;
  gap: number;
  text: UndTextVariant;
}

function sizeMetrics(theme: UndThemeValue, size: UndButtonSize): SizeMetrics {
  const { control, spacing } = theme.tokens;
  switch (size) {
    case 'sm':
      return {
        height: control.sm ?? 32,
        paddingX: spacing.s3 ?? 12,
        gap: spacing.s1p5 ?? 6,
        text: 'labelMd',
      };
    case 'lg':
      return {
        height: control.lg ?? 48,
        paddingX: spacing.s5 ?? 20,
        gap: spacing.s2 ?? 8,
        text: 'bodyLg',
      };
    default:
      return {
        height: control.md ?? 40,
        paddingX: spacing.s4 ?? 16,
        gap: spacing.s2 ?? 8,
        text: 'bodyMd',
      };
  }
}

/** Resolved colours for one button state. */
export interface UndButtonColors {
  background: string;
  foreground: string;
  border: string;
}

const TRANSPARENT = 'transparent';

/** Container, label and border colours for one button state (design language 6.2). */
export function buttonColors(
  theme: UndThemeValue,
  variant: UndButtonVariant,
  tone: UndTone,
  state: { pressed: boolean; hovered: boolean; disabled: boolean },
): UndButtonColors {
  const c = theme.colors;
  const t = resolveTone(c, tone);

  if (state.disabled) {
    switch (variant) {
      case 'solid':
      case 'soft':
        return { background: c.bgMuted, foreground: c.fgDisabled, border: TRANSPARENT };
      case 'outline':
        return { background: TRANSPARENT, foreground: c.fgDisabled, border: c.borderSubtle };
      default:
        return { background: TRANSPARENT, foreground: c.fgDisabled, border: TRANSPARENT };
    }
  }

  switch (variant) {
    case 'solid':
      return {
        background: state.pressed || state.hovered ? t.solidHover : t.solid,
        foreground: t.onSolid,
        border: TRANSPARENT,
      };
    case 'soft':
      return {
        background: state.pressed ? t.bgActive : state.hovered ? t.bgHover : t.bg,
        foreground: t.fg,
        border: TRANSPARENT,
      };
    case 'outline':
      return {
        background: state.pressed ? t.bgActive : state.hovered ? t.bg : TRANSPARENT,
        foreground: t.fg,
        border: t.border,
      };
    case 'ghost':
      return {
        background: state.pressed ? t.bgActive : state.hovered ? t.bgHover : TRANSPARENT,
        foreground: t.fg,
        border: TRANSPARENT,
      };
    case 'link':
      return { background: TRANSPARENT, foreground: t.fg, border: TRANSPARENT };
  }
}

/**
 * The UND button, on `Pressable`. The hit target is at least 44 pt on iOS and 48 dp on Android
 * (the token `minTarget`), even for `sm`. Press feedback is a spring scale that is removed under
 * reduced motion.
 */
export function UndButton({
  children,
  variant = 'solid',
  tone = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  loadingLabel,
  startIcon,
  endIcon,
  fullWidth = false,
  style,
  onPress,
  onPressIn,
  onPressOut,
  onHoverIn,
  onHoverOut,
  onFocus,
  onBlur,
  accessibilityState,
  ...rest
}: UndButtonProps) {
  const theme = useUndTheme();
  const interaction = useInteractionState();
  const press = usePressScale(theme, 0.97);
  const m = sizeMetrics(theme, size);
  const isLink = variant === 'link';
  const radius = theme.tokens.radius.md ?? 6;
  const minTarget = theme.tokens.minTarget;
  const inert = loading || disabled;

  useEffect(() => {
    if (loading && loadingLabel) AccessibilityInfo.announceForAccessibility(loadingLabel);
  }, [loading, loadingLabel]);

  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      accessibilityState={{ ...accessibilityState, disabled, busy: loading }}
      aria-busy={loading}
      aria-disabled={disabled}
      disabled={disabled}
      hitSlop={isLink ? hitSlopFor(0, m.height * 0.6, minTarget) : rest.hitSlop}
      onPress={inert ? undefined : onPress}
      onPressIn={(e) => {
        interaction.onPressInPointer();
        if (!inert) press.onPressIn();
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        interaction.onPressOutPointer();
        press.onPressOut();
        onPressOut?.(e);
      }}
      onHoverIn={(e) => {
        interaction.onHoverIn();
        onHoverIn?.(e);
      }}
      onHoverOut={(e) => {
        interaction.onHoverOut();
        onHoverOut?.(e);
      }}
      onFocus={(e) => {
        interaction.onFocus();
        onFocus?.(e);
      }}
      onBlur={(e) => {
        interaction.onBlur();
        onBlur?.(e);
      }}
      style={[
        styles.target,
        isLink ? null : { minHeight: minTarget, minWidth: minTarget },
        fullWidth ? styles.fullWidth : null,
        style,
      ]}
    >
      {({ pressed }) => {
        const colors = buttonColors(theme, variant, tone, {
          pressed: pressed && !inert,
          hovered: interaction.hovered && !inert,
          disabled,
        });
        const labelStyle: TextStyle = {
          color: colors.foreground,
          fontWeight: '500',
          ...(isLink ? { textDecorationLine: 'underline' } : null),
        };
        const label =
          typeof children === 'string' || typeof children === 'number' ? (
            <UndText variant={m.text} style={labelStyle}>
              {children}
            </UndText>
          ) : (
            children
          );
        return (
          <Animated.View
            style={[
              styles.visual,
              isLink
                ? null
                : {
                    minHeight: m.height,
                    paddingHorizontal: m.paddingX,
                    borderRadius: radius,
                    borderWidth: theme.highContrast && variant === 'outline' ? 2 : 1,
                  },
              { backgroundColor: colors.background, borderColor: colors.border },
              fullWidth ? styles.fullWidth : null,
              press.animatedStyle,
            ]}
          >
            <View style={[styles.content, { gap: m.gap, opacity: loading ? 0 : 1 }]}>
              {startIcon}
              {label}
              {endIcon}
            </View>
            {loading ? (
              <View style={[StyleSheet.absoluteFill, styles.center]} pointerEvents="none">
                <ActivityIndicator
                  testID="und-button-spinner"
                  size="small"
                  color={colors.foreground}
                  accessibilityElementsHidden
                  importantForAccessibility="no"
                />
              </View>
            ) : null}
            <FocusRing theme={theme} visible={interaction.focusVisible} radius={radius} />
          </Animated.View>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  fullWidth: { alignSelf: 'stretch' },
  visual: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center', justifyContent: 'center' },
});
