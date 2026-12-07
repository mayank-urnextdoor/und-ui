import 'package:flutter/widgets.dart';

import '../tokens/tokens.dart';

/// How a [UndThemeScope] picks light or dark colours.
enum UndThemeMode {
  /// Follow the platform brightness (`MediaQuery.platformBrightnessOf`).
  system,

  /// Always use the light colours (ignored by dark-only themes such as Raat).
  light,

  /// Always use the dark colours.
  dark,
}

/// Provides [UndThemeData] to every UND UI widget below it.
///
/// This is a plain [InheritedWidget], so `und_ui` needs no Material or
/// Cupertino theme. Most apps use [UndThemeScope], which resolves brightness
/// and contrast from [MediaQuery] and animates theme changes. Use [UndTheme]
/// directly when you already have a resolved [UndThemeData].
class UndTheme extends InheritedWidget {
  /// Creates a theme provider for [data].
  const UndTheme({super.key, required this.data, required super.child});

  /// The theme for the subtree.
  final UndThemeData data;

  /// The nearest theme, or `null` if there is none.
  static UndThemeData? maybeOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<UndTheme>()?.data;

  /// The nearest theme.
  ///
  /// Without an ancestor [UndTheme] this falls back to Neutral, resolved for
  /// the current platform brightness and contrast settings, so widgets always
  /// render with valid tokens.
  static UndThemeData of(BuildContext context) {
    final UndThemeData? data = maybeOf(context);
    if (data != null) {
      return data;
    }
    return UndThemeData.of(
      UndThemeName.neutral,
      brightness:
          MediaQuery.maybePlatformBrightnessOf(context) ?? Brightness.light,
      highContrast: MediaQuery.maybeHighContrastOf(context) ?? false,
    );
  }

  @override
  bool updateShouldNotify(UndTheme oldWidget) => data != oldWidget.data;
}

/// The recommended root for UND UI: picks one of the 14 themes, resolves
/// light or dark and high contrast, and animates between themes.
///
/// It also sets [DefaultTextStyle], [IconTheme] and [DefaultSelectionStyle]
/// from the theme, so plain [Text] and [EditableText] widgets match.
///
/// ```dart
/// UndThemeScope(
///   theme: UndThemeName.neem,
///   mode: UndThemeMode.system,
///   child: MyScreen(),
/// )
/// ```
class UndThemeScope extends StatelessWidget {
  /// Creates a themed subtree.
  const UndThemeScope({
    super.key,
    this.theme = UndThemeName.neutral,
    this.mode = UndThemeMode.system,
    this.highContrast,
    this.density,
    this.duration,
    required this.child,
  });

  /// Which of the 14 UND themes to use. Defaults to Neutral.
  final UndThemeName theme;

  /// Light, dark or follow the platform.
  final UndThemeMode mode;

  /// Forces the "contrast more" colours on or off. `null` follows
  /// `MediaQuery.highContrastOf` (iOS Increase Contrast, Android high
  /// contrast text, Windows contrast themes where reported).
  final bool? highContrast;

  /// Overrides the theme's density. `null` keeps the theme default
  /// (compact for Sutra, comfortable for the others).
  final UndDensity? density;

  /// Length of the cross-fade when the theme changes. `null` uses the theme's
  /// `motion.durationFast`. Always instant under reduced motion.
  final Duration? duration;

  /// The subtree.
  final Widget child;

  /// Resolves the [UndThemeData] this scope would provide in [context].
  UndThemeData resolve(BuildContext context) {
    final Brightness brightness = switch (mode) {
      UndThemeMode.light => Brightness.light,
      UndThemeMode.dark => Brightness.dark,
      UndThemeMode.system =>
        MediaQuery.maybePlatformBrightnessOf(context) ?? Brightness.light,
    };
    final bool contrast =
        highContrast ?? MediaQuery.maybeHighContrastOf(context) ?? false;
    UndThemeData data = UndThemeData.of(
      theme,
      brightness: brightness,
      highContrast: contrast,
    );
    if (density != null) {
      data = data.copyWith(density: density);
    }
    return data;
  }

  @override
  Widget build(BuildContext context) {
    final UndThemeData data = resolve(context);
    return AnimatedUndTheme(
      data: data,
      duration: duration ?? data.motion.durationFast,
      child: _UndDefaults(child: child),
    );
  }
}

/// Sets the widgets-layer defaults (text style, icon colour, selection
/// colours) from the nearest [UndTheme].
class _UndDefaults extends StatelessWidget {
  const _UndDefaults({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndColors c = theme.colors;
    return DefaultTextStyle(
      style: theme.textStyle(UndTypography.bodyMd).copyWith(color: c.fgDefault),
      child: IconTheme(
        data: IconThemeData(color: c.fgDefault, size: UndIconSize.md),
        child: DefaultSelectionStyle(
          cursorColor: c.accentSolid,
          selectionColor: c.selectionBg,
          child: child,
        ),
      ),
    );
  }
}

/// Animates [UndThemeData] changes with [UndThemeData.lerp].
///
/// Under reduced motion (`MediaQuery.disableAnimationsOf`) the change is
/// instant.
class AnimatedUndTheme extends StatelessWidget {
  /// Creates an animated theme provider.
  const AnimatedUndTheme({
    super.key,
    required this.data,
    this.duration = const Duration(milliseconds: 175),
    this.curve = const Cubic(0.2, 0.0, 0.0, 1.0),
    required this.child,
  });

  /// Target theme.
  final UndThemeData data;

  /// Cross-fade length.
  final Duration duration;

  /// Cross-fade curve. Defaults to the UND `ease-move` curve.
  final Curve curve;

  /// The subtree.
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final bool reduced = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    return _AnimatedUndTheme(
      data: data,
      duration: reduced ? Duration.zero : duration,
      curve: curve,
      child: child,
    );
  }
}

class _AnimatedUndTheme extends ImplicitlyAnimatedWidget {
  const _AnimatedUndTheme({
    required this.data,
    required super.duration,
    super.curve,
    required this.child,
  });

  final UndThemeData data;
  final Widget child;

  @override
  AnimatedWidgetBaseState<_AnimatedUndTheme> createState() =>
      _AnimatedUndThemeState();
}

class _AnimatedUndThemeState
    extends AnimatedWidgetBaseState<_AnimatedUndTheme> {
  _UndThemeDataTween? _data;

  @override
  void forEachTween(TweenVisitor<dynamic> visitor) {
    _data =
        visitor(
              _data,
              widget.data,
              (dynamic value) =>
                  _UndThemeDataTween(begin: value as UndThemeData),
            )
            as _UndThemeDataTween?;
  }

  @override
  Widget build(BuildContext context) {
    return UndTheme(data: _data!.evaluate(animation), child: widget.child);
  }
}

class _UndThemeDataTween extends Tween<UndThemeData> {
  _UndThemeDataTween({super.begin});

  @override
  UndThemeData lerp(double t) => begin!.lerp(end!, t);
}

/// Convenience accessors on [UndThemeData] used by every UND widget.
extension UndThemeDataX on UndThemeData {
  /// Whether this theme renders dark surfaces (derived from the canvas).
  Brightness get brightness => colors.bgCanvas.computeLuminance() < 0.4
      ? Brightness.dark
      : Brightness.light;

  /// Applies the theme's font family (with fallbacks) for [role] to [style].
  ///
  /// [role] is one of `body`, `heading`, `display` or `code`.
  TextStyle textStyle(TextStyle style, {String role = 'body'}) {
    final List<String> families =
        fontFamilies[role] ?? fontFamilies['body'] ?? const <String>[];
    if (families.isEmpty) {
      return style;
    }
    return style.copyWith(
      fontFamily: families.first,
      fontFamilyFallback: families.sublist(1),
    );
  }
}
