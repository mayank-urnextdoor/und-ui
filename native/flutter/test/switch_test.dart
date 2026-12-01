import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

/// A switch that owns its value, like an app would.
class _Host extends StatefulWidget {
  const _Host({super.key, this.initial = false, this.label = 'Wi-Fi'});

  final bool initial;
  final String? label;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  late bool value = widget.initial;

  @override
  Widget build(BuildContext context) => UndSwitch(
    value: value,
    label: widget.label,
    semanticLabel: widget.label == null ? 'Dark mode' : null,
    onChanged: (bool v) => setState(() => value = v),
  );
}

Rect _thumb(WidgetTester tester) => tester.getRect(
  find
      .descendant(of: find.byType(UndSwitch), matching: find.byType(Container))
      .last,
);

Rect _track(WidgetTester tester) => tester.getRect(
  find
      .descendant(of: find.byType(UndSwitch), matching: find.byType(Container))
      .first,
);

void main() {
  tearDown(resetHighlight);

  testWidgets('semantics: toggled state, label, actions', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const _Host(initial: true));
    expect(
      tester.getSemantics(find.byType(UndSwitch)),
      matchesSemantics(
        label: 'Wi-Fi',
        hasToggledState: true,
        isToggled: true,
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

  testWidgets('semantics: disabled and unlabeled-visual switch', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      const UndSwitch(value: false, onChanged: null, semanticLabel: 'Sync'),
    );
    expect(
      tester.getSemantics(find.byType(UndSwitch)),
      matchesSemantics(
        label: 'Sync',
        hasToggledState: true,
        hasEnabledState: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('tapping the track or the label toggles', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const _Host());
    await tester.tap(find.text('Wi-Fi'));
    await tester.pumpAndSettle();
    expect(tester.widget<UndSwitch>(find.byType(UndSwitch)).value, isTrue);
    await tester.tapAt(_track(tester).center);
    await tester.pumpAndSettle();
    expect(tester.widget<UndSwitch>(find.byType(UndSwitch)).value, isFalse);
  });

  testWidgets('keyboard: Space and Enter toggle, ring shows', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    await pumpUnd(tester, const _Host());
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(visibleFocusRing(), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pumpAndSettle();
    expect(tester.widget<UndSwitch>(find.byType(UndSwitch)).value, isTrue);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pumpAndSettle();
    expect(tester.widget<UndSwitch>(find.byType(UndSwitch)).value, isFalse);
  });

  testWidgets('thumb springs over time; instant under reduced motion', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const _Host(label: null));
    final double offX = _thumb(tester).center.dx;
    await tester.tap(find.byType(UndSwitch));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 16));
    expect(tester.hasRunningAnimations, isTrue);
    await tester.pumpAndSettle();
    final double onX = _thumb(tester).center.dx;
    expect(onX, greaterThan(offX));

    await pumpUnd(
      tester,
      _Host(key: UniqueKey(), label: null),
      disableAnimations: true,
    );
    await tester.tap(find.byType(UndSwitch));
    await tester.pump();
    expect(_thumb(tester).center.dx, closeTo(onX, 0.01));
    expect(tester.hasRunningAnimations, isFalse);
  });

  testWidgets('RTL: the on position is on the left', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      const _Host(initial: true, label: null),
      textDirection: TextDirection.rtl,
    );
    final Rect track = _track(tester);
    expect(_thumb(tester).center.dx, lessThan(track.center.dx));
  });

  testWidgets('44 px target and text scaling', (WidgetTester tester) async {
    await pumpUnd(tester, const _Host(), textScale: 2.0);
    expect(tester.takeException(), isNull);
    expect(
      tester.getSize(find.byType(UndSwitch)).height,
      greaterThanOrEqualTo(44),
    );
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  });

  testWidgets('renders in every theme and density', (
    WidgetTester tester,
  ) async {
    for (final UndThemeName theme in UndThemeName.values) {
      await pumpUnd(
        tester,
        const Column(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            _Host(),
            _Host(initial: true),
            UndSwitch(value: true, onChanged: null, label: 'Off'),
          ],
        ),
        theme: theme,
        mode: UndThemeMode.dark,
      );
      expect(tester.takeException(), isNull);
    }
  });
}
