import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

const Widget _icon = SizedBox(width: 16, height: 16);

void main() {
  tearDown(resetHighlight);

  testWidgets('semantics: named by semanticLabel', (WidgetTester tester) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      UndIconButton(icon: _icon, semanticLabel: 'Close', onPressed: () {}),
    );
    expect(
      tester.getSemantics(find.byType(UndIconButton)),
      matchesSemantics(
        label: 'Close',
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

  testWidgets('visual is square, hit target is 44 x 44 for sm', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      UndIconButton(
        icon: _icon,
        semanticLabel: 'Menu',
        size: UndButtonSize.sm,
        onPressed: () {},
      ),
    );
    final Size visual = tester.getSize(
      find.descendant(
        of: find.byType(UndIconButton),
        matching: find.byType(AnimatedContainer),
      ),
    );
    expect(visual, const Size(32, 32));
    expect(tester.getSize(find.byType(UndIconButton)), const Size(44, 44));
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  });

  testWidgets('tapping the edge of the 44 px target activates', (
    WidgetTester tester,
  ) async {
    int taps = 0;
    await pumpUnd(
      tester,
      UndIconButton(
        icon: _icon,
        semanticLabel: 'Menu',
        size: UndButtonSize.sm,
        onPressed: () => taps++,
      ),
    );
    final Rect r = tester.getRect(find.byType(UndIconButton));
    await tester.tapAt(r.topLeft + const Offset(2, 2));
    await tester.pumpAndSettle();
    expect(taps, 1);
  });

  testWidgets('keyboard activation and focus ring', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    int taps = 0;
    await pumpUnd(
      tester,
      UndIconButton(icon: _icon, semanticLabel: 'Add', onPressed: () => taps++),
    );
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(visibleFocusRing(), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pump();
    expect(taps, 1);
  });

  testWidgets('disabled icon button', (WidgetTester tester) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      const UndIconButton(icon: _icon, semanticLabel: 'Add', onPressed: null),
    );
    expect(
      tester.getSemantics(find.byType(UndIconButton)),
      matchesSemantics(
        label: 'Add',
        isButton: true,
        hasEnabledState: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('renders in RTL and at 2x text', (WidgetTester tester) async {
    await pumpUnd(
      tester,
      UndIconButton(icon: _icon, semanticLabel: 'Back', onPressed: () {}),
      textDirection: TextDirection.rtl,
      textScale: 2.0,
    );
    expect(tester.takeException(), isNull);
    expect(tester.getSize(find.byType(UndIconButton)), const Size(44, 44));
  });
}
