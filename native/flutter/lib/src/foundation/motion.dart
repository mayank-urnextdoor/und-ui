import 'package:flutter/physics.dart';
import 'package:flutter/widgets.dart';

import '../tokens/tokens.dart';

/// Reduced-motion helpers.
///
/// UND follows the design-language rules: spatial motion (scale, translate)
/// is removed, in-place value changes (switch thumb, checkmark) are instant,
/// and loops slow down. The signal is `MediaQuery.disableAnimationsOf`, which
/// maps to "Remove animations" on Android, Reduce Motion on iOS and macOS,
/// and the "Show animations" setting on Windows.
abstract final class UndMotionPolicy {
  /// Whether the user asked for reduced motion.
  static bool reduced(BuildContext context) =>
      MediaQuery.maybeDisableAnimationsOf(context) ?? false;

  /// [duration], or [Duration.zero] under reduced motion.
  static Duration duration(BuildContext context, Duration duration) =>
      reduced(context) ? Duration.zero : duration;
}

/// Drives a single value with UND spring presets.
///
/// Springs are interruptible: retargeting mid-flight keeps the current
/// velocity. Under reduced motion [animateTo] jumps straight to the target.
class UndSpringController {
  /// Creates a controller starting at [value].
  UndSpringController({required TickerProvider vsync, double value = 0})
    : _controller = AnimationController.unbounded(vsync: vsync, value: value);

  final AnimationController _controller;

  /// Listenable animation of the current value.
  Animation<double> get animation => _controller;

  /// Current value.
  double get value => _controller.value;

  /// Moves to [target] with [spring]. Instant when [reduced] is true.
  TickerFuture animateTo(
    double target, {
    required UndSpring spring,
    required bool reduced,
  }) {
    if (reduced) {
      _controller.stop();
      _controller.value = target;
      return TickerFuture.complete();
    }
    if (_controller.value == target && !_controller.isAnimating) {
      return TickerFuture.complete();
    }
    final SpringSimulation simulation = SpringSimulation(
      spring.description,
      _controller.value,
      target,
      _controller.velocity,
      tolerance: const Tolerance(distance: 0.001, velocity: 0.01),
    );
    return _controller.animateWith(simulation);
  }

  /// Sets [target] without animating.
  void jumpTo(double target) {
    _controller.stop();
    _controller.value = target;
  }

  /// Releases the ticker.
  void dispose() => _controller.dispose();
}
