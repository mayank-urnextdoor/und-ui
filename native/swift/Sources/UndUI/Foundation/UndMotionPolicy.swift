import Foundation
import UndUITokens

/// The six UND spring presets. Each theme tunes their physics through its tempo.
public enum UndSpringPreset: String, CaseIterable, Sendable {
    /// Critically damped and fast: presses, small state changes.
    case snap
    /// Critically damped: layout and size changes.
    case smooth
    /// Slight overshoot: toggles and selection.
    case snappy
    /// Slow and soft: sheets and large surfaces.
    case gentle
    /// Visible bounce: playful confirmations.
    case bouncy
    /// The most character: celebrations (expressive themes).
    case expressive

    /// The preset's physics in `motion`.
    public func spring(in motion: UndMotion) -> UndSpring {
        switch self {
        case .snap: return motion.springSnap
        case .smooth: return motion.springSmooth
        case .snappy: return motion.springSnappy
        case .gentle: return motion.springGentle
        case .bouncy: return motion.springBouncy
        case .expressive: return motion.springExpressive
        }
    }
}

/// Reduced-motion rules from the UND design language (report section 4.6).
///
/// Spatial motion (scale, slide, spring overshoot) is removed and value changes are instant.
/// The signal is `accessibilityReduceMotion` (Reduce Motion on iOS, visionOS and macOS).
public enum UndMotionPolicy {
    /// The spring to run, or `nil` when the change should be instant.
    public static func spring(
        _ preset: UndSpringPreset, in motion: UndMotion, reduceMotion: Bool
    ) -> UndSpring? {
        reduceMotion ? nil : preset.spring(in: motion)
    }

    /// `duration`, or the reduced-motion duration (0 unless the token says otherwise).
    public static func duration(
        _ duration: TimeInterval, reduced: TimeInterval = 0, reduceMotion: Bool
    ) -> TimeInterval {
        reduceMotion ? reduced : duration
    }

    /// Press scale for a pressed control: `scale`, or 1 under reduced motion.
    public static func pressScale(_ scale: CGFloat, pressed: Bool, reduceMotion: Bool) -> CGFloat {
        pressed && !reduceMotion ? scale : 1
    }
}
