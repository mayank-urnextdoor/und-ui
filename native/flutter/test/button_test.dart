import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

void main() {
  tearDown(resetHighlight);

  testWidgets('tap calls onPressed', (WidgetTester tester) async {
    int taps = 0;
    await pumpUnd(tester, UndButton(label: 'Save', onPressed: () => taps++));
    await tester.tap(find.byType(UndButton));
    await tester.pumpAndSettle();
    expect(taps, 1);
  });

  testWidgets('semantics: enabled button', (WidgetTester tester) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, UndButton(label: 'Save', onPressed: () {}));
    expect(
      tester.getSemantics(find.byType(UndButton)),
      matchesSemantics(
        label: 'Save',
        isButton: true,
        hasEnabledState: true,
        isEnabled: true,
        isFocusable: true,
        hasTapAction: true,
        hasFocusAction: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('semantics: disabled button is not actionable or focusable', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const UndButton(label: 'Save', onPressed: null));
    expect(
      tester.getSemantics(find.byType(UndButton)),
      matchesSemantics(
        label: 'Save',
        isButton: true,
        hasEnabledState: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('semantics: semanticLabel overrides the visible text', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      UndButton(label: 'OK', semanticLabel: 'Confirm order', onPressed: () {}),
    );
    expect(
      tester.getSemantics(find.byType(UndButton)),
      isSemantics(label: 'Confirm order', isButton: true),
    );
    handle.dispose();
  });

  testWidgets('loading keeps focus, blocks activation and announces', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    final List<Map<dynamic, dynamic>> announcements = <Map<dynamic, dynamic>>[];
    tester.binding.defaultBinaryMessenger.setMockDecodedMessageHandler<dynamic>(
      SystemChannels.accessibility,
      (dynamic message) async {
        announcements.add(message as Map<dynamic, dynamic>);
      },
    );
    addTearDown(
      () => tester.binding.defaultBinaryMessenger
          .setMockDecodedMessageHandler<dynamic>(
            SystemChannels.accessibility,
            null,
          ),
    );
    int taps = 0;
    final FocusNode node = FocusNode();
    addTearDown(node.dispose);
    Widget build(bool loading) => UndButton(
      label: 'Pay',
      loading: loading,
      loadingLabel: 'Paying',
      focusNode: node,
      onPressed: () => taps++,
    );
    await pumpUnd(tester, build(false));
    node.requestFocus();
    await tester.pump();
    await pumpUnd(tester, build(true));
    await tester.pump();
    expect(node.hasFocus, isTrue);
    expect(find.byType(UndSpinner), findsOneWidget);
    expect(
      tester.getSemantics(find.byType(UndButton)),
      isSemantics(label: 'Pay', hint: 'Paying', isEnabled: true),
    );
    await tester.tap(find.byType(UndButton));
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pump();
    expect(taps, 0);
    expect(
      announcements.where(
        (Map<dynamic, dynamic> m) =>
            m['type'] == 'announce' &&
            (m['data'] as Map<dynamic, dynamic>)['message'] == 'Paying',
      ),
      isNotEmpty,
    );
    handle.dispose();
  });

  testWidgets('keyboard: Tab focuses, Enter and Space activate, ring shows', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    int taps = 0;
    await pumpUnd(tester, UndButton(label: 'Go', onPressed: () => taps++));
    expect(visibleFocusRing(), findsNothing);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(visibleFocusRing(), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pump();
    expect(taps, 2);
  });

  testWidgets('disabled button is skipped by Tab', (WidgetTester tester) async {
    useKeyboardHighlight();
    final FocusNode after = FocusNode();
    addTearDown(after.dispose);
    await pumpUnd(
      tester,
      Column(
        mainAxisSize: MainAxisSize.min,
        children: <Widget>[
          const UndButton(label: 'Off', onPressed: null),
          UndButton(label: 'On', focusNode: after, onPressed: () {}),
        ],
      ),
    );
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(after.hasFocus, isTrue);
  });

  testWidgets('hit target is at least 44 x 44, even for small buttons', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      UndButton(label: 'S', size: UndButtonSize.sm, onPressed: () {}),
    );
    final Size size = tester.getSize(find.byType(UndButton));
    expect(size.width, greaterThanOrEqualTo(44));
    expect(size.height, greaterThanOrEqualTo(44));
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  });

  testWidgets('press scales with a spring; reduced motion does not scale', (
    WidgetTester tester,
  ) async {
    Future<double> scaleWhilePressed({required bool reduced}) async {
      await pumpUnd(
        tester,
        UndButton(label: 'Press', onPressed: () {}),
        disableAnimations: reduced,
      );
      final TestGesture g = await tester.startGesture(
        tester.getCenter(find.byType(UndButton)),
      );
      await tester.pump(const Duration(milliseconds: 150));
      await tester.pump(const Duration(milliseconds: 150));
      final Transform t = tester.widget<Transform>(
        find.descendant(
          of: find.byType(UndButton),
          matching: find.byType(Transform),
        ),
      );
      await g.up();
      await tester.pumpAndSettle();
      return t.transform.entry(0, 0);
    }

    expect(await scaleWhilePressed(reduced: false), lessThan(1.0));
    expect(await scaleWhilePressed(reduced: true), 1.0);
  });

  testWidgets('every variant, tone and size renders in every theme', (
    WidgetTester tester,
  ) async {
    for (final UndThemeName theme in UndThemeName.values) {
      for (final UndThemeMode mode in <UndThemeMode>[
        UndThemeMode.light,
        UndThemeMode.dark,
      ]) {
        await pumpUnd(
          tester,
          Wrap(
            children: <Widget>[
              for (final UndButtonVariant v in UndButtonVariant.values)
                for (final UndTone t in UndTone.values)
                  for (final UndButtonSize s in UndButtonSize.values)
                    UndButton(
                      label: 'B',
                      variant: v,
                      tone: t,
                      size: s,
                      onPressed: t == UndTone.info ? null : () {},
                    ),
            ],
          ),
          theme: theme,
          mode: mode,
        );
        expect(tester.takeException(), isNull);
      }
    }
  });

  testWidgets('solid primary uses the accent tokens', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, UndButton(label: 'A', onPressed: () {}));
    final UndColors c = UndThemeData.of(UndThemeName.ujala).colors;
    final AnimatedContainer box = tester.widget(
      find.descendant(
        of: find.byType(UndButton),
        matching: find.byType(AnimatedContainer),
      ),
    );
    expect((box.decoration! as BoxDecoration).color, c.accentSolid);
    expect(tester.widget<Text>(find.text('A')).style, isNull);
    final RichTextFinderResult label = RichTextFinderResult(tester, 'A');
    expect(label.color, c.fgOnAccent);
  });

  testWidgets('RTL: start icon sits on the right', (WidgetTester tester) async {
    const Key icon = Key('icon');
    await pumpUnd(
      tester,
      UndButton(
        label: 'Next',
        startIcon: const SizedBox(key: icon, width: 16, height: 16),
        onPressed: () {},
      ),
      textDirection: TextDirection.rtl,
    );
    expect(
      tester.getCenter(find.byKey(icon)).dx,
      greaterThan(tester.getCenter(find.text('Next')).dx),
    );
  });

  testWidgets('text scale 2.0 grows the button without overflow', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      UndButton(label: 'Continue', onPressed: () {}),
      textScale: 2.0,
    );
    expect(tester.takeException(), isNull);
    expect(tester.getSize(find.text('Continue')).height, greaterThan(30));
    expect(
      tester.getSize(find.byType(UndButton)).height,
      greaterThanOrEqualTo(tester.getSize(find.text('Continue')).height),
    );
  });

  testWidgets('fullWidth stretches to the parent width', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      SizedBox(
        width: 320,
        child: UndButton(label: 'Wide', fullWidth: true, onPressed: () {}),
      ),
    );
    expect(tester.getSize(find.byType(UndButton)).width, 320);
  });
}

/// Reads the effective colour of a [Text] built inside a DefaultTextStyle.
class RichTextFinderResult {
  /// Looks up [text].
  RichTextFinderResult(WidgetTester tester, String text)
    : color = DefaultTextStyle.of(tester.element(find.text(text))).style.color;

  /// The resolved colour.
  final Color? color;
}
