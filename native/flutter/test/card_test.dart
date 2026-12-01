import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

void main() {
  tearDown(resetHighlight);

  testWidgets('semantics: static card is a container with its own children', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      UndCard(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            const UndText('Title', headingLevel: 3),
            UndButton(label: 'Open', onPressed: () {}),
          ],
        ),
      ),
    );
    final SemanticsNode card = tester.getSemantics(find.byType(UndCard));
    expect(card, isNot(isSemantics(isButton: true)));
    expect(card.childrenCount, 2);
    expect(
      tester.getSemantics(find.byType(UndButton)),
      isSemantics(label: 'Open', isButton: true),
    );
    handle.dispose();
  });

  testWidgets('semantics: interactive card is one button', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      UndCard(
        onPressed: () {},
        semanticLabel: 'Monsoon drive, Saturday',
        child: const UndText('Monsoon drive'),
      ),
    );
    expect(
      tester.getSemantics(find.byType(UndCard)),
      matchesSemantics(
        label: 'Monsoon drive, Saturday',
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

  testWidgets('interactive card: tap, keyboard, focus ring', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    int taps = 0;
    await pumpUnd(
      tester,
      UndCard(onPressed: () => taps++, child: const UndText('Event')),
    );
    await tester.tap(find.byType(UndCard));
    await tester.pumpAndSettle();
    expect(taps, 1);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(visibleFocusRing(), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pump();
    expect(taps, 2);
  });

  testWidgets('interactive card fills its parent width', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      SizedBox(
        width: 300,
        child: UndCard(onPressed: () {}, child: const UndText('Wide')),
      ),
    );
    expect(tester.getSize(find.byType(UndCard)).width, 300);
  });

  testWidgets('padding is 16 on phones and 24 from 768 px', (
    WidgetTester tester,
  ) async {
    Future<double> leftInset(Size window) async {
      tester.view.physicalSize = window;
      tester.view.devicePixelRatio = 1;
      await pumpUnd(tester, const UndCard(child: UndText('Body')));
      return tester.getTopLeft(find.text('Body')).dx -
          tester.getTopLeft(find.byType(UndCard)).dx;
    }

    addTearDown(tester.view.reset);
    expect(await leftInset(const Size(400, 800)), 16);
    expect(await leftInset(const Size(1024, 800)), 24);
  });

  testWidgets('RTL mirrors directional padding', (WidgetTester tester) async {
    await pumpUnd(
      tester,
      const SizedBox(
        width: 300,
        child: UndCard(
          padding: EdgeInsetsDirectional.only(start: 40, end: 8),
          child: SizedBox(height: 10, width: double.infinity),
        ),
      ),
      textDirection: TextDirection.rtl,
    );
    final Rect card = tester.getRect(find.byType(UndCard));
    final Rect content = tester.getRect(
      find.descendant(
        of: find.byType(UndCard),
        matching: find.byType(SizedBox).last,
      ),
    );
    expect(card.right - content.right, 40);
    expect(content.left - card.left, 8);
  });

  testWidgets('every variant renders in every theme, light and dark', (
    WidgetTester tester,
  ) async {
    for (final UndThemeName theme in UndThemeName.values) {
      for (final UndThemeMode mode in <UndThemeMode>[
        UndThemeMode.light,
        UndThemeMode.dark,
      ]) {
        await pumpUnd(
          tester,
          Column(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              for (final UndCardVariant v in UndCardVariant.values)
                UndCard(variant: v, child: const UndText('Card')),
            ],
          ),
          theme: theme,
          mode: mode,
          textScale: 2.0,
        );
        expect(tester.takeException(), isNull);
      }
    }
  });
}
