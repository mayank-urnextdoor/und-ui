# @und-ui/react-native

**Status: 0.1.0 preview.** Not published to npm. Install it from a release tarball (see below).

UND UI for React Native. It is pure TypeScript on React Native primitives (`View`, `Text`,
`Pressable`), `StyleSheet` and Reanimated 4, with no native code of its own. It works in Expo Go,
in bare React Native (New Architecture) and on the web through react-native-web.

- **Theme:** `UndThemeProvider` with all six UND themes (Ujala, Kesar, Neem, Mitti, Raat, Sutra),
  light, dark or the OS setting, the "contrast more" colours and font scaling. Raat is dark-only.
  Colours, spacing, radius, type and springs come from `@und-ui/tokens`.
- **Motion:** UND spring presets (`snap`, `snappy`, `smooth`, `gentle`, `bouncy`, `expressive`) on
  Reanimated `withSpring`. Reduced motion removes press scale and makes value changes instant.
- **Accessibility:** roles, states and labels on every component, hit targets of at least 44 pt
  (iOS) or 48 dp (Android), RTL, and text that scales with the OS setting without clamping.

## Install

Requirements: React 19, React Native 0.82 or later (New Architecture), Reanimated 4 and
react-native-worklets. Expo SDK 54 and later ship all of these.

```sh
# Until the first rn-v* GitHub Release exists, build the tarballs locally:
pnpm --filter @und-ui/react-native build   # also builds @und-ui/tokens through turbo
(cd packages/tokens && pnpm pack)
(cd native/react-native && pnpm pack)      # rewrites workspace:* to the tokens version

npm install ./und-ui-tokens-0.1.0.tgz ./und-ui-react-native-0.1.0.tgz
npx expo install react-native-reanimated react-native-worklets
```

Reanimated 4 needs the `react-native-worklets/plugin` Babel plugin. `babel-preset-expo` adds it
for you. In bare React Native, add it as the last plugin in `babel.config.js`.

Metro resolves the package's `react-native` export condition to `src/`, so your app's Babel and
the worklets plugin compile it. Other bundlers use the ESM build in `dist/`.

## Quick start

```tsx
import { UndButton, UndCard, UndText, UndThemeProvider, useUndTheme } from '@und-ui/react-native';
import { View } from 'react-native';

export default function App() {
  return (
    <UndThemeProvider theme="neem" mode="system">
      <Home />
    </UndThemeProvider>
  );
}

function Home() {
  const t = useUndTheme();
  return (
    <View style={{ flex: 1, backgroundColor: t.colors.bgCanvas, padding: t.tokens.spacing.s4 }}>
      <UndCard>
        <UndText variant="headingMd" headingLevel={1}>
          Diwali food drive
        </UndText>
        <UndButton onPress={() => {}}>Join drive</UndButton>
      </UndCard>
    </View>
  );
}
```

### `UndThemeProvider`

| Prop                    | Default             | What it does                                                          |
| ----------------------- | ------------------- | --------------------------------------------------------------------- |
| `theme`                 | `'ujala'`           | `ujala`, `kesar`, `neem`, `mitti`, `raat` (dark-only) or `sutra`.     |
| `mode`                  | `'system'`          | `light`, `dark` or `system` (`useColorScheme()`).                     |
| `highContrast`          | OS setting          | Forces the "contrast more" colours on or off.                         |
| `reduceMotion`          | OS setting          | Forces reduced motion on or off.                                      |
| `maxFontSizeMultiplier` | none                | Caps text scaling for every UND text. Use sparingly.                  |
| `direction`             | `I18nManager.isRTL` | `ltr` or `rtl`. Set it on the web, where `I18nManager` is always LTR. |

The OS settings it follows:

| Setting       | iOS                                      | Android                                 | Web                      |
| ------------- | ---------------------------------------- | --------------------------------------- | ------------------------ |
| Colour scheme | `useColorScheme()`                       | `useColorScheme()`                      | `prefers-color-scheme`   |
| More contrast | Increase Contrast (`darkerSystemColors`) | High contrast text (`highTextContrast`) | `prefers-contrast: more` |
| Reduce motion | Reduce Motion                            | Remove animations                       | `prefers-reduced-motion` |
| Font scale    | Dynamic Type (`fontScale`)               | Font size (`fontScale`)                 | Browser zoom             |

`useUndTheme()` returns the resolved theme: `name`, `scheme`, `dark`, `highContrast`,
`reduceMotion`, `fontScale`, `isRTL`, `colors` (the semantic colour roles) and `tokens`
(everything else: `spacing`, `radius`, `typography`, `control`, `shadows`, `motion`,
`minTarget`). Without a provider it returns Ujala light, so components still render.

## Components (v0.1)

| Component   | What it is                                                                                                                                                            | Accessibility                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `UndText`   | The type ramp (`display2xl` to `caption`, plus `code`) with tone colours (`default`, `muted`, `subtle`, `accent`, the status tones, `disabled`, `onAccent`).          | `headingLevel` gives role `header` (and `aria-level` on the web). Indic scripts get taller line heights and no tracking.                |
| `UndButton` | Variants `solid`, `soft`, `outline`, `ghost`, `link`. Tones `neutral`, `primary`, `danger`, `success`, `warning`, `info`. Sizes `sm`, `md`, `lg`. Icons, `fullWidth`. | Role `button` with `disabled` and `busy` states. Loading keeps the name and focus, ignores presses and announces `loadingLabel`.        |
| `UndBadge`  | A static label: `solid`, `soft` or `outline`, any tone, `sm` or `md`, optional dot.                                                                                   | Plain text. `accessibilityLabel` gives counts their meaning ("3 unread notifications").                                                 |
| `UndCard`   | `elevated` (default), `outlined` or `filled`. Padding 16, or 24 from 768 wide. With `onPress` the whole card is one button.                                           | A container when static. An interactive card is role `button` and requires `accessibilityLabel`.                                        |
| `UndSwitch` | An on/off switch with a spring thumb. Controlled (`value`) or uncontrolled (`defaultValue`), with optional `label` and `description`.                                 | Role `switch` with `checked` and `disabled` states. `label` is the name and `description` the hint. With a label the whole row toggles. |

Also exported, for building your own UND-styled controls: `resolveTone()`, `buttonColors()`,
`undSpring()`, `undAnimate()`, `usePressScale()`, `useSystemReduceMotion()`,
`useSystemHighContrast()` and `hitSlopFor()`.

## Accessibility contract

- **Hit targets:** buttons, switches and interactive cards lay out at `minTarget` or larger (44
  on iOS and the web, 48 on Android), even when the visual is smaller (a `sm` button is 32 tall).
  `link` buttons stay inline and extend their target with `hitSlop`.
- **Disabled:** shown with disabled colours, never opacity, and reported as `disabled`.
- **Focus:** keyboard focus (react-native-web, Android with a keyboard) shows a 2 px ring (3 px
  under high contrast), offset 2 px. Focus that follows a tap does not show the ring. Focus is
  never animated.
- **RTL:** layouts use `start` and `end`. Start icons and the switch thumb mirror.
- **Text scaling:** text scales with the OS setting and controls grow with it. Nothing is capped
  unless you set `maxFontSizeMultiplier`.
- **Reduced motion:** press scale is removed and the switch thumb moves instantly. Animations
  use `ReduceMotion.System`, or `Always` / `Never` when the provider forces the setting.

## Development

```sh
pnpm install
pnpm --filter @und-ui/react-native build
pnpm --filter @und-ui/react-native typecheck
pnpm --filter @und-ui/react-native test
```

**Why Jest and not Vitest.** The tests use Jest with `@react-native/jest-preset` and React Native
Testing Library, so they run the real React Native JS (Pressability, the accessibility props, the
host component tree) instead of react-native-web's DOM translation. `test/resolver.cjs` composes
the React Native resolver with Reanimated's Jest resolver, so Reanimated and Worklets run their
JS implementations and no module mocks are needed. Press tests use `userEvent.press`, which goes
through the real responder flow, so disabled and loading buttons are tested the way a touch hits
them. The first run transforms React Native and takes a few minutes. Later runs use the Jest
cache.

`example/` is a minimal Expo app (SDK 58) that shows every component and the theme controls. It
is not part of the pnpm workspace. Its `package.json` installs the two tarballs from the Install
section; run `npm install` and `npx expo start` there.

## Not in v0.1

- Native screenshot tests (the plan is an RN-web + Playwright proxy, then Maestro on emulators).
- TextField, Checkbox, Avatar, IconButton, Divider and Progress (planned for v0.2).
- Bundled brand fonts. Text uses the system font; `tokens.fontFamily` lists the UND stacks if you
  load Inter, Geist or Noto yourself.
- npm publishing and the `rn-v*` release job.

## License

MIT
