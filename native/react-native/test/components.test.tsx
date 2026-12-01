import { describe, expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import {
  UndBadge,
  UndButton,
  UndCard,
  UndSwitch,
  UndText,
  UndThemeProvider,
  buttonColors,
  defaultThemeValue,
  hasIndicScript,
  hitSlopFor,
  toFontWeight,
} from '../src';
import type { UndButtonVariant, UndThemeProviderProps, UndTone } from '../src';

// userEvent drives the real Pressability responder flow, so disabled and inert (loading)
// buttons are checked the way a real touch would hit them.
function wrap(ui: ReactElement, props: Omit<UndThemeProviderProps, 'children'> = {}) {
  return render(
    <UndThemeProvider mode="light" reduceMotion={false} {...props}>
      {ui}
    </UndThemeProvider>,
  );
}

function flat<T>(style: unknown): T {
  return (StyleSheet.flatten(style as never) ?? {}) as T;
}

describe('UndText', () => {
  test('applies the type ramp and tone', async () => {
    await wrap(
      <UndText variant="headingLg" tone="muted">
        Neighbourhood
      </UndText>,
    );
    const style = flat<TextStyle>(screen.getByText('Neighbourhood').props.style);
    const t = defaultThemeValue();
    expect(style.fontSize).toBe(t.tokens.typography.headingLg?.fontSize);
    expect(style.color).toBe(t.colors.fgMuted);
  });

  test('gives Indic scripts the taller line height and no tracking', async () => {
    await wrap(<UndText variant="display2xl">नमस्ते पड़ोसी</UndText>);
    const style = flat<TextStyle>(screen.getByText('नमस्ते पड़ोसी').props.style);
    const ramp = defaultThemeValue().tokens.typography.display2xl;
    expect(style.lineHeight).toBe(ramp?.lineHeightIndic);
    expect(style.letterSpacing).toBe(0);
    expect(hasIndicScript('Hello')).toBe(false);
    expect(hasIndicScript('வணக்கம்')).toBe(true);
  });

  test('headings get the header role', async () => {
    await wrap(<UndText headingLevel={2}>Events</UndText>);
    expect(screen.getByRole('header', { name: 'Events' })).toBeTruthy();
  });

  test('font scaling is on and uncapped by default; the provider can cap it', async () => {
    await wrap(<UndText>Scaled</UndText>);
    expect(screen.getByText('Scaled').props.allowFontScaling).not.toBe(false);
    expect(screen.getByText('Scaled').props.maxFontSizeMultiplier).toBeUndefined();
    await wrap(<UndText>Capped</UndText>, { maxFontSizeMultiplier: 2 });
    expect(screen.getByText('Capped').props.maxFontSizeMultiplier).toBe(2);
  });

  test('token weights round to platform weights', () => {
    expect(toFontWeight('650')).toBe('700');
    expect(toFontWeight('500')).toBe('500');
    expect(toFontWeight('x')).toBe('normal');
  });
});

describe('UndButton', () => {
  test('is a button named by its label and calls onPress', async () => {
    const onPress = jest.fn();
    await wrap(<UndButton onPress={onPress}>Join drive</UndButton>);
    const button = screen.getByRole('button', { name: 'Join drive' });
    await userEvent.setup().press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('disabled: announced, not pressable', async () => {
    const onPress = jest.fn();
    await wrap(
      <UndButton disabled onPress={onPress}>
        Save
      </UndButton>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    await userEvent.setup().press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  test('loading: busy, keeps its name, ignores presses and announces', async () => {
    const announce = jest
      .spyOn(AccessibilityInfo, 'announceForAccessibility')
      .mockImplementation(() => undefined);
    const onPress = jest.fn();
    await wrap(
      <UndButton loading loadingLabel="Saving" onPress={onPress}>
        Save
      </UndButton>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeBusy();
    expect(button).toBeEnabled();
    // The spinner is decorative: hidden from assistive tech, the button reports busy instead.
    expect(screen.queryByTestId('und-button-spinner')).toBeNull();
    expect(screen.getByTestId('und-button-spinner', { includeHiddenElements: true })).toBeTruthy();
    await userEvent.setup().press(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(announce).toHaveBeenCalledWith('Saving');
    announce.mockRestore();
  });

  test('the hit target is at least the platform minimum, even for sm', async () => {
    await wrap(<UndButton size="sm">Small</UndButton>);
    const style = flat<ViewStyle>(screen.getByRole('button', { name: 'Small' }).props.style);
    const min = defaultThemeValue().tokens.minTarget;
    expect(min).toBeGreaterThanOrEqual(44);
    expect(style.minHeight).toBe(min);
    expect(style.minWidth).toBe(min);
  });

  test('link buttons extend their target with hitSlop', () => {
    expect(hitSlopFor(20, 20, 44)).toEqual({ top: 12, bottom: 12, left: 12, right: 12 });
    expect(hitSlopFor(100, 48, 44)).toEqual({ top: 0, bottom: 0, left: 0, right: 0 });
  });

  test('every variant and tone renders with distinct, non-opacity disabled colours', async () => {
    const t = defaultThemeValue();
    const variants: UndButtonVariant[] = ['solid', 'soft', 'outline', 'ghost', 'link'];
    const tones: UndTone[] = ['neutral', 'primary', 'danger', 'success', 'warning', 'info'];
    for (const variant of variants) {
      for (const tone of tones) {
        await wrap(
          <UndButton variant={variant} tone={tone}>
            {`${variant}-${tone}`}
          </UndButton>,
        );
        expect(screen.getByRole('button', { name: `${variant}-${tone}` })).toBeTruthy();
        const rest = buttonColors(t, variant, tone, {
          pressed: false,
          hovered: false,
          disabled: false,
        });
        const off = buttonColors(t, variant, tone, {
          pressed: false,
          hovered: false,
          disabled: true,
        });
        expect(off.foreground).toBe(t.colors.fgDisabled);
        expect(rest.foreground).not.toBe(off.foreground);
      }
    }
  });

  test('solid buttons darken when pressed', () => {
    const t = defaultThemeValue();
    const rest = buttonColors(t, 'solid', 'primary', {
      pressed: false,
      hovered: false,
      disabled: false,
    });
    const down = buttonColors(t, 'solid', 'primary', {
      pressed: true,
      hovered: false,
      disabled: false,
    });
    expect(rest.background).toBe(t.colors.accentSolid);
    expect(down.background).toBe(t.colors.accentSolidHover);
  });

  test('accepts an explicit accessibilityLabel for icon-only content', async () => {
    await wrap(<UndButton accessibilityLabel="Close" startIcon={null} />);
    expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy();
  });
});

describe('UndBadge', () => {
  test('renders text and is not interactive', async () => {
    await wrap(<UndBadge tone="success">Verified</UndBadge>);
    expect(screen.getByText('Verified')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  test('an accessibilityLabel gives counts their meaning', async () => {
    await wrap(
      <UndBadge variant="solid" tone="danger" accessibilityLabel="3 unread notifications" dot>
        3
      </UndBadge>,
    );
    expect(screen.getByLabelText('3 unread notifications')).toBeTruthy();
  });
});

describe('UndCard', () => {
  test('a static card is a plain container', async () => {
    await wrap(
      <UndCard variant="outlined">
        <UndText>Body</UndText>
      </UndCard>,
    );
    expect(screen.getByText('Body')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  test('an interactive card is one named button', async () => {
    const onPress = jest.fn();
    await wrap(
      <UndCard onPress={onPress} accessibilityLabel="Open Diwali drive">
        <UndText>Diwali drive</UndText>
      </UndCard>,
    );
    await userEvent.setup().press(screen.getByRole('button', { name: 'Open Diwali drive' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('all variants render', async () => {
    for (const variant of ['elevated', 'outlined', 'filled'] as const) {
      await wrap(
        <UndCard variant={variant}>
          <UndText>{variant}</UndText>
        </UndCard>,
        { mode: 'dark' },
      );
      expect(screen.getByText(variant)).toBeTruthy();
    }
  });
});

describe('UndSwitch', () => {
  test('is a switch named by its label with a checked state (uncontrolled)', async () => {
    const onValueChange = jest.fn();
    await wrap(<UndSwitch label="Notifications" onValueChange={onValueChange} />);
    const sw = screen.getByRole('switch', { name: 'Notifications' });
    expect(sw).not.toBeChecked();
    await userEvent.setup().press(sw);
    expect(onValueChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeChecked();
  });

  test('controlled: follows value', async () => {
    const onValueChange = jest.fn();
    await wrap(<UndSwitch accessibilityLabel="Dark mode" value onValueChange={onValueChange} />);
    const sw = screen.getByRole('switch', { name: 'Dark mode' });
    expect(sw).toBeChecked();
    await userEvent.setup().press(sw);
    expect(onValueChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('switch', { name: 'Dark mode' })).toBeChecked();
  });

  test('disabled: announced and not toggled', async () => {
    const onValueChange = jest.fn();
    await wrap(<UndSwitch label="Sync" disabled onValueChange={onValueChange} />);
    const sw = screen.getByRole('switch', { name: 'Sync' });
    expect(sw).toBeDisabled();
    await userEvent.setup().press(sw);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test('description is the hint and the target meets the minimum', async () => {
    await wrap(<UndSwitch label="Wi-Fi" description="Only on trusted networks" />);
    const sw = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(sw.props.accessibilityHint).toBe('Only on trusted networks');
    const style = flat<ViewStyle>(sw.props.style);
    expect(style.minHeight).toBeGreaterThanOrEqual(44);
  });

  test('renders under reduced motion and RTL', async () => {
    await wrap(<UndSwitch label="Motion" defaultValue />, {
      reduceMotion: true,
      direction: 'rtl',
    });
    expect(screen.getByRole('switch', { name: 'Motion' })).toBeChecked();
    expect(screen.getByTestId('und-switch-thumb')).toBeTruthy();
  });
});
