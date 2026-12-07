# und_ui (Flutter)

**Status: 0.1.0 preview, on [pub.dev](https://pub.dev/packages/und_ui).** All install routes: [`docs/install-native.md`](../../docs/install-native.md).

UND UI widgets for Flutter. The package imports only `package:flutter/widgets.dart`, so it has no
Material or Cupertino dependency. That keeps it clear of the Material/Cupertino split out of the
SDK and keeps the UND look the same on Android, iOS, web, Windows, macOS and Linux.

- **Theme:** a custom `UndTheme` InheritedWidget built from the UND design tokens. It ships all
  14 themes (Neutral, the default, Nabh, Ujala, Kesar, Neem, Mitti, Raat, Sutra, Stone, Butter, Chocolate, Gothic, Matcha, Y2k) in light and dark (Raat and Gothic are dark only), plus the "contrast more"
  colours. Theme changes cross-fade.
- **Motion:** UND spring presets (`snap`, `snappy`, `smooth` and others). Reduced motion
  (`MediaQuery.disableAnimationsOf`) removes scale, makes value changes instant and slows the
  spinner.
- **Accessibility:** every component has full `Semantics`, keyboard support, the UND focus ring
  for keyboard focus, a hit target of at least 44 x 44, RTL support, and text that scales with
  the user's setting without clamping.

## Install

**From pub.dev:**

```sh
flutter pub add und_ui
```

**From git.** The package lives in `native/flutter` of the monorepo. Releases are tagged
`flutter-v<version>`, so on Dart 3.9 or later pub can pick versions from the tags. `tag_pattern`
cannot be combined with `ref`:

```yaml
dependencies:
  und_ui:
    git:
      url: https://github.com/mayank-urnextdoor/und-ui.git
      path: native/flutter
      tag_pattern: flutter-v{{version}}
    version: ^0.1.0
```

Or pin a branch, tag or commit with `ref`:

```yaml
dependencies:
  und_ui:
    git:
      url: https://github.com/mayank-urnextdoor/und-ui.git
      path: native/flutter
      ref: flutter-v0.1.0 # or main, or a commit SHA
```

Requirements: Flutter 3.47 or later, Dart 3.9 or later.

## Quick start

```dart
import 'package:flutter/widgets.dart';
import 'package:und_ui/und_ui.dart';

void main() => runApp(
  WidgetsApp(
    color: const Color(0xFF504FEC),
    pageRouteBuilder: <T>(RouteSettings s, WidgetBuilder b) =>
        PageRouteBuilder<T>(settings: s, pageBuilder: (c, _, _) => b(c)),
    home: UndThemeScope(
      theme: UndThemeName.neem,     // neutral (default), nabh, ujala, kesar, neem, mitti, raat, sutra, stone, butter, chocolate, gothic, matcha, y2k
      mode: UndThemeMode.system,    // or light / dark
      child: const MyScreen(),
    ),
  ),
);

class MyScreen extends StatelessWidget {
  const MyScreen({super.key});

  @override
  Widget build(BuildContext context) => ColoredBox(
    color: UndTheme.of(context).colors.bgCanvas,
    child: Center(
      child: UndButton(label: 'Join drive', onPressed: () {}),
    ),
  );
}
```

`UndThemeScope` follows the platform brightness and high-contrast setting unless you override
`mode` or `highContrast`. It also sets `DefaultTextStyle`, `IconTheme` and `DefaultSelectionStyle`
from the theme. If you already have a resolved theme, use `UndTheme(data: ..., child: ...)`
directly. Read the active theme with `UndTheme.of(context)`.

Use an app with a `Navigator`, as in the example above. The navigator's route provides the focus
scope that keyboard traversal needs, and the `Overlay` that optional text-selection handles need.

## Components (v0.1)

| Widget          | What it is                                                                                                                                                                                               | Semantics                                                                                                                                       | Keyboard                   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `UndText`       | The type ramp (display, heading, body, label, caption, code) with tone colours. Indic scripts get taller line heights and no tracking.                                                                   | Text. `headingLevel: 1-6` marks headings.                                                                                                       | n/a                        |
| `UndButton`     | Variants `solid`, `soft`, `outline`, `ghost`, `link`. Tones `neutral`, `primary`, `danger`, `success`, `warning`, `info`. Sizes `sm`, `md`, `lg`. Start and end icons, `fullWidth`, `loading`, disabled. | Button, enabled state, tap. While loading, it keeps focus, adds a hint and makes a polite announcement.                                         | Enter, Space               |
| `UndIconButton` | A square icon-only button. `semanticLabel` is required.                                                                                                                                                  | Button named by its label.                                                                                                                      | Enter, Space               |
| `UndBadge`      | A static status label: `solid`, `soft` or `outline`, any tone, two sizes, optional dot.                                                                                                                  | Text. `semanticLabel` gives counts their meaning.                                                                                               | n/a                        |
| `UndCard`       | `elevated`, `outlined` or `filled`. Padding is 16, or 24 from 768 px. Optional `onPressed` makes the whole card one button.                                                                              | A container when static, a button when interactive.                                                                                             | Enter, Space (interactive) |
| `UndSwitch`     | An on/off switch with a spring thumb, mirrored in RTL.                                                                                                                                                   | Toggled state, enabled state, label.                                                                                                            | Space, Enter               |
| `UndCheckbox`   | Checked, unchecked and tri-state (mixed), with label, description and error.                                                                                                                             | Checked or mixed state. The description is the hint. An error marks the box invalid.                                                            | Space (APG)                |
| `UndTextField`  | A labelled input built on `EditableText`. Supports description, error, required, placeholder, prefix and suffix, `maxLength`, obscure text and autofill hints.                                           | Text field named by its label. The hint carries the description and error. Required and invalid states are exposed. The error is a live region. | Native text editing        |

Shared building blocks are exported too:

- `UndPressable`: focus, hover, press, the press spring and the 44 px target.
- `UndFocusRing`.
- `UndSpinner`.
- `UndSpringController`.
- `UndMotionPolicy`.
- `UndToneColors`.
- `UndButtonFrame`, for custom button-like controls.

## Accessibility contract

- **Hit targets:** every interactive widget lays out at 44 x 44 or larger. The visual can be
  smaller (a `sm` icon button is 32 px). Tests check `iOSTapTargetGuideline` and
  `labeledTapTargetGuideline`.
- **Focus:** keyboard focus shows a 2 px ring (3 px under high contrast) offset by 2 px, with a
  canvas-coloured gap so it shows on solid fills. Focus is never animated. Disabled controls leave
  the tab order. A loading button keeps focus.
- **Contrast:** colours come from the token roles. Tests run `textContrastGuideline` on a mixed
  screen in every theme, light and dark.
- **RTL:** layouts use `EdgeInsetsDirectional` and `AlignmentDirectional`. Start icons, switch
  thumbs and checkbox boxes mirror.
- **Text scaling:** sizes come from `MediaQuery.textScalerOf`. Controls grow with the text instead
  of clipping it. Tests run at 2x.
- **Reduced motion:** press scale is removed. Switch thumbs, checkmarks and theme changes become
  instant. The spinner keeps turning at half speed.

## Tokens

`lib/src/tokens/und_tokens.g.dart` is **generated**. It is a byte-for-byte copy of
`dist/dart/und_tokens.dart`, produced by the `@und-ui/tokens` package (tokens 0.1.0, DTCG 2025.10
source). It is vendored so that this package has no cross-package git dependency at v0.x.

- Do not edit it by hand: regenerate the tokens and copy the file over it.
- It is excluded from `flutter analyze` and from the CI format check.
- The generated file also declares a minimal `UndTheme`. `und_ui` hides it and exports its own
  `UndTheme` from `lib/src/theme/und_theme.dart`.

## Development

```sh
cd native/flutter
flutter pub get
flutter analyze            # package, tests and example
flutter test               # widget, semantics and guideline tests
cd example && flutter test && flutter run -d windows   # or chrome, linux, macos, android, ios
```

Format with `dart format lib test example/lib example/test`. Do not format the vendored
`*.g.dart` file.

## Not built yet

- **Golden tests.** Flutter's text rasterisation differs between the Windows dev machine and Linux
  CI, so goldens recorded on Windows would fail in CI. They are planned with alchemist "CI mode"
  (Ahem text) plus Linux platform goldens recorded in Docker.
- **Bundled fonts** (Inter, Noto Sans Devanagari, Geist, Anek, Noto Serif). The theme names these
  families with fallbacks, but no font files ship yet, so the platform default font renders until
  you bundle them in your app.
- **Text selection handles and the copy/paste toolbar** in `UndTextField`. Material and Cupertino
  provide these. Keyboard shortcuts, mouse selection and caret placement work. Pass
  `selectionControls` and `contextMenuBuilder` to add your own.
- **Localisation.** Built-in strings ("Loading", "Error:") are English only.
- **Other components:** Avatar, Divider, Progress, Radio and the overlay family.

## Licence

MIT. See [LICENSE](LICENSE).
