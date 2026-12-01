import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

/// One of every component, the way an app screen would mix them.
Widget _gallery() {
  return SizedBox(
    width: 360,
    child: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        const UndText(
          'Settings',
          variant: UndTextVariant.headingLg,
          headingLevel: 1,
        ),
        const UndText(
          'Manage your neighbourhood alerts',
          tone: UndTextTone.muted,
        ),
        Wrap(
          spacing: 8,
          children: <Widget>[
            UndButton(label: 'Save', onPressed: () {}),
            UndButton(
              label: 'Cancel',
              variant: UndButtonVariant.outline,
              tone: UndTone.neutral,
              onPressed: () {},
            ),
            UndIconButton(
              icon: const SizedBox(width: 16, height: 16),
              semanticLabel: 'More',
              onPressed: () {},
            ),
          ],
        ),
        const UndBadge('New', tone: UndTone.primary),
        UndSwitch(value: true, onChanged: (_) {}, label: 'Push alerts'),
        UndCheckbox(value: false, onChanged: (_) {}, label: 'Email digest'),
        const UndTextField(label: 'City'),
        UndCard(
          onPressed: () {},
          semanticLabel: 'Open event',
          child: const UndText('Event'),
        ),
      ],
    ),
  );
}

void main() {
  for (final UndThemeName theme in UndThemeName.values) {
    for (final UndThemeMode mode in <UndThemeMode>[
      UndThemeMode.light,
      UndThemeMode.dark,
    ]) {
      testWidgets('${theme.name} ${mode.name}: targets, labels, contrast', (
        WidgetTester tester,
      ) async {
        final SemanticsHandle handle = tester.ensureSemantics();
        await pumpUnd(tester, _gallery(), theme: theme, mode: mode);
        await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
        await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
        await expectLater(tester, meetsGuideline(textContrastGuideline));
        handle.dispose();
      });
    }
  }

  testWidgets('RTL at 2x text: no overflow, targets still pass', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    tester.view.physicalSize = const Size(800, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await pumpUnd(
      tester,
      _gallery(),
      textDirection: TextDirection.rtl,
      textScale: 2.0,
    );
    expect(tester.takeException(), isNull);
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    handle.dispose();
  });
}
