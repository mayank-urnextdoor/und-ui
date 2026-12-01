import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import type { PressableProps, StyleProp, ViewProps, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '../motion/usePressScale';
import { useUndTheme } from '../theme/context';
import type { UndThemeValue } from '../theme/context';
import { FocusRing } from './FocusRing';
import { useInteractionState } from './useInteractionState';

export type UndCardVariant = 'elevated' | 'outlined' | 'filled';

interface UndCardBaseProps {
  /** Default `elevated`. */
  variant?: UndCardVariant;
  /** Inner padding. Default 16, or 24 when the window is 768 wide or more. `0` for edge media. */
  padding?: number;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export interface UndStaticCardProps
  extends UndCardBaseProps, Omit<ViewProps, 'style' | 'children'> {
  onPress?: undefined;
}

export interface UndPressableCardProps
  extends UndCardBaseProps, Omit<PressableProps, 'style' | 'children'> {
  /** Makes the whole card one button. Do not put other controls inside an interactive card. */
  onPress: NonNullable<PressableProps['onPress']>;
  /** Required for interactive cards: the button's accessible name. */
  accessibilityLabel: string;
}

export type UndCardProps = UndStaticCardProps | UndPressableCardProps;

function surface(theme: UndThemeValue, variant: UndCardVariant, hovered: boolean): ViewStyle {
  const c = theme.colors;
  const hairline = theme.highContrast ? 2 : 1;
  switch (variant) {
    case 'outlined':
      return {
        backgroundColor: c.bgSurface,
        borderWidth: hairline,
        borderColor: hovered ? c.borderStrong : c.borderDefault,
      };
    case 'filled':
      return {
        backgroundColor: hovered ? c.bgMutedHover : c.bgSubtle,
        borderWidth: theme.highContrast ? hairline : 0,
        borderColor: c.borderDefault,
      };
    default:
      return {
        backgroundColor: c.bgRaised,
        borderWidth: theme.dark || theme.highContrast ? hairline : 0,
        borderColor: c.borderSubtle,
        ...(theme.tokens.shadows[hovered ? '3' : '2'] as ViewStyle),
      };
  }
}

/**
 * A surface for grouped content: `elevated`, `outlined` or `filled`. A static card is a plain
 * container. With `onPress` the whole card becomes one button (role `button`) with a 0.98
 * press scale and the focus ring.
 */
export function UndCard(props: UndCardProps) {
  const theme = useUndTheme();
  const { width } = useWindowDimensions();
  const interaction = useInteractionState();
  const press = usePressScale(theme, 0.98);
  const { variant = 'elevated', padding, children, style } = props;
  const radius = theme.tokens.radius.xl ?? 12;
  const pad =
    padding ?? (width >= 768 ? (theme.tokens.spacing.s6 ?? 24) : (theme.tokens.spacing.s4 ?? 16));

  if (props.onPress === undefined) {
    const { variant: _v, padding: _p, children: _c, style: _s, onPress: _o, ...viewProps } = props;
    return (
      <View
        {...viewProps}
        style={[{ borderRadius: radius, padding: pad }, surface(theme, variant, false), style]}
      >
        {children}
      </View>
    );
  }

  const {
    variant: _v,
    padding: _p,
    children: _c,
    style: _s,
    onPressIn,
    onPressOut,
    onHoverIn,
    onHoverOut,
    onFocus,
    onBlur,
    disabled,
    ...pressableProps
  } = props;

  return (
    <Pressable
      accessibilityRole="button"
      {...pressableProps}
      disabled={disabled}
      accessibilityState={{ ...pressableProps.accessibilityState, disabled: !!disabled }}
      onPressIn={(e) => {
        interaction.onPressInPointer();
        press.onPressIn();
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
      style={[{ minHeight: theme.tokens.minTarget }, style]}
    >
      <Animated.View
        style={[
          styles.fill,
          { borderRadius: radius, padding: pad },
          surface(theme, variant, interaction.hovered),
          press.animatedStyle,
        ]}
      >
        {children}
        <FocusRing theme={theme} visible={interaction.focusVisible} radius={radius} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flexGrow: 1 },
});
