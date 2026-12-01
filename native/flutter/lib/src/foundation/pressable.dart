import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../theme/und_theme.dart';
import '../tokens/tokens.dart';
import 'motion.dart';

/// The live interaction state of an UND control.
@immutable
class UndInteraction {
  /// Creates an interaction snapshot.
  const UndInteraction({
    this.enabled = true,
    this.hovered = false,
    this.focused = false,
    this.pressed = false,
  });

  /// Whether the control accepts input.
  final bool enabled;

  /// A mouse pointer is over the control.
  final bool hovered;

  /// The control has keyboard focus and focus should be shown
  /// (the equivalent of CSS `:focus-visible`).
  final bool focused;

  /// A pointer is pressing the control.
  final bool pressed;
}

/// Builds the visual part of an [UndPressable] for an interaction state.
typedef UndInteractionBuilder =
    Widget Function(BuildContext context, UndInteraction state);

/// Activates an [UndPressable] from the keyboard.
///
/// UND controls bind their own keys to this intent instead of the app-wide
/// [ActivateIntent], so a control can choose its keys (a checkbox ignores
/// Enter, as in the APG checkbox pattern).
class UndActivateIntent extends Intent {
  /// Creates the intent.
  const UndActivateIntent();
}

/// The keys that activate UND buttons and switches: Enter, numpad Enter and
/// Space.
const Map<ShortcutActivator, Intent> undActivateShortcuts =
    <ShortcutActivator, Intent>{
      SingleActivator(LogicalKeyboardKey.enter): UndActivateIntent(),
      SingleActivator(LogicalKeyboardKey.numpadEnter): UndActivateIntent(),
      SingleActivator(LogicalKeyboardKey.space): UndActivateIntent(),
    };

/// Space only (APG checkbox pattern).
const Map<ShortcutActivator, Intent> undSpaceShortcuts =
    <ShortcutActivator, Intent>{
      SingleActivator(LogicalKeyboardKey.space): UndActivateIntent(),
    };

/// Shared interaction engine for UND controls.
///
/// It provides keyboard focus and activation (Enter and Space by default),
/// hover and focus-visible tracking, the mouse cursor, a press-scale spring
/// (skipped under reduced motion) and a minimum hit target of
/// [UndFocus.minimumTarget] (44 x 44) around a possibly smaller visual.
///
/// It does not add semantics: each control wraps it in its own [Semantics].
class UndPressable extends StatefulWidget {
  /// Creates a pressable region.
  const UndPressable({
    super.key,
    required this.onPressed,
    this.enabled = true,
    this.focusNode,
    this.autofocus = false,
    this.pressScale = 0.97,
    this.shortcuts = undActivateShortcuts,
    this.minSize = UndFocus.minimumTarget,
    this.mouseCursor,
    this.centerChild = true,
    required this.builder,
  });

  /// Called on tap or keyboard activation. When `null` while [enabled] is
  /// true (for example a loading button), the control keeps focus but does
  /// nothing.
  final VoidCallback? onPressed;

  /// Whether the control can be focused and hovered. Disabled controls leave
  /// the tab order.
  final bool enabled;

  /// Optional external focus node.
  final FocusNode? focusNode;

  /// Request focus on first build.
  final bool autofocus;

  /// Scale while pressed (1.0 disables it).
  final double pressScale;

  /// Keyboard activators. Defaults to Enter, numpad Enter and Space.
  final Map<ShortcutActivator, Intent> shortcuts;

  /// Minimum hit-target edge in logical pixels.
  final double minSize;

  /// Overrides the cursor. Defaults to click when actionable, forbidden when
  /// disabled and basic otherwise.
  final MouseCursor? mouseCursor;

  /// Centres a smaller visual inside the minimum hit target. Set to false
  /// for surfaces that should fill their parent's width (cards).
  final bool centerChild;

  /// Builds the visual.
  final UndInteractionBuilder builder;

  @override
  State<UndPressable> createState() => _UndPressableState();
}

class _UndPressableState extends State<UndPressable>
    with SingleTickerProviderStateMixin {
  late final UndSpringController _scale = UndSpringController(
    vsync: this,
    value: 1,
  );
  bool _hovered = false;
  bool _focused = false;
  bool _pressed = false;

  bool get _actionable => widget.enabled && widget.onPressed != null;

  @override
  void didUpdateWidget(UndPressable oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!_actionable && _pressed) {
      _setPressed(false);
    }
  }

  @override
  void dispose() {
    _scale.dispose();
    super.dispose();
  }

  void _setPressed(bool value) {
    if (_pressed == value) {
      return;
    }
    setState(() => _pressed = value);
    final bool reduced = UndMotionPolicy.reduced(context);
    final UndMotion motion = _motion;
    if (reduced || widget.pressScale == 1.0) {
      _scale.jumpTo(1);
      return;
    }
    _scale.animateTo(
      value ? widget.pressScale : 1.0,
      spring: value ? motion.springSnap : motion.springSnappy,
      reduced: false,
    );
  }

  UndMotion get _motion => UndTheme.of(context).motion;

  Widget _maybeCenter(Widget child) {
    if (!widget.centerChild) {
      return child;
    }
    return Align(widthFactor: 1, heightFactor: 1, child: child);
  }

  void _activate() {
    if (_actionable) {
      widget.onPressed!();
    }
  }

  @override
  Widget build(BuildContext context) {
    final MouseCursor cursor =
        widget.mouseCursor ??
        (!widget.enabled
            ? SystemMouseCursors.forbidden
            : widget.onPressed == null
            ? SystemMouseCursors.basic
            : SystemMouseCursors.click);
    final UndInteraction state = UndInteraction(
      enabled: widget.enabled,
      hovered: _hovered && widget.enabled,
      focused: _focused && widget.enabled,
      pressed: _pressed,
    );
    return FocusableActionDetector(
      enabled: widget.enabled,
      focusNode: widget.focusNode,
      autofocus: widget.autofocus,
      mouseCursor: cursor,
      shortcuts: widget.shortcuts,
      actions: <Type, Action<Intent>>{
        UndActivateIntent: CallbackAction<UndActivateIntent>(
          onInvoke: (UndActivateIntent intent) {
            _activate();
            return null;
          },
        ),
      },
      onShowHoverHighlight: (bool value) => setState(() => _hovered = value),
      onShowFocusHighlight: (bool value) => setState(() => _focused = value),
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        excludeFromSemantics: true,
        onTapDown: _actionable ? (_) => _setPressed(true) : null,
        onTapUp: _actionable ? (_) => _setPressed(false) : null,
        onTapCancel: _actionable ? () => _setPressed(false) : null,
        onTap: _actionable ? _activate : null,
        child: ConstrainedBox(
          constraints: BoxConstraints(
            minWidth: widget.minSize,
            minHeight: widget.minSize,
          ),
          child: _maybeCenter(
            AnimatedBuilder(
              animation: _scale.animation,
              builder: (BuildContext context, Widget? child) =>
                  Transform.scale(scale: _scale.value, child: child),
              child: widget.builder(context, state),
            ),
          ),
        ),
      ),
    );
  }
}
