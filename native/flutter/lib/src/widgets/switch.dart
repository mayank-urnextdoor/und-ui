import 'package:flutter/widgets.dart';

import '../foundation/focus_ring.dart';
import '../foundation/motion.dart';
import '../foundation/pressable.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// An on/off switch with an immediate effect (use [UndCheckbox]-style
/// controls when a separate "Save" step applies).
///
/// - Exposed as a toggle (`toggled` semantics, the ARIA `role=switch`
///   equivalent) named by [label] or [semanticLabel].
/// - Space or Enter toggles; the label is part of the hit area; the hit
///   target is at least 44 x 44.
/// - The thumb moves with the `spring.snappy` preset, mirrored in RTL, and
///   jumps instantly under reduced motion.
/// - Position is the non-colour cue for "on".
class UndSwitch extends StatefulWidget {
  /// Creates a switch.
  const UndSwitch({
    super.key,
    required this.value,
    required this.onChanged,
    this.label,
    this.semanticLabel,
    this.focusNode,
    this.autofocus = false,
  }) : assert(
         label != null || semanticLabel != null,
         'UndSwitch needs a label or a semanticLabel',
       );

  /// Whether the switch is on.
  final bool value;

  /// Called with the new value. `null` disables the switch.
  final ValueChanged<bool>? onChanged;

  /// Visible label, shown after the track.
  final String? label;

  /// Accessible name when there is no visible [label], or to override it.
  final String? semanticLabel;

  /// Optional focus node.
  final FocusNode? focusNode;

  /// Focus on first build.
  final bool autofocus;

  @override
  State<UndSwitch> createState() => _UndSwitchState();
}

class _UndSwitchState extends State<UndSwitch>
    with SingleTickerProviderStateMixin {
  late final UndSpringController _position = UndSpringController(
    vsync: this,
    value: widget.value ? 1 : 0,
  );

  @override
  void didUpdateWidget(UndSwitch oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.value != widget.value) {
      _position.animateTo(
        widget.value ? 1 : 0,
        spring: UndTheme.of(context).motion.springSnappy,
        reduced: UndMotionPolicy.reduced(context),
      );
    }
  }

  @override
  void dispose() {
    _position.dispose();
    super.dispose();
  }

  void _toggle() => widget.onChanged?.call(!widget.value);

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndColors c = theme.colors;
    final bool enabled = widget.onChanged != null;
    final double trackHeight = switch (theme.density) {
      UndDensity.compact => 20,
      UndDensity.comfortable => 24,
      UndDensity.touch => 28,
    };
    final double trackWidth = trackHeight * 1.75;
    const double inset = 3;
    final double thumb = trackHeight - inset * 2;
    final BorderRadius radius = BorderRadius.circular(theme.radii.full);

    return Semantics(
      container: true,
      toggled: widget.value,
      enabled: enabled,
      label: widget.semanticLabel ?? widget.label,
      onTap: enabled ? _toggle : null,
      child: UndPressable(
        onPressed: enabled ? _toggle : null,
        enabled: enabled,
        focusNode: widget.focusNode,
        autofocus: widget.autofocus,
        pressScale: 1.0,
        builder: (BuildContext context, UndInteraction state) {
          final Widget track = AnimatedBuilder(
            animation: _position.animation,
            builder: (BuildContext context, Widget? _) {
              final double t = _position.value;
              final Color off = !enabled
                  ? c.bgMutedHover
                  : (state.hovered ? c.borderControlHover : c.borderControl);
              final Color on = !enabled
                  ? c.bgMutedActive
                  : (state.hovered ? c.accentSolidHover : c.accentSolid);
              final Color thumbOff = enabled ? c.bgSurface : c.bgSubtle;
              final Color thumbOn = enabled ? c.fgOnAccent : c.bgSubtle;
              return Container(
                width: trackWidth,
                height: trackHeight,
                padding: const EdgeInsets.all(inset),
                decoration: BoxDecoration(
                  color: Color.lerp(off, on, t.clamp(0.0, 1.0)),
                  borderRadius: radius,
                ),
                child: Align(
                  alignment: AlignmentDirectional(t * 2 - 1, 0),
                  child: Container(
                    width: thumb,
                    height: thumb,
                    decoration: BoxDecoration(
                      color: Color.lerp(thumbOff, thumbOn, t.clamp(0.0, 1.0)),
                      shape: BoxShape.circle,
                      boxShadow: enabled
                          ? UndShadows.of(1, theme.brightness)
                          : const <BoxShadow>[],
                    ),
                  ),
                ),
              );
            },
          );
          final Widget ringed = UndFocusRing(
            visible: state.focused,
            borderRadius: radius,
            child: track,
          );
          if (widget.label == null) {
            return ringed;
          }
          return Row(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              ringed,
              const SizedBox(width: UndSpacing.s3),
              Flexible(
                child: ExcludeSemantics(
                  child: Text(
                    widget.label!,
                    style: theme
                        .textStyle(UndTypography.bodyMd)
                        .copyWith(color: enabled ? c.fgDefault : c.fgDisabled),
                  ),
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}
