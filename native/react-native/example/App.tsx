import {
  UndBadge,
  UndButton,
  UndCard,
  UndSwitch,
  UndText,
  UndThemeProvider,
  themeNames,
  useUndTheme,
} from '@und-ui/react-native';
import type { UndColorMode, UndThemeName } from '@und-ui/react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function App() {
  const [theme, setTheme] = useState<UndThemeName>('ujala');
  const [mode, setMode] = useState<UndColorMode>('system');
  const [highContrast, setHighContrast] = useState(false);

  return (
    <UndThemeProvider theme={theme} mode={mode} highContrast={highContrast || undefined}>
      <Screen
        theme={theme}
        onTheme={setTheme}
        mode={mode}
        onMode={setMode}
        highContrast={highContrast}
        onHighContrast={setHighContrast}
      />
    </UndThemeProvider>
  );
}

interface ScreenProps {
  theme: UndThemeName;
  onTheme: (t: UndThemeName) => void;
  mode: UndColorMode;
  onMode: (m: UndColorMode) => void;
  highContrast: boolean;
  onHighContrast: (v: boolean) => void;
}

function Screen(props: ScreenProps) {
  const t = useUndTheme();
  const [loading, setLoading] = useState(false);
  const gap = t.tokens.spacing.s4;

  return (
    <ScrollView
      style={{ backgroundColor: t.colors.bgCanvas }}
      contentContainerStyle={[styles.content, { gap, padding: gap }]}
    >
      <UndText variant="headingXl" headingLevel={1}>
        UND UI for React Native
      </UndText>
      <UndText tone="muted">नमस्ते! A quiet, precise UI kit for every script.</UndText>

      <UndCard variant="outlined">
        <View style={{ gap: t.tokens.spacing.s3 }}>
          <UndText variant="headingSm" headingLevel={2}>
            Theme
          </UndText>
          <View style={styles.wrap}>
            {themeNames.map((name) => (
              <UndButton
                key={name}
                size="sm"
                variant={props.theme === name ? 'solid' : 'outline'}
                tone="neutral"
                accessibilityState={{ selected: props.theme === name }}
                onPress={() => props.onTheme(name)}
              >
                {name}
              </UndButton>
            ))}
          </View>
          <View style={styles.wrap}>
            {(['system', 'light', 'dark'] as const).map((m) => (
              <UndButton
                key={m}
                size="sm"
                variant={props.mode === m ? 'soft' : 'ghost'}
                accessibilityState={{ selected: props.mode === m }}
                onPress={() => props.onMode(m)}
              >
                {m}
              </UndButton>
            ))}
          </View>
          <UndSwitch
            label="More contrast"
            description="Also follows the OS setting"
            value={props.highContrast}
            onValueChange={props.onHighContrast}
          />
        </View>
      </UndCard>

      <UndCard>
        <View style={{ gap: t.tokens.spacing.s3 }}>
          <View style={styles.wrap}>
            <UndBadge tone="success" dot>
              Verified
            </UndBadge>
            <UndBadge tone="warning" variant="outline">
              Pending
            </UndBadge>
            <UndBadge tone="danger" variant="solid" accessibilityLabel="3 unread notifications">
              3
            </UndBadge>
          </View>
          <View style={styles.wrap}>
            <UndButton onPress={() => setLoading(true)} loading={loading} loadingLabel="Joining">
              Join drive
            </UndButton>
            <UndButton variant="soft" onPress={() => setLoading(false)}>
              Reset
            </UndButton>
            <UndButton variant="outline" tone="danger">
              Leave
            </UndButton>
            <UndButton variant="link" tone="primary">
              Details
            </UndButton>
            <UndButton disabled>Disabled</UndButton>
          </View>
        </View>
      </UndCard>

      <UndCard variant="filled" onPress={() => undefined} accessibilityLabel="Open Diwali drive">
        <UndText variant="headingSm">Diwali food drive</UndText>
        <UndText tone="muted">Saturday, community hall. Tap to open.</UndText>
      </UndCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
});
