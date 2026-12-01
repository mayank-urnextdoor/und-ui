import 'package:flutter/widgets.dart';

import '../foundation/focus_ring.dart';
import '../foundation/motion.dart';
import '../foundation/pressable.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';

/// Visual style of [UndCard].
enum UndCardVariant {
  /// Surface with a level-1 shadow (default).
  elevated,

  /// Surface with a subtle border.
  outlined,

  /// Subtle fill, no border.
  filled,
}

/// A content surface (posts, summaries, settings groups).
///
/// - Padding is 16 on narrow windows and 24 from the `md` breakpoint (768),
///   using directional insets so RTL mirrors.
/// - Static cards are a semantics container, so screen readers keep the
///   card's content together.
/// - Interactive cards (with [onPressed]) become one button whose name is
///   [semanticLabel], or the merged text of the card. They take focus, show
///   the ring and press to 0.98. Do not put other controls inside an
///   interactive card: use a static card with its own buttons instead.
class UndCard extends StatelessWidget {
  /// Creates a card.
  const UndCard({
    super.key,
    required this.child,
    this.variant = UndCardVariant.elevated,
    this.padding,
    this.onPressed,
    this.semanticLabel,
    this.focusNode,
  });

  /// Card content.
  final Widget child;

  /// Visual style.
  final UndCardVariant variant;

  /// Overrides the responsive padding.
  final EdgeInsetsGeometry? padding;

  /// Makes the whole card one pressable target.
  final VoidCallback? onPressed;

  /// Accessible name for an interactive card.
  final String? semanticLabel;

  /// Focus node for an interactive card.
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndColors c = theme.colors;
    final double width = MediaQuery.maybeSizeOf(context)?.width ?? 0;
    final EdgeInsetsGeometry insets =
        padding ??
        EdgeInsetsDirectional.all(
          width >= UndBreakpoint.md ? UndSpacing.s6 : UndSpacing.s4,
        );
    final BorderRadius radius = BorderRadius.circular(theme.radii.xl);
    final bool highContrast = MediaQuery.maybeHighContrastOf(context) ?? false;

    BoxDecoration decorate({bool hovered = false}) {
      final Color hoverBorder = c.borderStrong;
      return switch (variant) {
        UndCardVariant.elevated => BoxDecoration(
          color: c.bgSurface,
          borderRadius: radius,
          border: Border.all(
            color: hovered || highContrast ? hoverBorder : c.borderSubtle,
            width: UndBorderWidth.thin,
          ),
          boxShadow: UndShadows.of(hovered ? 2 : 1, theme.brightness),
        ),
        UndCardVariant.outlined => BoxDecoration(
          color: c.bgSurface,
          borderRadius: radius,
          border: Border.all(
            color: hovered || highContrast ? hoverBorder : c.borderSubtle,
            width: UndBorderWidth.thin,
          ),
        ),
        UndCardVariant.filled => BoxDecoration(
          color: hovered ? c.bgMuted : c.bgSubtle,
          borderRadius: radius,
          border: Border.all(
            color: highContrast ? hoverBorder : const Color(0x00000000),
            width: UndBorderWidth.thin,
          ),
        ),
      };
    }

    if (onPressed == null) {
      return Semantics(
        container: true,
        explicitChildNodes: true,
        child: DecoratedBox(
          decoration: decorate(),
          child: Padding(padding: insets, child: child),
        ),
      );
    }

    final bool reduced = UndMotionPolicy.reduced(context);
    return Semantics(
      container: true,
      button: true,
      enabled: true,
      label: semanticLabel,
      onTap: onPressed,
      child: UndPressable(
        onPressed: onPressed,
        focusNode: focusNode,
        pressScale: 0.98,
        centerChild: false,
        builder: (BuildContext context, UndInteraction state) {
          return UndFocusRing(
            visible: state.focused,
            borderRadius: radius,
            child: AnimatedContainer(
              duration: reduced
                  ? Duration.zero
                  : (state.hovered
                        ? theme.motion.motionHover
                        : theme.motion.motionHoverOut),
              curve: theme.motion.easeEnter,
              decoration: decorate(hovered: state.hovered || state.pressed),
              padding: insets,
              child: semanticLabel != null
                  ? ExcludeSemantics(child: child)
                  : child,
            ),
          );
        },
      ),
    );
  }
}
