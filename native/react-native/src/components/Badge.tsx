import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, ViewProps, ViewStyle } from 'react-native';

import { useUndTheme } from '../theme/context';
import { resolveTone } from '../theme/tone';
import type { UndTone } from '../theme/tone';
import { UndText } from './Text';

export type UndBadgeVariant = 'solid' | 'soft' | 'outline';
export type UndBadgeSize = 'sm' | 'md';

export interface UndBadgeProps extends Omit<ViewProps, 'children' | 'style'> {
  /** The badge text. */
  children?: ReactNode;
  /** Default `neutral`. */
  tone?: UndTone;
  /** Default `soft`. */
  variant?: UndBadgeVariant;
  /** Default `md`. */
  size?: UndBadgeSize;
  /** Show a leading status dot (decorative, hidden from assistive tech). */
  dot?: boolean;
  /**
   * What assistive tech reads instead of the text, for example "3 unread notifications" for a
   * badge that shows "3".
   */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** A static status label. Not interactive. */
export function UndBadge({
  children,
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  dot = false,
  accessibilityLabel,
  style,
  ...rest
}: UndBadgeProps) {
  const theme = useUndTheme();
  const t = resolveTone(theme.colors, tone);
  const fg = variant === 'solid' ? t.onSolid : t.fg;
  const bg = variant === 'solid' ? t.solid : variant === 'soft' ? t.bg : 'transparent';
  const border = variant === 'outline' ? t.border : 'transparent';
  const sm = size === 'sm';
  const spacing = theme.tokens.spacing;

  return (
    <View
      accessible={accessibilityLabel !== undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityLabel !== undefined ? 'text' : undefined}
      {...rest}
      style={[
        styles.badge,
        {
          minHeight: sm ? 20 : 24,
          paddingHorizontal: sm ? (spacing.s1p5 ?? 6) : (spacing.s2 ?? 8),
          gap: spacing.s1 ?? 4,
          borderRadius: theme.tokens.radius.full ?? 9999,
          backgroundColor: bg,
          borderColor: border,
          borderWidth: theme.highContrast && variant === 'outline' ? 2 : 1,
        },
        style,
      ]}
    >
      {dot ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={[styles.dot, { backgroundColor: fg }]}
        />
      ) : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <UndText variant={sm ? 'labelSm' : 'labelMd'} style={{ color: fg }} numberOfLines={1}>
          {children}
        </UndText>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
