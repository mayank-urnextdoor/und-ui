import 'package:flutter/widgets.dart';

import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// Draws the UND focus ring around [child] without changing its layout.
///
/// The ring is a 2 px stroke (3 px under high contrast) in the theme's
/// `focusRing` colour, drawn [UndFocus.offset] outside the child. The gap is
/// filled with the canvas colour, which gives the "double ring" that stays
/// visible on accent-solid surfaces. The ring appears instantly: focus is
/// never animated.
class UndFocusRing extends StatelessWidget {
  /// Creates a focus ring.
  const UndFocusRing({
    super.key,
    required this.visible,
    required this.borderRadius,
    this.color,
    required this.child,
  });

  /// Whether to paint the ring.
  final bool visible;

  /// Corner radius of [child]. The ring follows it concentrically.
  final BorderRadiusGeometry borderRadius;

  /// Overrides the ring colour.
  final Color? color;

  /// The focused content.
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (!visible) {
      return child;
    }
    final UndThemeData theme = UndTheme.of(context);
    final bool highContrast = MediaQuery.maybeHighContrastOf(context) ?? false;
    return CustomPaint(
      foregroundPainter: _FocusRingPainter(
        radius: borderRadius.resolve(Directionality.maybeOf(context)),
        color: color ?? theme.colors.focusRing,
        halo: theme.colors.bgCanvas,
        width: highContrast ? UndFocus.widthHighContrast : UndFocus.width,
        offset: UndFocus.offset,
      ),
      child: child,
    );
  }
}

class _FocusRingPainter extends CustomPainter {
  _FocusRingPainter({
    required this.radius,
    required this.color,
    required this.halo,
    required this.width,
    required this.offset,
  });

  final BorderRadius radius;
  final Color color;
  final Color halo;
  final double width;
  final double offset;

  @override
  void paint(Canvas canvas, Size size) {
    final RRect base = radius.toRRect(Offset.zero & size);
    final Paint haloPaint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = offset
      ..color = halo;
    canvas.drawRRect(base.inflate(offset / 2), haloPaint);
    final Paint ringPaint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = width
      ..color = color;
    canvas.drawRRect(base.inflate(offset + width / 2), ringPaint);
  }

  @override
  bool shouldRepaint(_FocusRingPainter old) =>
      old.radius != radius ||
      old.color != color ||
      old.halo != halo ||
      old.width != width ||
      old.offset != offset;
}
