import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

import 'harness.dart';

Widget _field({
  TextEditingController? controller,
  FocusNode? focusNode,
  String? errorText,
  String? description,
  bool enabled = true,
  bool isRequired = false,
  String? placeholder,
  int? maxLength,
  ValueChanged<String>? onChanged,
}) {
  return SizedBox(
    width: 320,
    child: UndTextField(
      label: 'Email',
      controller: controller,
      focusNode: focusNode,
      errorText: errorText,
      description: description,
      enabled: enabled,
      isRequired: isRequired,
      placeholder: placeholder,
      maxLength: maxLength,
      onChanged: onChanged,
      autofillHints: const <String>[AutofillHints.email],
    ),
  );
}

SemanticsNode _fieldNode(WidgetTester tester) => tester.getSemantics(
  find
      .descendant(
        of: find.byType(UndTextField),
        matching: find.byType(MouseRegion),
      )
      .first,
);

void main() {
  tearDown(resetHighlight);

  testWidgets('semantics: label, hint, required, text field', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(
      tester,
      _field(description: 'We never share it', isRequired: true),
    );
    expect(
      _fieldNode(tester),
      isSemantics(
        label: 'Email',
        hint: 'We never share it',
        isTextField: true,
        isFocusable: true,
        hasRequiredState: true,
        isRequired: true,
        hasTapAction: true,
      ),
    );
    // The visible label is not read a second time.
    expect(find.bySemanticsLabel('Email'), findsOneWidget);
    handle.dispose();
  });

  testWidgets('semantics: error marks the field invalid and is announced', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, _field(errorText: 'Enter a valid email'));
    final SemanticsData data = _fieldNode(tester).getSemanticsData();
    expect(data.validationResult, SemanticsValidationResult.invalid);
    expect(data.hint, 'Error: Enter a valid email');
    expect(
      tester.getSemantics(
        find
            .descendant(
              of: find.byType(UndErrorText),
              matching: find.byType(Semantics),
            )
            .first,
      ),
      isSemantics(label: 'Error: Enter a valid email', isLiveRegion: true),
    );
    handle.dispose();
  });

  testWidgets('semantics: focused field exposes editing actions', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    final TextEditingController controller = TextEditingController(
      text: 'a@b.in',
    );
    addTearDown(controller.dispose);
    await pumpUnd(tester, _field(controller: controller));
    await tester.tap(find.byType(EditableText));
    await tester.pump();
    expect(
      _fieldNode(tester),
      isSemantics(
        label: 'Email',
        value: 'a@b.in',
        isTextField: true,
        isFocused: true,
        hasSetTextAction: true,
      ),
    );
    handle.dispose();
  });

  testWidgets('typing updates the controller and onChanged', (
    WidgetTester tester,
  ) async {
    final List<String> changes = <String>[];
    await pumpUnd(tester, _field(onChanged: changes.add));
    await tester.enterText(find.byType(EditableText), 'mayank@example.in');
    await tester.pump();
    expect(changes.last, 'mayank@example.in');
  });

  testWidgets('placeholder hides once there is text', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, _field(placeholder: 'name@example.in'));
    expect(find.text('name@example.in'), findsOneWidget);
    await tester.enterText(find.byType(EditableText), 'x');
    await tester.pump();
    expect(find.text('name@example.in'), findsNothing);
  });

  testWidgets('maxLength limits input', (WidgetTester tester) async {
    final TextEditingController controller = TextEditingController();
    addTearDown(controller.dispose);
    await pumpUnd(tester, _field(controller: controller, maxLength: 3));
    await tester.enterText(find.byType(EditableText), 'abcdef');
    await tester.pump();
    expect(controller.text, 'abc');
  });

  testWidgets('keyboard: Tab focuses the field and shows the ring', (
    WidgetTester tester,
  ) async {
    useKeyboardHighlight();
    final FocusNode node = FocusNode();
    addTearDown(node.dispose);
    await pumpUnd(tester, _field(focusNode: node));
    expect(visibleFocusRing(), findsNothing);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(node.hasFocus, isTrue);
    expect(visibleFocusRing(), findsOneWidget);
  });

  testWidgets('disabled field cannot take focus', (WidgetTester tester) async {
    final FocusNode node = FocusNode();
    addTearDown(node.dispose);
    await pumpUnd(tester, _field(focusNode: node, enabled: false));
    await tester.tap(find.byType(UndTextField), warnIfMissed: false);
    await tester.sendKeyEvent(LogicalKeyboardKey.tab);
    await tester.pump();
    expect(node.hasFocus, isFalse);
  });

  testWidgets('field box is at least 44 px tall and tappable', (
    WidgetTester tester,
  ) async {
    final SemanticsHandle handle = tester.ensureSemantics();
    await pumpUnd(tester, _field());
    expect(
      tester
          .getSize(
            find.descendant(
              of: find.byType(UndTextField),
              matching: find.byType(AnimatedContainer),
            ),
          )
          .height,
      greaterThanOrEqualTo(44),
    );
    await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    handle.dispose();
  });

  testWidgets('text scale reaches the editable text', (
    WidgetTester tester,
  ) async {
    await pumpUnd(tester, _field(description: 'Hint'), textScale: 2.0);
    expect(tester.takeException(), isNull);
    final EditableText editable = tester.widget(find.byType(EditableText));
    expect(editable.textScaler, const TextScaler.linear(2.0));
  });

  testWidgets('RTL: text and padding follow the direction', (
    WidgetTester tester,
  ) async {
    await pumpUnd(
      tester,
      SizedBox(
        width: 320,
        child: UndTextField(
          label: 'नाम',
          prefix: const SizedBox(key: Key('prefix'), width: 16, height: 16),
          controller: TextEditingController(text: 'مرحبا'),
        ),
      ),
      textDirection: TextDirection.rtl,
    );
    final RenderEditable editable = tester.renderObject<RenderEditable>(
      find.descendant(
        of: find.byType(EditableText),
        matching: find.byWidgetPredicate(
          (Widget w) => w.runtimeType.toString() == '_Editable',
        ),
      ),
    );
    expect(editable.textDirection, TextDirection.rtl);
    expect(
      tester.getCenter(find.byKey(const Key('prefix'))).dx,
      greaterThan(tester.getCenter(find.byType(EditableText)).dx),
    );
  });

  testWidgets('renders in every theme, light and dark, with all states', (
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
              _field(description: 'd'),
              _field(errorText: 'e'),
              _field(enabled: false),
            ],
          ),
          theme: theme,
          mode: mode,
        );
        expect(tester.takeException(), isNull);
      }
    }
  });
}
