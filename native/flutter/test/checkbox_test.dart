import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

class _Host extends StatefulWidget {
  const _Host({super.key, this.initial = false, this.tristate = false});

  final bool? initial;
  final bool tristate;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  late bool? value = widget.initial;

  @override
  Widget build(BuildContext context) => UndCheckbox(
    value: value,
    tristate: widget.tristate,
    label: 'Accept terms',
    description: 'You can withdraw at any time',
    onChanged: (bool? v) => setState(() => value = v),
  );
}

bool? _value(WidgetTester tester) =>
    tester.widget<UndCheckbox>(find.byType(UndCheckbox)).value;

void main() {
  tearDown(resetHighlight);

  testWidgets('semantics: checked state, label and description as hint', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const _Host(initial: true));
    expect(
      tester.getSemantics(find.byType(UndCheckbox)),
      matchesSemantics(
        label: 'Accept terms',
        hint: 'You can withdraw at any time',
        hasCheckedState: true,
        isChecked: true,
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

  testWidgets('semantics: mixed state', (WidgetTester tester) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, const _Host(initial: null, tristate: true));
    expect(
      tester.getSemantics(find.byType(UndCheckbox)),
      isSemantics(
        hasCheckedState: true,
        isChecked: false,
        isCheckStateMixed: true,
      ),
    );
    handle.dispose();
  });

  testWidgets('semantics: error marks invalid and is a live region', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      UndCheckbox(
        value: false,
        label: 'Accept terms',
        errorText: 'Required',
        onChanged: (_) {},
      ),
    );
    final SemanticsNode node = tester.getSemantics(
      find.descendant(
        of: find.byType(UndCheckbox),
        matching: find.byType(UndPressable),
      ),
    );
    expect(
      node.getSemanticsData().validationResult,
      SemanticsValidationResult.invalid,
    );
    expect(
      tester.getSemantics(
        find
            .descendant(
              of: find.byType(UndErrorText),
              matching: find.byType(Semantics),
            )
            .first,
      ),
      matchesSemantics(
        label: 'Error: Required',
        isLiveRegion: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('semantics: disabled checkbox', (WidgetTester tester) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      const UndCheckbox(value: true, onChanged: null, label: 'Locked'),
    );
    expect(
      tester.getSemantics(find.byType(UndCheckbox)),
      matchesSemantics(
        label: 'Locked',
        hasCheckedState: true,
        isChecked: true,
        hasEnabledState: true,
        textDirection: TextDirection.ltr,
      ),
    );
    handle.dispose();
  });

  testWidgets('tapping the label toggles; mixed goes to checked', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const _Host(initial: null, tristate: true));
    await tester.tap(find.text('Accept terms'));
    await tester.pumpAndSettle();
    expect(_value(tester), isTrue);
    await tester.tap(find.text('Accept terms'));
    await tester.pumpAndSettle();
    expect(_value(tester), isFalse);
    await tester.tap(find.text('Accept terms'));
    await tester.pumpAndSettle();
    expect(_value(tester), isTrue);
  });

  testWidgets('keyboard: Space toggles, Enter does not (APG)', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    await pumpUnd(tester, const _Host());
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(visibleFocusRing(), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pumpAndSettle();
    expect(_value(tester), isFalse);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pumpAndSettle();
    expect(_value(tester), isTrue);
  });

  testWidgets('check animates, or is instant under reduced motion', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const _Host());
    await tester.tap(find.byType(UndCheckbox));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 16));
    expect(tester.hasRunningAnimations, isTrue);
    await tester.pumpAndSettle();

    await pumpUnd(tester, _Host(key: UniqueKey()), disableAnimations: true);
    await tester.tap(find.byType(UndCheckbox));
    await tester.pump();
    expect(_value(tester), isTrue);
    expect(tester.hasRunningAnimations, isFalse);
  });

  testWidgets('RTL: the box sits at the start (right)', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, const _Host(), textDirection: TextDirection.rtl);
    final Rect label = tester.getRect(find.text('Accept terms'));
    final Rect box = tester.getRect(
      find
          .descendant(
            of: find.byType(UndCheckbox),
            matching: find.byType(Container),
          )
          .first,
    );
    expect(box.center.dx, greaterThan(label.right));
  });

  testWidgets('44 px target and text scale 2.0', (WidgetTester tester) async {
    await pumpUnd(tester, const _Host(initial: true), textScale: 2.0);
    expect(tester.takeException(), isNull);
    expect(
      tester.getSize(find.byType(UndCheckbox)).height,
      greaterThanOrEqualTo(44),
    );
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  });

  testWidgets('renders in every theme', (WidgetTester tester) async {
    for (final UndThemeName theme in UndThemeName.values) {
      await pumpUnd(
        tester,
        Column(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            const _Host(),
            const _Host(initial: true),
            const _Host(initial: null, tristate: true),
            UndCheckbox(
              value: false,
              label: 'Bad',
              errorText: 'Fix me',
              onChanged: (_) {},
            ),
            const UndCheckbox(value: true, onChanged: null, label: 'Off'),
          ],
        ),
        theme: theme,
      );
      expect(tester.takeException(), isNull);
    }
  });
}
