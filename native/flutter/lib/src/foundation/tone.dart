import 'dart:ui' show Color;

import '../tokens/tokens.dart';

/// Colour intent shared by buttons and badges.
enum UndTone {
  /// Neutral chrome (no colour meaning).
  neutral,

  /// The theme accent. Default for buttons.
  primary,

  /// Destructive or error.
  danger,

  /// Positive outcome.
  success,

  /// Needs attention.
  warning,

  /// Informational.
  info,
}

/// The semantic colour roles for one [UndTone], resolved from [UndColors].
class UndToneColors {
  /// Creates a resolved tone palette.
  const UndToneColors({
    required this.solid,
    required this.solidHover,
    required this.onSolid,
    required this.bg,
    required this.bgHover,
    required this.bgActive,
    required this.border,
    required this.fg,
  });

  /// Solid fill (step 9).
  final Color solid;

  /// Solid fill when hovered or pressed (step 10).
  final Color solidHover;

  /// Text and icons on [solid].
  final Color onSolid;

  /// Subtle fill (step 3).
  final Color bg;

  /// Subtle fill when hovered (step 4).
  final Color bgHover;

  /// Subtle fill when pressed (step 5).
  final Color bgActive;

  /// Outline (step 7).
  final Color border;

  /// Text and icons on transparent or subtle backgrounds (step 11).
  final Color fg;

  /// Resolves [tone] against [c].
  static UndToneColors resolve(UndColors c, UndTone tone) {
    switch (tone) {
      case UndTone.neutral:
        return UndToneColors(
          solid: c.bgInverse,
          solidHover: Color.lerp(c.bgInverse, c.fgInverse, 0.14)!,
          onSolid: c.fgInverse,
          bg: c.bgMuted,
          bgHover: c.bgMutedHover,
          bgActive: c.bgMutedActive,
          border: c.borderDefault,
          fg: c.fgDefault,
        );
      case UndTone.primary:
        return UndToneColors(
          solid: c.accentSolid,
          solidHover: c.accentSolidHover,
          onSolid: c.fgOnAccent,
          bg: c.accentBg,
          bgHover: c.accentBgHover,
          bgActive: c.accentBgActive,
          border: c.accentBorder,
          fg: c.accentFg,
        );
      case UndTone.danger:
        return UndToneColors(
          solid: c.statusDangerSolid,
          solidHover: c.statusDangerSolidHover,
          onSolid: c.statusDangerOnSolid,
          bg: c.statusDangerBg,
          bgHover: c.statusDangerBgHover,
          bgActive: Color.lerp(
            c.statusDangerBgHover,
            c.statusDangerBorder,
            0.35,
          )!,
          border: c.statusDangerBorder,
          fg: c.statusDangerFg,
        );
      case UndTone.success:
        return UndToneColors(
          solid: c.statusSuccessSolid,
          solidHover: c.statusSuccessSolidHover,
          onSolid: c.statusSuccessOnSolid,
          bg: c.statusSuccessBg,
          bgHover: c.statusSuccessBgHover,
          bgActive: Color.lerp(
            c.statusSuccessBgHover,
            c.statusSuccessBorder,
            0.35,
          )!,
          border: c.statusSuccessBorder,
          fg: c.statusSuccessFg,
        );
      case UndTone.warning:
        return UndToneColors(
          solid: c.statusWarningSolid,
          solidHover: c.statusWarningSolidHover,
          onSolid: c.statusWarningOnSolid,
          bg: c.statusWarningBg,
          bgHover: c.statusWarningBgHover,
          bgActive: Color.lerp(
            c.statusWarningBgHover,
            c.statusWarningBorder,
            0.35,
          )!,
          border: c.statusWarningBorder,
          fg: c.statusWarningFg,
        );
      case UndTone.info:
        return UndToneColors(
          solid: c.statusInfoSolid,
          solidHover: c.statusInfoSolidHover,
          onSolid: c.statusInfoOnSolid,
          bg: c.statusInfoBg,
          bgHover: c.statusInfoBgHover,
          bgActive: Color.lerp(c.statusInfoBgHover, c.statusInfoBorder, 0.35)!,
          border: c.statusInfoBorder,
          fg: c.statusInfoFg,
        );
    }
  }
}
