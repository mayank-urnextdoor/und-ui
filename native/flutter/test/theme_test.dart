import 'dart:async';

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

void main() {
  group('UndThemeData', () {
    test('all 14 themes resolve light and dark from the tokens', () {
      for (final UndThemeName name in UndThemeName.values) {
        final UndThemeData light = UndThemeData.of(name);
        final UndThemeData dark = UndThemeData.of(
          name,
          brightness: Brightness.dark,
        );
        expect(dark.brightness, Brightness.dark, reason: name.name);
        if (name == UndThemeName.raat || name == UndThemeName.gothic) {
          expect(light.darkOnly, isTrue, reason: name.name);
          expect(
            light.brightness,
            Brightness.dark,
            reason: '${name.name} is dark-only',
          );
        } else {
          expect(light.brightness, Brightness.light, reason: name.name);
          expect(light.colors, isNot(dark.colors));
        }
      }
    });

    test(
      'the 14 themes are all present, Nabh first, only Raat and Gothic dark-only',
      () {
        expect(UndThemeName.values.length, 14);
        expect(UndThemeName.values.first, UndThemeName.nabh);
        expect(
          UndThemeName.values
              .where((UndThemeName n) => UndThemeData.of(n).darkOnly)
              .toSet(),
          <UndThemeName>{UndThemeName.raat, UndThemeName.gothic},
        );
        for (final UndThemeName n in <UndThemeName>[
          UndThemeName.neutral,
          UndThemeName.stone,
          UndThemeName.butter,
          UndThemeName.chocolate,
          UndThemeName.matcha,
          UndThemeName.y2k,
        ]) {
          expect(
            UndThemeData.of(n).colors,
            isNot(UndThemeData.of(UndThemeName.nabh).colors),
            reason: n.name,
          );
        }
      },
    );

    test('themes have distinct accents, radii and densities', () {
      final Set<Color> accents = <Color>{
        for (final UndThemeName n in UndThemeName.values)
          UndThemeData.of(n).colors.accentSolid,
      };
      expect(accents.length, greaterThanOrEqualTo(5));
      expect(UndThemeData.of(UndThemeName.sutra).density, UndDensity.compact);
      expect(UndThemeData.of(UndThemeName.sutra).radii.md, 3);
      expect(UndThemeData.of(UndThemeName.mitti).radii.md, 9);
    });

    test('textStyle applies the theme font family with fallbacks', () {
      final TextStyle s = UndThemeData.of(
        UndThemeName.ujala,
      ).textStyle(UndTypography.bodyMd);
      expect(s.fontFamily, 'Inter');
      expect(s.fontFamilyFallback, contains('Noto Sans Devanagari'));
      final TextStyle h = UndThemeData.of(
        UndThemeName.mitti,
      ).textStyle(UndTypography.headingLg, role: 'heading');
      expect(h.fontFamily, 'Noto Serif');
    });
  });

  group('UndThemeScope', () {
    testWidgets(
      'follows platform brightness and high contrast in system mode',
      (WidgetTester tester) async {
        late UndThemeData seen;
        await tester.pumpWidget(
          MediaQuery(
            data: const MediaQueryData(
              platformBrightness: Brightness.dark,
              highContrast: true,
            ),
            child: UndThemeScope(
              theme: UndThemeName.neem,
              child: Builder(
                builder: (BuildContext context) {
                  seen = UndTheme.of(context);
                  return const SizedBox();
                },
              ),
            ),
          ),
        );
        expect(seen.name, UndThemeName.neem);
        expect(
          seen.colors,
          UndColors.of(
            UndThemeName.neem,
            brightness: Brightness.dark,
            highContrast: true,
          ),
        );
      },
    );

    testWidgets('explicit mode and density override the platform', (
      WidgetTester tester,
    ) async {
      late UndThemeData seen;
      await tester.pumpWidget(
        MediaQuery(
          data: const MediaQueryData(platformBrightness: Brightness.dark),
          child: UndThemeScope(
            theme: UndThemeName.kesar,
            mode: UndThemeMode.light,
            density: UndDensity.touch,
            child: Builder(
              builder: (BuildContext context) {
                seen = UndTheme.of(context);
                return const SizedBox();
              },
            ),
          ),
        ),
      );
      expect(seen.brightness, Brightness.light);
      expect(seen.density, UndDensity.touch);
      expect(seen.control.md, 44);
    });

    testWidgets('falls back to Neutral without a scope', (
      WidgetTester tester,
    ) async {
      late UndThemeData seen;
      await tester.pumpWidget(
        Builder(
          builder: (BuildContext context) {
            seen = UndTheme.of(context);
            return const SizedBox();
          },
        ),
      );
      expect(seen.name, UndThemeName.neutral);
    });

    Future<void> pumpTheme(
      WidgetTester tester,
      UndThemeName name, {
      required bool reduced,
    }) {
      return tester.pumpWidget(
        MediaQuery(
          data: MediaQueryData(disableAnimations: reduced),
          child: UndThemeScope(
            theme: name,
            mode: UndThemeMode.light,
            child: const _ThemeProbe(),
          ),
        ),
      );
    }

    testWidgets('theme changes cross-fade with lerp', (
      WidgetTester tester,
    ) async {
      await pumpTheme(tester, UndThemeName.ujala, reduced: false);
      await pumpTheme(tester, UndThemeName.neem, reduced: false);
      await tester.pump(const Duration(milliseconds: 60));
      final Color mid = _ThemeProbe.last!.colors.accentSolid;
      expect(
        mid,
        isNot(UndThemeData.of(UndThemeName.ujala).colors.accentSolid),
      );
      expect(mid, isNot(UndThemeData.of(UndThemeName.neem).colors.accentSolid));
      await tester.pumpAndSettle();
      expect(
        _ThemeProbe.last!.colors.accentSolid,
        UndThemeData.of(UndThemeName.neem).colors.accentSolid,
      );
    });

    testWidgets('theme changes are instant under reduced motion', (
      WidgetTester tester,
    ) async {
      await pumpTheme(tester, UndThemeName.ujala, reduced: true);
      await pumpTheme(tester, UndThemeName.neem, reduced: true);
      await tester.pump();
      expect(
        _ThemeProbe.last!.colors.accentSolid,
        UndThemeData.of(UndThemeName.neem).colors.accentSolid,
      );
      expect(tester.hasRunningAnimations, isFalse);
    });
  });

  group('motion', () {
    testWidgets('UndMotionPolicy reads MediaQuery.disableAnimations', (
      WidgetTester tester,
    ) async {
      late bool reduced;
      late Duration d;
      await pumpUnd(
        tester,
        Builder(
          builder: (BuildContext context) {
            reduced = UndMotionPolicy.reduced(context);
            d = UndMotionPolicy.duration(
              context,
              const Duration(milliseconds: 200),
            );
            return const SizedBox();
          },
        ),
        disableAnimations: true,
      );
      expect(reduced, isTrue);
      expect(d, Duration.zero);
    });

    testWidgets('springs animate, or jump under reduced motion', (
      WidgetTester tester,
    ) async {
      final UndSpringController c = UndSpringController(
        vsync: const TestVSync(),
      );
      addTearDown(c.dispose);
      unawaited(
        c.animateTo(1, spring: UndMotion.ujala.springSnappy, reduced: true),
      );
      expect(c.value, 1);
      unawaited(
        c.animateTo(0, spring: UndMotion.ujala.springSnappy, reduced: false),
      );
      expect(c.value, 1, reason: 'animates over time, not instantly');
      c.jumpTo(0);
      expect(c.value, 0);
    });

    test('spring presets match the design language', () {
      final SpringDescription d = UndMotion.ujala.springSnappy.description;
      expect(d.mass, 1);
      expect(d.stiffness, closeTo(322.3, 0.01));
    });
  });
}

class _ThemeProbe extends StatelessWidget {
  const _ThemeProbe();

  static UndThemeData? last;

  @override
  Widget build(BuildContext context) {
    last = UndTheme.of(context);
    return const SizedBox();
  }
}
