import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

void main() {
  testWidgets('semantics: static text, not focusable or actionable', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const UndBadge('Beta', tone: UndTone.info));
    expect(
      tester.getSemantics(find.byType(UndBadge)),
      matchesSemantics(label: 'Beta', textDirection: TextDirection.ltr),
    );
    handle.dispose();
  });

  testWidgets('semantics: semanticLabel gives counts their meaning', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      const UndBadge(
        '3',
        tone: UndTone.danger,
        variant: UndBadgeVariant.solid,
        semanticLabel: '3 unread notifications',
      ),
    );
    expect(
      tester.getSemantics(find.byType(UndBadge)),
      matchesSemantics(label: '3 unread notifications'),
    );
    handle.dispose();
  });

  testWidgets('tone colours come from the status tokens', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const UndBadge(
        'Done',
        tone: UndTone.success,
        variant: UndBadgeVariant.solid,
      ),
    );
    final UndColors c = UndThemeData.of(UndThemeName.ujala).colors;
    final Container box = tester.widget<Container>(
      find
          .descendant(
            of: find.byType(UndBadge),
            matching: find.byType(Container),
          )
          .first,
    );
    expect((box.decoration! as BoxDecoration).color, c.statusSuccessSolid);
    expect(
      tester.widget<Text>(find.text('Done')).style!.color,
      c.statusSuccessOnSolid,
    );
  });

  testWidgets('all tones, variants and sizes render in every theme, RTL', (
    WidgetTester tester,
  ) async {
    for (final UndThemeName theme in UndThemeName.values) {
      await pumpUnd(
        tester,
        Wrap(
          children: <Widget>[
            for (final UndTone t in UndTone.values)
              for (final UndBadgeVariant v in UndBadgeVariant.values)
                for (final UndBadgeSize s in UndBadgeSize.values)
                  UndBadge('नया', tone: t, variant: v, size: s, dot: true),
          ],
        ),
        theme: theme,
        mode: UndThemeMode.dark,
        textDirection: TextDirection.rtl,
      );
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('RTL puts the dot on the right of the text', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const UndBadge('Live', dot: true),
      textDirection: TextDirection.rtl,
    );
    final Finder dot = find
        .descendant(of: find.byType(UndBadge), matching: find.byType(Container))
        .last;
    expect(
      tester.getCenter(dot).dx,
      greaterThan(tester.getCenter(find.text('Live')).dx),
    );
  });

  testWidgets('grows with text scale 2.0 without overflow', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const UndBadge('Featured'), textScale: 2.0);
    expect(tester.takeException(), isNull);
    expect(tester.getSize(find.byType(UndBadge)).height, greaterThan(24));
  });
}
