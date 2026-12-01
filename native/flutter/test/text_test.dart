import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

TextStyle _styleOf(WidgetTester tester, String text) =>
    tester.widget<Text>(find.text(text)).style!;

void main() {
  testWidgets('uses the type ramp and tone colours', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const Column(
        mainAxisSize: MainAxisSize.min,
        children: <Widget>[
          UndText('Big', variant: UndTextVariant.headingXl),
          UndText('Quiet', tone: UndTextTone.muted),
        ],
      ),
    );
    final UndColors c = UndThemeData.of(UndThemeName.ujala).colors;
    expect(_styleOf(tester, 'Big').fontSize, 26);
    expect(_styleOf(tester, 'Big').fontWeight, FontWeight.w600);
    expect(_styleOf(tester, 'Quiet').color, c.fgMuted);
    expect(_styleOf(tester, 'Quiet').fontSize, 16);
  });

  testWidgets('Indic text gets taller line height and no tracking', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const Column(
        mainAxisSize: MainAxisSize.min,
        children: <Widget>[
          UndText('नमस्ते दुनिया', variant: UndTextVariant.labelSm),
          UndText('Hello', variant: UndTextVariant.labelSm),
        ],
      ),
    );
    final TextStyle hindi = _styleOf(tester, 'नमस्ते दुनिया');
    final TextStyle latin = _styleOf(tester, 'Hello');
    expect(hindi.height, 1.5);
    expect(hindi.letterSpacing, 0);
    expect(latin.height, 1.25);
    expect(latin.letterSpacing, 0.12);
    expect(UndText.containsIndic('தமிழ்'), isTrue);
    expect(UndText.containsIndic('abc'), isFalse);
  });

  testWidgets('semantics: headings expose header and level', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      const UndText(
        'Settings',
        variant: UndTextVariant.headingLg,
        headingLevel: 2,
      ),
    );
    final SemanticsNode node = tester.getSemantics(find.byType(UndText));
    expect(node, isSemantics(label: 'Settings', isHeader: true));
    expect(node.getSemanticsData().headingLevel, 2);
    handle.dispose();
  });

  testWidgets('semantics: body text is plain text, not a heading', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const UndText('Body copy'));
    expect(find.bySemanticsLabel('Body copy'), findsOneWidget);
    expect(
      tester.getSemantics(find.text('Body copy')),
      isNot(isSemantics(isHeader: true)),
    );
    handle.dispose();
  });

  testWidgets('scales with the user text size (never clamped)', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const UndText('Scale me'), textScale: 2.0);
    final RenderParagraph p = tester.renderObject(find.text('Scale me'));
    expect(p.textScaler, const TextScaler.linear(2.0));
    expect(
      tester.getSize(find.text('Scale me')).height,
      greaterThanOrEqualTo(48),
    );
  });

  testWidgets('RTL: start alignment follows the text direction', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const SizedBox(
        width: 300,
        child: UndText('مرحبا', textAlign: TextAlign.start),
      ),
      textDirection: TextDirection.rtl,
    );
    final RenderParagraph p = tester.renderObject(find.text('مرحبا'));
    expect(p.textDirection, TextDirection.rtl);
  });
}
