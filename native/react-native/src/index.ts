// Theme
export { UndThemeProvider } from './theme/UndThemeProvider';
export type { UndThemeProviderProps } from './theme/UndThemeProvider';
export { useUndTheme, defaultThemeValue, UndThemeContext } from './theme/context';
export type { UndColorMode, UndThemeValue } from './theme/context';
export { resolveTone, undTones } from './theme/tone';
export type { UndTone, UndToneColors } from './theme/tone';
export { mixHex } from './theme/color';
export type {
  UndColorRoles,
  UndRNTheme,
  UndTextStyle,
  UndThemeName,
} from '@und-ui/tokens/react-native';
export { themeNames } from '@und-ui/tokens/react-native';

// Motion and accessibility
export { undSpring, undAnimate } from './motion/springs';
export type { UndSpringName } from './motion/springs';
export { usePressScale } from './motion/usePressScale';
export { useSystemReduceMotion } from './a11y/useSystemReduceMotion';
export { useSystemHighContrast } from './a11y/useSystemHighContrast';
export { hitSlopFor } from './a11y/target';

// Components
export { UndText, hasIndicScript, textStyleFor, toFontWeight } from './components/Text';
export type { UndScript, UndTextProps, UndTextTone, UndTextVariant } from './components/Text';
export { UndButton, buttonColors } from './components/Button';
export type {
  UndButtonColors,
  UndButtonProps,
  UndButtonSize,
  UndButtonVariant,
} from './components/Button';
export { UndBadge } from './components/Badge';
export type { UndBadgeProps, UndBadgeSize, UndBadgeVariant } from './components/Badge';
export { UndCard } from './components/Card';
export type {
  UndCardProps,
  UndCardVariant,
  UndPressableCardProps,
  UndStaticCardProps,
} from './components/Card';
export { UndSwitch } from './components/Switch';
export type { UndSwitchProps } from './components/Switch';
