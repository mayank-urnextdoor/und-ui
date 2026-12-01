import 'package:flutter/widgets.dart';

import '../foundation/tone.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// Visual style of [UndBadge].
enum UndBadgeVariant {
  /// Solid tone fill.
  solid,

  /// Subtle tone fill (default).
  soft,

  /// Tone border, no fill.
  outline,
}

/// Size of [UndBadge].
enum UndBadgeSize {
  /// 20 px tall, 12 px text.
  sm,

  /// 24 px tall, 14 px text (default).
  md,
}

/// A short, non-interactive status label ("New", "Beta", "3 unread").
///
/// The text is read as-is. Give count badges on icons their meaning through
/// [semanticLabel] (for example "3 unread notifications") or through the
/// parent's accessible name. The optional [dot] is decorative; colour is
/// never the only signal, the text is.
class UndBadge extends StatelessWidget {
  /// Creates a badge.
  const UndBadge(
    this.label, {
    super.key,
    this.tone = UndTone.neutral,
    this.variant = UndBadgeVariant.soft,
    this.size = UndBadgeSize.md,
    this.dot = false,
    this.semanticLabel,
  });

  /// Visible text.
  final String label;

  /// Colour intent.
  final UndTone tone;

  /// Visual style.
  final UndBadgeVariant variant;

  /// Size.
  final UndBadgeSize size;

  /// Shows a leading status dot.
  final bool dot;

  /// Accessible text override.
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndToneColors t = UndToneColors.resolve(theme.colors, tone);
    final (Color bg, Color fg, Color border) = switch (variant) {
      UndBadgeVariant.solid => (t.solid, t.onSolid, t.solid),
      UndBadgeVariant.soft => (t.bg, t.fg, t.bg),
      UndBadgeVariant.outline => (const Color(0x00000000), t.fg, t.border),
    };
    final bool small = size == UndBadgeSize.sm;
    final TextStyle style = theme
        .textStyle(small ? UndTypography.labelSm : UndTypography.labelMd)
        .copyWith(color: fg);
    return Semantics(
      container: true,
      label: semanticLabel,
      excludeSemantics: semanticLabel != null,
      child: Container(
        constraints: BoxConstraints(minHeight: small ? 20 : 24),
        padding: EdgeInsetsDirectional.symmetric(
          horizontal: small ? UndSpacing.s1p5 : UndSpacing.s2,
          vertical: UndSpacing.s0p5,
        ),
        decoration: BoxDecoration(
          color: bg,
          border: Border.all(color: border, width: UndBorderWidth.thin),
          borderRadius: BorderRadius.circular(theme.radii.full),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            if (dot) ...<Widget>[
              Container(
                width: 6,
                height: 6,
                decoration: BoxDecoration(
                  color: variant == UndBadgeVariant.solid ? fg : t.solid,
                  shape: BoxShape.circle,
                ),
              ),
              const SizedBox(width: UndSpacing.s1p5),
            ],
            Flexible(child: Text(label, style: style)),
          ],
        ),
      ),
    );
  }
}
