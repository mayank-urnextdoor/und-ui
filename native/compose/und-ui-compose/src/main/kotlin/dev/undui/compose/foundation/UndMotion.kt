package dev.undui.compose.foundation

import androidx.compose.animation.core.AnimationSpec
import androidx.compose.animation.core.snap
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import dev.undui.tokens.UndMotion
import dev.undui.tokens.UndSpringSpec

/** The six UND spring presets. Each theme tunes their physics through its tempo. */
enum class UndSpringPreset {
    Snap,
    Smooth,
    Snappy,
    Gentle,
    Bouncy,
    Expressive,
    ;

    /** The preset's physics in [motion]. */
    fun of(motion: UndMotion): UndSpringSpec = when (this) {
        Snap -> motion.springSnap
        Smooth -> motion.springSmooth
        Snappy -> motion.springSnappy
        Gentle -> motion.springGentle
        Bouncy -> motion.springBouncy
        Expressive -> motion.springExpressive
    }
}

/**
 * Reduced-motion rules from the UND design language (report section 4.6): spatial motion and
 * springs are removed and value changes are instant. The signal is Android's "Remove animations"
 * setting, read once by `UndTheme` into `UndThemeData.reducedMotion`.
 */
object UndMotionPolicy {
    /** A spring with the preset's physics, or [snap] when [reduced]. */
    fun <T> springSpec(
        preset: UndSpringPreset,
        motion: UndMotion,
        reduced: Boolean,
    ): AnimationSpec<T> =
        if (reduced) {
            snap()
        } else {
            val s = preset.of(motion)
            spring(dampingRatio = s.dampingRatio, stiffness = s.stiffness)
        }

    /** A tween of [durationMillis] with the theme's enter easing, or [snap] when [reduced]. */
    fun <T> tweenSpec(durationMillis: Int, motion: UndMotion, reduced: Boolean): AnimationSpec<T> =
        if (reduced || durationMillis <= 0) {
            snap()
        } else {
            tween(durationMillis = durationMillis, easing = motion.motionEaseEnter)
        }

    /** Press scale for a pressed control: [scale], or 1 when [reduced]. */
    fun pressScale(scale: Float, pressed: Boolean, reduced: Boolean): Float =
        if (pressed && !reduced) scale else 1f
}
