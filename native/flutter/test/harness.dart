import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:und_ui/und_ui.dart';

/// Pumps [child] inside a minimal widgets-only app with an UND theme.
///
/// Uses [WidgetsApp] (no Material) so focus traversal, text-editing shortcuts
/// and localizations behave as in a real app.
Future<void> pumpUnd(
  WidgetTester tester,
  Widget child, {
  UndThemeName theme = UndThemeName.ujala,
  UndThemeMode mode = UndThemeMode.light,
  TextDirection textDirection = TextDirection.ltr,
  double textScale = 1.0,
  bool disableAnimations = false,
  bool highContrast = false,
  bool center = true,
}) async {
  await tester.pumpWidget(
    WidgetsApp(
      color: const Color(0xFF504FEC),
      builder: (BuildContext context, Widget? _) {
        return MediaQuery(
          data: MediaQuery.of(context).copyWith(
            textScaler: TextScaler.linear(textScale),
            disableAnimations: disableAnimations,
            highContrast: highContrast,
          ),
          child: Directionality(
            textDirection: textDirection,
            // Without a Navigator nothing owns focus, so key events would
            // go nowhere. An autofocusing scope plays the route's part.
            child: FocusScope(
              autofocus: true,
              child: UndThemeScope(
                theme: theme,
                mode: mode,
                child: Builder(
                  builder: (BuildContext context) => ColoredBox(
                    color: UndTheme.of(context).colors.bgCanvas,
                    child: center
                        ? Center(
                            child: Padding(
                              padding: const EdgeInsets.all(16),
                              child: child,
                            ),
                          )
                        : child,
                  ),
                ),
              ),
            ),
          ),
        );
      },
    ),
  );
}

/// Sets the highlight mode to keyboard traversal so focus rings show, as
/// they do after a Tab key press on desktop and web.
void useKeyboardHighlight() {
  FocusManager.instance.highlightStrategy =
      FocusHighlightStrategy.alwaysTraditional;
}

/// Restores automatic highlight detection.
void resetHighlight() {
  FocusManager.instance.highlightStrategy = FocusHighlightStrategy.automatic;
}

/// Finds the [UndFocusRing] that is currently painting.
Finder visibleFocusRing() =>
    find.byWidgetPredicate((Widget w) => w is UndFocusRing && w.visible);
