import 'dart:ui' show PathMetric;

import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';

import '../foundation/focus_ring.dart';
import '../foundation/motion.dart';
import '../foundation/pressable.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// A checkbox with a label, optional description and error.
///
/// - Exposed with checked / mixed semantics, named by [label] (or
///   [semanticLabel]); the description is the hint; an error marks the
///   control invalid and is shown with an icon plus text, never colour alone.
/// - Space toggles (APG checkbox pattern). The whole label area is clickable
///   and the hit target is at least 44 x 44.
/// - Tri-state: when [tristate] is true, `null` shows the mixed dash. Mixed
///   toggles to checked, then unchecked.
/// - The check draws with the `spring.snap` preset, instantly under reduced
///   motion.
class UndCheckbox extends StatefulWidget {
  /// Creates a checkbox.
  const UndCheckbox({
    super.key,
    required this.value,
    required this.onChanged,
    this.tristate = false,
    this.label,
    this.description,
    this.errorText,
    this.semanticLabel,
    this.focusNode,
    this.autofocus = false,
  }) : assert(tristate || value != null, 'value can be null only if tristate'),
       assert(
         label != null || semanticLabel != null,
         'UndCheckbox needs a label or a semanticLabel',
       );

  /// Checked (`true`), unchecked (`false`) or mixed (`null`, tristate only).
  final bool? value;

  /// Called with the next value. `null` disables the checkbox.
  final ValueChanged<bool?>? onChanged;

  /// Allows the mixed state.
  final bool tristate;

  /// Visible label.
  final String? label;

  /// Supporting text under the label (exposed as the hint).
  final String? description;

  /// Error message. Marks the checkbox invalid.
  final String? errorText;

  /// Accessible name override.
  final String? semanticLabel;

  /// Optional focus node.
  final FocusNode? focusNode;

  /// Focus on first build.
  final bool autofocus;

  @override
  State<UndCheckbox> createState() => _UndCheckboxState();
}

class _UndCheckboxState extends State<UndCheckbox>
    with SingleTickerProviderStateMixin {
  late final UndSpringController _progress = UndSpringController(
    vsync: this,
    value: widget.value == false ? 0 : 1,
  );

  @override
  void didUpdateWidget(UndCheckbox oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.value != widget.value) {
      final bool reduced = UndMotionPolicy.reduced(context);
      final UndSpring spring = UndTheme.of(context).motion.springSnap;
      if (widget.value == false) {
        _progress.jumpTo(0);
      } else {
        _progress.jumpTo(0);
        _progress.animateTo(1, spring: spring, reduced: reduced);
      }
    }
  }

  @override
  void dispose() {
    _progress.dispose();
    super.dispose();
  }

  void _toggle() {
    final bool next = switch (widget.value) {
      null => true,
      true => false,
      false => true,
    };
    widget.onChanged?.call(next);
  }

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndColors c = theme.colors;
    final bool enabled = widget.onChanged != null;
    final bool invalid = widget.errorText != null;
    final bool on = widget.value != false;
    final double box = theme.density == UndDensity.compact ? 18 : 20;
    final BorderRadius radius = BorderRadius.circular(theme.radii.sm);
    final TextStyle labelStyle = theme
        .textStyle(UndTypography.bodyMd)
        .copyWith(color: enabled ? c.fgDefault : c.fgDisabled);
    final double lineHeight =
        (labelStyle.fontSize ?? 16) * (labelStyle.height ?? 1.5);

    final Widget control = Semantics(
      container: true,
      checked: widget.value ?? false,
      mixed: widget.tristate ? widget.value == null : null,
      enabled: enabled,
      label: widget.semanticLabel ?? widget.label,
      hint: widget.description,
      validationResult: invalid
          ? SemanticsValidationResult.invalid
          : SemanticsValidationResult.none,
      onTap: enabled ? _toggle : null,
      child: UndPressable(
        onPressed: enabled ? _toggle : null,
        enabled: enabled,
        focusNode: widget.focusNode,
        autofocus: widget.autofocus,
        shortcuts: undSpaceShortcuts,
        pressScale: 1.0,
        builder: (BuildContext context, UndInteraction state) {
          final Color fill = !enabled
              ? (on ? c.bgMutedActive : c.bgSubtle)
              : on
              ? (state.hovered ? c.accentSolidHover : c.accentSolid)
              : c.bgSurface;
          final Color border = !enabled
              ? c.borderDefault
              : on
              ? fill
              : invalid
              ? c.statusDangerSolid
              : (state.hovered ? c.borderControlHover : c.borderControl);
          final Color mark = enabled ? c.fgOnAccent : c.fgDisabled;
          final Widget boxWidget = UndFocusRing(
            visible: state.focused,
            borderRadius: radius,
            child: Container(
              width: box,
              height: box,
              decoration: BoxDecoration(
                color: fill,
                borderRadius: radius,
                border: Border.all(color: border, width: UndBorderWidth.thick),
              ),
              child: AnimatedBuilder(
                animation: _progress.animation,
                builder: (BuildContext context, Widget? _) => CustomPaint(
                  painter: _MarkPainter(
                    progress: on ? _progress.value.clamp(0.0, 1.0) : 0,
                    mixed: widget.value == null,
                    color: mark,
                  ),
                ),
              ),
            ),
          );
          final Widget aligned = Padding(
            padding: EdgeInsetsDirectional.only(
              top: lineHeight > box ? (lineHeight - box) / 2 : 0,
            ),
            child: boxWidget,
          );
          if (widget.label == null && widget.description == null) {
            return aligned;
          }
          return Row(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              aligned,
              const SizedBox(width: UndSpacing.s3),
              Flexible(
                child: ExcludeSemantics(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: <Widget>[
                      if (widget.label != null)
                        Text(widget.label!, style: labelStyle),
                      if (widget.description != null)
                        Text(
                          widget.description!,
                          style: theme
                              .textStyle(UndTypography.bodySm)
                              .copyWith(
                                color: enabled ? c.fgMuted : c.fgDisabled,
                              ),
                        ),
                    ],
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );

    if (!invalid) {
      return control;
    }
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[control, UndErrorText(widget.errorText!)],
    );
  }
}

class _MarkPainter extends CustomPainter {
  _MarkPainter({
    required this.progress,
    required this.mixed,
    required this.color,
  });

  final double progress;
  final bool mixed;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    if (progress <= 0) {
      return;
    }
    final Paint paint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = size.width / 8
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round
      ..color = color;
    final double w = size.width;
    final double h = size.height;
    if (mixed) {
      final double half = (w * 0.28) * progress;
      canvas.drawLine(
        Offset(w / 2 - half, h / 2),
        Offset(w / 2 + half, h / 2),
        paint,
      );
      return;
    }
    final Path check = Path()
      ..moveTo(w * 0.24, h * 0.52)
      ..lineTo(w * 0.42, h * 0.70)
      ..lineTo(w * 0.76, h * 0.32);
    final Path partial = Path();
    double total = 0;
    final List<PathMetric> metrics = check.computeMetrics().toList();
    for (final PathMetric m in metrics) {
      total += m.length;
    }
    double remaining = total * progress;
    for (final PathMetric m in metrics) {
      final double take = remaining.clamp(0.0, m.length);
      partial.addPath(m.extractPath(0, take), Offset.zero);
      remaining -= take;
    }
    canvas.drawPath(partial, paint);
  }

  @override
  bool shouldRepaint(_MarkPainter old) =>
      old.progress != progress || old.mixed != mixed || old.color != color;
}

/// An inline error message: a painted error icon plus text in the danger
/// colour, announced politely when it appears (live region). Used by
/// [UndCheckbox] and the text field.
class UndErrorText extends StatelessWidget {
  /// Creates an error message.
  const UndErrorText(this.message, {super.key});

  /// The message.
  final String message;

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final TextStyle style = theme
        .textStyle(UndTypography.bodySm)
        .copyWith(color: theme.colors.statusDangerFg);
    final double iconSize = (style.fontSize ?? 14) + 2;
    return Padding(
      padding: const EdgeInsetsDirectional.only(top: UndSpacing.s1),
      child: Semantics(
        container: true,
        liveRegion: true,
        label: 'Error: $message',
        excludeSemantics: true,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Padding(
              padding: EdgeInsetsDirectional.only(
                top:
                    ((style.fontSize ?? 14) * (style.height ?? 1.45) -
                        iconSize) /
                    2,
              ),
              child: CustomPaint(
                size: Size.square(iconSize),
                painter: _ErrorIconPainter(theme.colors.statusDangerFg),
              ),
            ),
            const SizedBox(width: UndSpacing.s1p5),
            Flexible(child: Text(message, style: style)),
          ],
        ),
      ),
    );
  }
}

class _ErrorIconPainter extends CustomPainter {
  _ErrorIconPainter(this.color);

  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final double r = size.width / 2;
    final Offset center = Offset(r, r);
    final Paint ring = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = size.width / 10
      ..color = color;
    canvas.drawCircle(center, r - ring.strokeWidth / 2, ring);
    final Paint bar = Paint()
      ..strokeWidth = size.width / 9
      ..strokeCap = StrokeCap.round
      ..color = color;
    canvas.drawLine(
      Offset(r, size.height * 0.28),
      Offset(r, size.height * 0.56),
      bar,
    );
    canvas.drawCircle(
      Offset(r, size.height * 0.73),
      size.width / 14,
      Paint()..color = color,
    );
  }

  @override
  bool shouldRepaint(_ErrorIconPainter old) => old.color != color;
}
