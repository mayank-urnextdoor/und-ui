import 'package:flutter/widgets.dart';

import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// A step of the UND type ramp.
enum UndTextVariant {
  /// 44 px display.
  display2xl,

  /// 36 px display.
  displayXl,

  /// 30 px display.
  displayLg,

  /// 26 px heading (h1).
  headingXl,

  /// 22 px heading (h2).
  headingLg,

  /// 19 px heading (h3).
  headingMd,

  /// 17 px heading (h4).
  headingSm,

  /// 17 px body.
  bodyLg,

  /// 16 px body (default).
  bodyMd,

  /// 14 px body.
  bodySm,

  /// 14 px medium label.
  labelMd,

  /// 12 px medium label.
  labelSm,

  /// 12 px caption.
  caption,

  /// Monospace code.
  code,
}

/// Foreground colour role for [UndText].
enum UndTextTone {
  /// `fg-default`.
  normal,

  /// `fg-muted` (secondary text, at least 4.5:1).
  muted,

  /// `fg-subtle` (large or non-essential text only).
  subtle,

  /// `accent-fg`.
  accent,

  /// `status-danger-fg`.
  danger,

  /// `status-success-fg`.
  success,

  /// `status-warning-fg`.
  warning,

  /// `status-info-fg`.
  info,

  /// `fg-disabled`.
  disabled,
}

/// Script handling for line height and tracking.
enum UndScript {
  /// Detect Indic scripts in the text (Devanagari to Malayalam blocks).
  auto,

  /// Latin metrics.
  latin,

  /// Indic metrics: taller line height and no letter spacing.
  indic,
}

/// Text in the UND type ramp.
///
/// - Font, size, weight, line height and tracking come from the tokens.
/// - Indic scripts get their taller line heights and never get letter
///   spacing ([script] defaults to auto-detection).
/// - Size scales with the user's text size (`MediaQuery.textScalerOf`); it is
///   never clamped.
/// - Headings ([headingLevel] 1 to 6) are exposed to assistive technology as
///   headings with that level.
class UndText extends StatelessWidget {
  /// Creates styled text.
  const UndText(
    this.data, {
    super.key,
    this.variant = UndTextVariant.bodyMd,
    this.tone = UndTextTone.normal,
    this.headingLevel,
    this.script = UndScript.auto,
    this.textAlign,
    this.maxLines,
    this.overflow,
    this.softWrap,
    this.semanticsLabel,
    this.style,
  }) : assert(
         headingLevel == null || (headingLevel >= 1 && headingLevel <= 6),
         'headingLevel must be between 1 and 6',
       );

  /// The text.
  final String data;

  /// Type-ramp step.
  final UndTextVariant variant;

  /// Colour role.
  final UndTextTone tone;

  /// Marks the text as a heading of this level (1 to 6) for assistive tech.
  final int? headingLevel;

  /// Script metrics.
  final UndScript script;

  /// Alignment. Prefer [TextAlign.start] and [TextAlign.end] so RTL works.
  final TextAlign? textAlign;

  /// Maximum lines before [overflow] applies.
  final int? maxLines;

  /// Overflow behaviour. Ellipsis clips at grapheme clusters, which is safe
  /// for Indic conjuncts.
  final TextOverflow? overflow;

  /// Whether to wrap.
  final bool? softWrap;

  /// Alternative label for assistive technology.
  final String? semanticsLabel;

  /// Extra style merged last (use sparingly; prefer tokens).
  final TextStyle? style;

  /// Returns true when [text] contains a character from an Indic script
  /// block (U+0900 to U+0DFF: Devanagari, Bengali, Gurmukhi, Gujarati, Odia,
  /// Tamil, Telugu, Kannada, Malayalam, Sinhala).
  static bool containsIndic(String text) {
    for (final int unit in text.codeUnits) {
      if (unit >= 0x0900 && unit <= 0x0DFF) {
        return true;
      }
    }
    return false;
  }

  /// The token style for [variant], before colour and font family.
  static TextStyle baseStyle(UndTextVariant variant) => switch (variant) {
    UndTextVariant.display2xl => UndTypography.display2xl,
    UndTextVariant.displayXl => UndTypography.displayXl,
    UndTextVariant.displayLg => UndTypography.displayLg,
    UndTextVariant.headingXl => UndTypography.headingXl,
    UndTextVariant.headingLg => UndTypography.headingLg,
    UndTextVariant.headingMd => UndTypography.headingMd,
    UndTextVariant.headingSm => UndTypography.headingSm,
    UndTextVariant.bodyLg => UndTypography.bodyLg,
    UndTextVariant.bodyMd => UndTypography.bodyMd,
    UndTextVariant.bodySm => UndTypography.bodySm,
    UndTextVariant.labelMd => UndTypography.labelMd,
    UndTextVariant.labelSm => UndTypography.labelSm,
    UndTextVariant.caption => UndTypography.caption,
    UndTextVariant.code => UndTypography.code,
  };

  /// Resolves the full style for [variant] in [theme].
  static TextStyle resolveStyle(
    UndThemeData theme,
    UndTextVariant variant, {
    bool indic = false,
  }) {
    TextStyle style = baseStyle(variant);
    if (indic) {
      style = UndTypography.indic(style, variant.name);
    }
    final String role = switch (variant) {
      UndTextVariant.display2xl ||
      UndTextVariant.displayXl ||
      UndTextVariant.displayLg => 'display',
      UndTextVariant.headingXl ||
      UndTextVariant.headingLg ||
      UndTextVariant.headingMd ||
      UndTextVariant.headingSm => 'heading',
      UndTextVariant.code => 'code',
      _ => 'body',
    };
    return theme.textStyle(style, role: role);
  }

  /// The colour for [tone] in [colors].
  static Color toneColor(UndColors colors, UndTextTone tone) => switch (tone) {
    UndTextTone.normal => colors.fgDefault,
    UndTextTone.muted => colors.fgMuted,
    UndTextTone.subtle => colors.fgSubtle,
    UndTextTone.accent => colors.accentFg,
    UndTextTone.danger => colors.statusDangerFg,
    UndTextTone.success => colors.statusSuccessFg,
    UndTextTone.warning => colors.statusWarningFg,
    UndTextTone.info => colors.statusInfoFg,
    UndTextTone.disabled => colors.fgDisabled,
  };

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final bool indic = switch (script) {
      UndScript.auto => containsIndic(data),
      UndScript.latin => false,
      UndScript.indic => true,
    };
    TextStyle resolved = resolveStyle(
      theme,
      variant,
      indic: indic,
    ).copyWith(color: toneColor(theme.colors, tone));
    if (style != null) {
      resolved = resolved.merge(style);
    }
    final Widget text = Text(
      data,
      style: resolved,
      textAlign: textAlign,
      maxLines: maxLines,
      overflow: overflow,
      softWrap: softWrap,
      semanticsLabel: semanticsLabel,
    );
    if (headingLevel == null) {
      return text;
    }
    return Semantics(
      container: true,
      header: true,
      headingLevel: headingLevel,
      child: text,
    );
  }
}
