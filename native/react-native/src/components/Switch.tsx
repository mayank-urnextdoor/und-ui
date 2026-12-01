import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { PressableProps, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import { undAnimate } from '../motion/springs';
import { useUndTheme } from '../theme/context';
import { FocusRing } from './FocusRing';
import { UndText } from './Text';
import { useInteractionState } from './useInteractionState';

export interface UndSwitchProps extends Omit<
  PressableProps,
  'children' | 'style' | 'onPress' | 'disabled'
> {
  /** Controlled value. */
  value?: boolean;
  /** Initial value when uncontrolled. Default `false`. */
  defaultValue?: boolean;
  /** Called with the new value. The change takes effect immediately (no "Save" step). */
  onValueChange?: (value: boolean) => void;
  /** Visible label, also the accessible name. Give `label` or `accessibilityLabel`. */
  label?: string;
  /** Secondary text under the label; read as the accessibility hint. */
  description?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const TRACK_W = 44;
const TRACK_H = 24;
const INSET = 2;
const THUMB = TRACK_H - INSET * 2;
const TRAVEL = TRACK_W - THUMB - INSET * 2;

/**
 * An on/off switch: role `switch` with a checked state, a spring thumb (instant under reduced
 * motion) that mirrors in RTL, and a hit target of at least 44 pt / 48 dp. With a `label` the
 * whole row is the target.
 */
export function UndSwitch({
  value,
  defaultValue = false,
  onValueChange,
  label,
  description,
  disabled = false,
  style,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  onPressIn,
  onPressOut,
  onHoverIn,
  onHoverOut,
  onFocus,
  onBlur,
  ...rest
}: UndSwitchProps) {
  const theme = useUndTheme();
  const interaction = useInteractionState();
  const [inner, setInner] = useState(defaultValue);
  const checked = value ?? inner;
  const c = theme.colors;

  const progress = useSharedValue(checked ? 1 : 0);
  useEffect(() => {
    progress.value = undAnimate(theme, checked ? 1 : 0, 'snappy');
  }, [checked, progress, theme]);

  const toggle = useCallback(() => {
    const next = !checked;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  }, [checked, value, onValueChange]);

  const offColor = disabled ? c.bgMuted : c.borderControl;
  const onColor = disabled ? c.borderDefault : c.accentSolid;
  const thumbOff = disabled ? c.fgDisabled : c.bgCanvas;
  const thumbOn = disabled ? c.bgMuted : c.fgOnAccent;
  const direction = theme.isRTL ? -1 : 1;

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [offColor, onColor]),
  }));
  const thumbStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [thumbOff, thumbOn]),
    transform: [{ translateX: progress.value * TRAVEL * direction }],
  }));

  const radius = TRACK_H / 2;

  return (
    <Pressable
      accessibilityRole="switch"
      {...rest}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? description}
      accessibilityState={{ ...accessibilityState, checked, disabled }}
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={toggle}
      onPressIn={(e) => {
        interaction.onPressInPointer();
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        interaction.onPressOutPointer();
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
        styles.row,
        { minHeight: theme.tokens.minTarget, minWidth: theme.tokens.minTarget },
        style,
      ]}
    >
      {label !== undefined || description !== undefined ? (
        <View style={styles.labels} importantForAccessibility="no-hide-descendants">
          {label !== undefined ? (
            <UndText variant="bodyMd" tone={disabled ? 'disabled' : 'default'}>
              {label}
            </UndText>
          ) : null}
          {description !== undefined ? (
            <UndText variant="bodySm" tone={disabled ? 'disabled' : 'muted'}>
              {description}
            </UndText>
          ) : null}
        </View>
      ) : null}
      <View>
        <Animated.View
          testID="und-switch-track"
          style={[styles.track, { borderRadius: radius }, trackStyle]}
        >
          <Animated.View
            testID="und-switch-thumb"
            style={[styles.thumb, { borderRadius: THUMB / 2 }, thumbStyle]}
          />
        </Animated.View>
        <FocusRing theme={theme} visible={interaction.focusVisible} radius={radius} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  labels: { flexShrink: 1, flexGrow: 1 },
  track: {
    width: TRACK_W,
    height: TRACK_H,
    padding: INSET,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  thumb: { width: THUMB, height: THUMB },
});
