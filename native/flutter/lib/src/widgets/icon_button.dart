import 'package:flutter/widgets.dart';

import '../foundation/tone.dart';
import 'button.dart';

/// A square, icon-only button.
///
/// [semanticLabel] is required: it is the accessible name, because an icon
/// alone has none. The visual is square (32, 40 or 48 by density) and the hit
/// target is at least 44 x 44. Keyboard, focus, loading and colours match
/// [UndButton]. Defaults to the ghost variant with the neutral tone.
class UndIconButton extends StatelessWidget {
  /// Creates an icon button.
  const UndIconButton({
    super.key,
    required this.icon,
    required this.semanticLabel,
    required this.onPressed,
    this.variant = UndButtonVariant.ghost,
    this.tone = UndTone.neutral,
    this.size = UndButtonSize.md,
    this.loading = false,
    this.loadingLabel,
    this.focusNode,
    this.autofocus = false,
  }) : assert(
         variant != UndButtonVariant.link,
         'Icon buttons have no link variant',
       );

  /// The icon (for example an [Icon] or a [CustomPaint]).
  final Widget icon;

  /// Accessible name (required).
  final String semanticLabel;

  /// Action; `null` disables.
  final VoidCallback? onPressed;

  /// Visual style (not link).
  final UndButtonVariant variant;

  /// Colour intent.
  final UndTone tone;

  /// Size.
  final UndButtonSize size;

  /// Loading state.
  final bool loading;

  /// Loading announcement.
  final String? loadingLabel;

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
      fullWidth: false,
      semanticLabel: semanticLabel,
      focusNode: focusNode,
      autofocus: autofocus,
      square: true,
      contentBuilder: (BuildContext context, UndButtonMetrics m) => icon,
    );
  }
}
