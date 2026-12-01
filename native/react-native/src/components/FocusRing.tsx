import { StyleSheet, View } from 'react-native';

import type { UndThemeValue } from '../theme/context';

export interface FocusRingProps {
  theme: UndThemeValue;
  visible: boolean;
  radius: number;
}

/**
 * The UND keyboard focus ring: 2 px (3 px under high contrast), offset 2 px from the control.
 * It appears instantly; focus is never animated.
 */
export function FocusRing({ theme, visible, radius }: FocusRingProps) {
  if (!visible) return null;
  const width = theme.highContrast ? 3 : 2;
  const offset = 2 + width;
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        StyleSheet.absoluteFill,
        {
          top: -offset,
          bottom: -offset,
          start: -offset,
          end: -offset,
          borderWidth: width,
          borderColor: theme.colors.focusRing,
          borderRadius: radius + offset,
        },
      ]}
    />
  );
}
