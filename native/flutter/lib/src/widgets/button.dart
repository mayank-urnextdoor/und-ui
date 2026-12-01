import 'dart:ui' show FlutterView;

import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';

import '../foundation/focus_ring.dart';
import '../foundation/motion.dart';
import '../foundation/pressable.dart';
import '../foundation/spinner.dart';
import '../foundation/tone.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// Visual style of [UndButton] and [UndIconButton].
enum UndButtonVariant {
  /// Filled with the tone's solid colour. The default.
  solid,

  /// Subtle tone-tinted fill.
  soft,

  /// Transparent with a tone border.
  outline,

  /// Transparent until hovered.
  ghost,

  /// Underlined text with no container (the hit target is still 44 x 44).
  link,
}

/// Size of [UndButton] and [UndIconButton]. Heights follow the theme
/// density (comfortable: 32, 40, 48).
enum UndButtonSize {
  /// Small.
  sm,

  /// Medium (default).
  md,

  /// Large.
  lg,
}

/// A button that triggers an action.
///
/// - Variants: solid, soft, outline, ghost, link. Tones: neutral, primary,
///   danger, success, warning, info. Sizes: sm, md, lg.
/// - Disabled when [onPressed] is null: it leaves the tab order and reports
///   a disabled button to assistive technology.
/// - [loading] keeps focus and the label width, shows a spinner, blocks
///   activation and announces [loadingLabel] politely.
/// - Activates with a tap, Enter or Space. Shows the UND focus ring for
///   keyboard focus. The hit target is at least 44 x 44.
class UndButton extends StatelessWidget {
  /// Creates a button with a text [label].
  const UndButton({
    super.key,
    required String this.label,
    required this.onPressed,
    this.variant = UndButtonVariant.solid,
    this.tone = UndTone.primary,
    this.size = UndButtonSize.md,
    this.loading = false,
    this.loadingLabel,
    this.startIcon,
    this.endIcon,
    this.fullWidth = false,
    this.semanticLabel,
    this.focusNode,
    this.autofocus = false,
  }) : child = null;

  /// Creates a button with custom [child] content. Provide [semanticLabel]
  /// when the child has no text.
  const UndButton.custom({
    super.key,
    required Widget this.child,
    required this.onPressed,
    this.variant = UndButtonVariant.solid,
    this.tone = UndTone.primary,
    this.size = UndButtonSize.md,
    this.loading = false,
    this.loadingLabel,
    this.fullWidth = false,
    this.semanticLabel,
    this.focusNode,
    this.autofocus = false,
  }) : label = null,
       startIcon = null,
       endIcon = null;

  /// Visible text.
  final String? label;

  /// Custom content (from [UndButton.custom]).
  final Widget? child;

  /// Action. `null` disables the button.
  final VoidCallback? onPressed;

  /// Visual style.
  final UndButtonVariant variant;

  /// Colour intent.
  final UndTone tone;

  /// Size.
  final UndButtonSize size;

  /// Shows a spinner and blocks activation while keeping focus.
  final bool loading;

  /// Announced politely when [loading] turns on, and used as the hint while
  /// loading. Defaults to "Loading".
  final String? loadingLabel;

  /// Icon before the label (on the left in LTR, the right in RTL).
  final Widget? startIcon;

  /// Icon after the label.
  final Widget? endIcon;

  /// Stretch to the available width.
  final bool fullWidth;

  /// Overrides the accessible name.
  final String? semanticLabel;

  /// Optional focus node.
  final FocusNode? focusNode;

  /// Focus on first build.
  final bool autofocus;

  @override
  Widget build(BuildContext context) {
    return UndButtonFrame(
      onPressed: onPressed,
      variant: variant,
      tone: tone,
      size: size,
      loading: loading,
      loadingLabel: loadingLabel,
      fullWidth: fullWidth,
      semanticLabel: semanticLabel,
      focusNode: focusNode,
      autofocus: autofocus,
      square: false,
      contentBuilder: (BuildContext context, UndButtonMetrics m) {
        final Widget main = child ?? Text(label!, textAlign: TextAlign.center);
        final List<Widget> children = <Widget>[
          if (startIcon != null) ...<Widget>[
            startIcon!,
            SizedBox(width: m.gap),
          ],
          Flexible(child: main),
          if (endIcon != null) ...<Widget>[SizedBox(width: m.gap), endIcon!],
        ];
        return Row(
          mainAxisSize: fullWidth ? MainAxisSize.max : MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          children: children,
        );
      },
    );
  }
}

/// Resolved size metrics handed to a button's content builder.
@immutable
class UndButtonMetrics {
  /// Creates metrics.
  const UndButtonMetrics({
    required this.height,
    required this.paddingX,
    required this.gap,
    required this.iconSize,
    required this.fontSize,
  });

  /// Visual minimum height.
  final double height;

  /// Inline padding.
  final double paddingX;

  /// Gap between icon and label.
  final double gap;

  /// Icon size.
  final double iconSize;

  /// Label font size.
  final double fontSize;

  /// Metrics for [size] in [theme].
  static UndButtonMetrics of(UndThemeData theme, UndButtonSize size) {
    final UndControl control = theme.control;
    final bool compact = theme.density == UndDensity.compact;
    final double padScale = compact ? 0.75 : 1.0;
    return switch (size) {
      UndButtonSize.sm => UndButtonMetrics(
        height: control.sm,
        paddingX: UndSpacing.s3 * padScale,
        gap: UndSpacing.s1p5,
        iconSize: UndIconSize.sm,
        fontSize: compact ? 13 : 14,
      ),
      UndButtonSize.md => UndButtonMetrics(
        height: control.md,
        paddingX: UndSpacing.s4 * padScale,
        gap: UndSpacing.s2,
        iconSize: compact ? UndIconSize.sm : UndIconSize.md,
        fontSize: compact ? 14 : 16,
      ),
      UndButtonSize.lg => UndButtonMetrics(
        height: control.lg,
        paddingX: UndSpacing.s5 * padScale,
        gap: UndSpacing.s2,
        iconSize: UndIconSize.md,
        fontSize: compact ? 16 : 17,
      ),
    };
  }
}

/// Resolved colours for one button state.
@immutable
class UndButtonColors {
  /// Creates colours.
  const UndButtonColors({
    required this.background,
    required this.foreground,
    required this.border,
  });

  /// Container fill.
  final Color background;

  /// Label and icon colour.
  final Color foreground;

  /// Border colour (transparent when there is none).
  final Color border;

  /// Resolves colours for [variant] and [tone] in [state].
  static UndButtonColors resolve(
    UndColors c,
    UndButtonVariant variant,
    UndTone tone,
    UndInteraction state,
  ) {
    const Color clear = Color(0x00000000);
    final UndToneColors t = UndToneColors.resolve(c, tone);
    final bool active = state.hovered || state.pressed;
    if (!state.enabled) {
      return switch (variant) {
        UndButtonVariant.solid => UndButtonColors(
          background: c.bgMutedHover,
          foreground: c.fgDisabled,
          border: c.bgMutedHover,
        ),
        UndButtonVariant.soft => UndButtonColors(
          background: c.bgSubtle,
          foreground: c.fgDisabled,
          border: clear,
        ),
        UndButtonVariant.outline => UndButtonColors(
          background: clear,
          foreground: c.fgDisabled,
          border: c.borderSubtle,
        ),
        UndButtonVariant.ghost || UndButtonVariant.link => UndButtonColors(
          background: clear,
          foreground: c.fgDisabled,
          border: clear,
        ),
      };
    }
    switch (variant) {
      case UndButtonVariant.solid:
        final Color bg = active ? t.solidHover : t.solid;
        return UndButtonColors(
          background: bg,
          foreground: t.onSolid,
          border: bg,
        );
      case UndButtonVariant.soft:
        return UndButtonColors(
          background: state.pressed
              ? t.bgActive
              : state.hovered
              ? t.bgHover
              : t.bg,
          foreground: t.fg,
          border: clear,
        );
      case UndButtonVariant.outline:
        return UndButtonColors(
          background: state.pressed
              ? t.bgHover
              : state.hovered
              ? t.bg
              : clear,
          foreground: t.fg,
          border: tone == UndTone.neutral
              ? (active ? c.borderStrong : c.borderDefault)
              : (active ? t.solid : t.border),
        );
      case UndButtonVariant.ghost:
        return UndButtonColors(
          background: state.pressed
              ? t.bgHover
              : state.hovered
              ? t.bg
              : clear,
          foreground: t.fg,
          border: clear,
        );
      case UndButtonVariant.link:
        return UndButtonColors(
          background: clear,
          foreground: t.fg,
          border: clear,
        );
    }
  }
}

/// Builds the content of an [UndButtonFrame].
typedef UndButtonContentBuilder =
    Widget Function(BuildContext context, UndButtonMetrics metrics);

/// The shared container, states, semantics and loading behaviour behind
/// [UndButton] and [UndIconButton]. Use it to build custom button-like
/// controls that match UND.
class UndButtonFrame extends StatefulWidget {
  /// Creates a button frame.
  const UndButtonFrame({
    super.key,
    required this.onPressed,
    required this.variant,
    required this.tone,
    required this.size,
    required this.loading,
    required this.loadingLabel,
    required this.fullWidth,
    required this.semanticLabel,
    required this.focusNode,
    required this.autofocus,
    required this.square,
    required this.contentBuilder,
  });

  /// Action; `null` disables.
  final VoidCallback? onPressed;

  /// Visual style.
  final UndButtonVariant variant;

  /// Colour intent.
  final UndTone tone;

  /// Size.
  final UndButtonSize size;

  /// Loading state.
  final bool loading;

  /// Loading announcement.
  final String? loadingLabel;

  /// Stretch horizontally.
  final bool fullWidth;

  /// Accessible name override. When set, child semantics are excluded.
  final String? semanticLabel;

  /// Optional focus node.
  final FocusNode? focusNode;

  /// Focus on first build.
  final bool autofocus;

  /// Square container (icon buttons).
  final bool square;

  /// Builds the content.
  final UndButtonContentBuilder contentBuilder;

  @override
  State<UndButtonFrame> createState() => _UndButtonFrameState();
}

class _UndButtonFrameState extends State<UndButtonFrame> {
  @override
  void didUpdateWidget(UndButtonFrame oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.loading && !oldWidget.loading) {
      _announce(widget.loadingLabel ?? 'Loading');
    }
  }

  void _announce(String message) {
    final FlutterView? view = View.maybeOf(context);
    if (view == null) {
      return;
    }
    SemanticsService.sendAnnouncement(
      view,
      message,
      Directionality.maybeOf(context) ?? TextDirection.ltr,
    );
  }

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndButtonMetrics m = UndButtonMetrics.of(theme, widget.size);
    final bool enabled = widget.onPressed != null;
    final bool isLink = widget.variant == UndButtonVariant.link;
    final BorderRadius radius = BorderRadius.circular(theme.radii.md);
    final bool reduced = UndMotionPolicy.reduced(context);

    Widget result = UndPressable(
      onPressed: widget.loading ? null : widget.onPressed,
      enabled: enabled,
      focusNode: widget.focusNode,
      autofocus: widget.autofocus,
      pressScale: isLink ? 1.0 : 0.97,
      mouseCursor: widget.loading && enabled
          ? SystemMouseCursors.progress
          : null,
      builder: (BuildContext context, UndInteraction state) {
        final UndButtonColors colors = UndButtonColors.resolve(
          theme.colors,
          widget.variant,
          widget.tone,
          state,
        );
        final TextStyle labelStyle = theme
            .textStyle(UndTypography.labelMd)
            .copyWith(
              fontSize: m.fontSize,
              fontWeight: FontWeight.w600,
              height: 1.25,
              color: colors.foreground,
              decoration: isLink ? TextDecoration.underline : null,
              decorationColor: colors.foreground,
              decorationThickness: isLink && state.hovered ? 2.0 : 1.0,
            );
        Widget content = IconTheme.merge(
          data: IconThemeData(color: colors.foreground, size: m.iconSize),
          child: DefaultTextStyle.merge(
            style: labelStyle,
            child: widget.semanticLabel != null
                ? ExcludeSemantics(child: widget.contentBuilder(context, m))
                : widget.contentBuilder(context, m),
          ),
        );
        if (widget.loading) {
          content = Stack(
            alignment: Alignment.center,
            children: <Widget>[
              Opacity(opacity: 0, alwaysIncludeSemantics: true, child: content),
              UndSpinner(size: m.iconSize * 0.9, color: colors.foreground),
            ],
          );
        }
        final Duration duration = reduced
            ? UndReducedMotion.motionHover
            : (state.hovered || state.pressed
                  ? theme.motion.motionHover
                  : theme.motion.motionHoverOut);
        final double minHeight = isLink ? 0 : m.height;
        return UndFocusRing(
          visible: state.focused,
          borderRadius: radius,
          child: AnimatedContainer(
            duration: duration,
            curve: theme.motion.easeEnter,
            constraints: widget.square
                ? BoxConstraints.tight(Size.square(m.height))
                : BoxConstraints(minHeight: minHeight, minWidth: minHeight),
            padding: widget.square
                ? EdgeInsets.zero
                : EdgeInsetsDirectional.symmetric(
                    horizontal: isLink ? 0 : m.paddingX,
                    vertical: isLink ? 0 : UndSpacing.s1,
                  ),
            decoration: BoxDecoration(
              color: colors.background,
              border: Border.all(
                color: colors.border,
                width: UndBorderWidth.thin,
              ),
              borderRadius: radius,
            ),
            alignment: widget.square ? Alignment.center : null,
            child: content,
          ),
        );
      },
    );

    if (widget.fullWidth) {
      result = SizedBox(width: double.infinity, child: result);
    }

    return Semantics(
      container: true,
      button: true,
      enabled: enabled,
      label: widget.semanticLabel,
      hint: widget.loading ? (widget.loadingLabel ?? 'Loading') : null,
      onTap: enabled && !widget.loading ? widget.onPressed : null,
      child: result,
    );
  }
}
