import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';
import 'package:und_ui_example/main.dart';

void main() {
  testWidgets('gallery renders and switches theme', (
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(1200, 4000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const GalleryApp());
    await tester.pumpAndSettle();
    expect(find.text('UND UI for Flutter'), findsOneWidget);
    expect(tester.takeException(), isNull);

    await tester.tap(find.text('Neem'));
    await tester.pumpAndSettle();
    final UndThemeData theme = UndTheme.of(
      tester.element(find.text('UND UI for Flutter')),
    );
    expect(theme.name, UndThemeName.neem);
  });

  testWidgets('form validates on submit', (WidgetTester tester) async {
    tester.view.physicalSize = const Size(1200, 4000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const GalleryApp());
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save'));
    await tester.pump();
    expect(find.text('Enter an email like name@example.in'), findsOneWidget);
  });
}
