import 'dart:math' as math;

import 'package:flutter/widgets.dart';

import '../theme/und_theme.dart';
import '../tokens/tokens.dart';
import 'motion.dart';

/// A small indeterminate spinner (a rotating 3/4 arc).
///
/// One turn takes the theme's `motionSpinner` (800 ms). Under reduced motion
/// it keeps turning, because it conveys state, but at half speed. It is
/// decorative: the owning control exposes the busy state in its semantics.
class UndSpinner extends StatefulWidget {
  /// Creates a spinner.
  const UndSpinner({super.key, this.size = 16, this.color, this.strokeWidth});

  /// Diameter in logical pixels.
  final double size;

  /// Arc colour. Defaults to the ambient text colour.
  final Color? color;

  /// Stroke width. Defaults to `size / 8`, at least 1.5.
  final double? strokeWidth;

  @override
  State<UndSpinner> createState() => _UndSpinnerState();
}

class _UndSpinnerState extends State<UndSpinner>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(vsync: this);

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final bool reduced = UndMotionPolicy.reduced(context);
    final Duration period = reduced
        ? UndReducedMotion.motionSpinner
        : UndTheme.of(context).motion.motionSpinner;
    if (_controller.duration != period || !_controller.isAnimating) {
      _controller
        ..duration = period
        ..repeat();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final Color color =
        widget.color ??
        DefaultTextStyle.of(context).style.color ??
        UndTheme.of(context).colors.fgDefault;
    return ExcludeSemantics(
      child: SizedBox.square(
        dimension: widget.size,
        child: RotationTransition(
          turns: _controller,
          child: CustomPaint(
            painter: _ArcPainter(
              color: color,
              strokeWidth: widget.strokeWidth ?? math.max(1.5, widget.size / 8),
            ),
          ),
        ),
      ),
    );
  }
}

class _ArcPainter extends CustomPainter {
  _ArcPainter({required this.color, required this.strokeWidth});

  final Color color;
  final double strokeWidth;

  @override
  void paint(Canvas canvas, Size size) {
    final Rect rect = (Offset.zero & size).deflate(strokeWidth / 2);
    final Paint track = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth
      ..color = color.withValues(alpha: color.a * 0.25);
    canvas.drawOval(rect, track);
    final Paint arc = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth
      ..strokeCap = StrokeCap.round
      ..color = color;
    canvas.drawArc(rect, -math.pi / 2, math.pi * 1.5, false, arc);
  }

  @override
  bool shouldRepaint(_ArcPainter old) =>
      old.color != color || old.strokeWidth != strokeWidth;
}
