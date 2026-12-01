package dev.undui.compose.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import dev.undui.compose.foundation.UndInteraction
import dev.undui.compose.foundation.UndMinimumTarget
import dev.undui.compose.foundation.UndMotionPolicy
import dev.undui.compose.foundation.UndSpringPreset
import dev.undui.compose.foundation.UndTone
import dev.undui.compose.foundation.UndToneColors
import dev.undui.compose.foundation.undFocusRing
import dev.undui.compose.theme.LocalUndContentColor
import dev.undui.compose.theme.UndTheme
import dev.undui.compose.theme.UndThemeData
import dev.undui.tokens.UndBorderWidth
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndDensity
import dev.undui.tokens.UndIconSize
import dev.undui.tokens.UndReducedMotion
import dev.undui.tokens.UndSpacing
import dev.undui.tokens.UndTypography

/** Visual style of [UndButton]. */
enum class UndButtonVariant {
    /** Filled with the tone's solid colour. The default. */
    Solid,

    /** Subtle tone-tinted fill. */
    Soft,

    /** Transparent with a tone border. */
    Outline,

    /** Transparent until hovered or pressed. */
    Ghost,

    /** Underlined text with no container (the touch target is still 48 dp). */
    Link,
}

/** Size of [UndButton]. Heights follow the theme density (comfortable: 32, 40, 48 dp). */
enum class UndButtonSize { Sm, Md, Lg }

/** Size metrics of a button. Same numbers as the Flutter and Swift packages. */
@Immutable
data class UndButtonMetrics(
    val height: Dp,
    val paddingX: Dp,
    val gap: Dp,
    val iconSize: Dp,
    val fontSize: Float,
) {
    companion object {
        fun of(theme: UndThemeData, size: UndButtonSize): UndButtonMetrics {
            val control = theme.control
            val compact = theme.density == UndDensity.Compact
            val padScale = if (compact) 0.75f else 1f
            return when (size) {
                UndButtonSize.Sm -> UndButtonMetrics(
                    height = control.sm,
                    paddingX = UndSpacing.s3 * padScale,
                    gap = UndSpacing.s1p5,
                    iconSize = UndIconSize.sm,
                    fontSize = if (compact) 13f else 14f,
                )
                UndButtonSize.Md -> UndButtonMetrics(
                    height = control.md,
                    paddingX = UndSpacing.s4 * padScale,
                    gap = UndSpacing.s2,
                    iconSize = if (compact) UndIconSize.sm else UndIconSize.md,
                    fontSize = if (compact) 14f else 16f,
                )
                UndButtonSize.Lg -> UndButtonMetrics(
                    height = control.lg,
                    paddingX = UndSpacing.s5 * padScale,
                    gap = UndSpacing.s2,
                    iconSize = UndIconSize.md,
                    fontSize = if (compact) 16f else 17f,
                )
            }
        }
    }
}

/** Resolved colours for one button state. */
@Immutable
data class UndButtonColors(val background: Color, val foreground: Color, val border: Color) {
    companion object {
        /** Resolves colours for [variant] and [tone] in [state]. Mirrors Flutter and Swift. */
        fun resolve(
            c: UndColors,
            variant: UndButtonVariant,
            tone: UndTone,
            state: UndInteraction,
        ): UndButtonColors {
            val clear = Color.Transparent
            val t = UndToneColors.resolve(c, tone)
            val active = state.hovered || state.pressed
            if (!state.enabled) {
                return when (variant) {
                    UndButtonVariant.Solid ->
                        UndButtonColors(c.bgMutedHover, c.fgDisabled, c.bgMutedHover)
                    UndButtonVariant.Soft -> UndButtonColors(c.bgSubtle, c.fgDisabled, clear)
                    UndButtonVariant.Outline -> UndButtonColors(clear, c.fgDisabled, c.borderSubtle)
                    UndButtonVariant.Ghost, UndButtonVariant.Link ->
                        UndButtonColors(clear, c.fgDisabled, clear)
                }
            }
            return when (variant) {
                UndButtonVariant.Solid -> {
                    val bg = if (active) t.solidHover else t.solid
                    UndButtonColors(bg, t.onSolid, bg)
                }
                UndButtonVariant.Soft -> UndButtonColors(
                    background = when {
                        state.pressed -> t.bgActive
                        state.hovered -> t.bgHover
                        else -> t.bg
                    },
                    foreground = t.fg,
                    border = clear,
                )
                UndButtonVariant.Outline -> UndButtonColors(
                    background = when {
                        state.pressed -> t.bgHover
                        state.hovered -> t.bg
                        else -> clear
                    },
                    foreground = t.fg,
                    border = if (tone == UndTone.Neutral) {
                        if (active) c.borderStrong else c.borderDefault
                    } else {
                        if (active) t.solid else t.border
                    },
                )
                UndButtonVariant.Ghost -> UndButtonColors(
                    background = when {
                        state.pressed -> t.bgHover
                        state.hovered -> t.bg
                        else -> clear
                    },
                    foreground = t.fg,
                    border = clear,
                )
                UndButtonVariant.Link -> UndButtonColors(clear, t.fg, clear)
            }
        }
    }
}

/**
 * A button that triggers an action.
 *
 * - Variants Solid, Soft, Outline, Ghost, Link; tones Neutral, Primary, Danger, Success, Warning,
 *   Info; sizes Sm, Md, Lg.
 * - TalkBack: role Button, enabled state, and [loadingLabel] as the state description while
 *   [loading] (a polite live region announces it).
 * - [loading] keeps focus and the label width, shows a spinner and blocks [onClick].
 * - The touch target is at least 48 x 48 dp even when the visual is smaller. Keyboard focus shows
 *   the UND focus ring. Start content sits on the right in RTL.
 */
@Composable
fun UndButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    variant: UndButtonVariant = UndButtonVariant.Solid,
    tone: UndTone = UndTone.Primary,
    size: UndButtonSize = UndButtonSize.Md,
    loading: Boolean = false,
    loadingLabel: String = "Loading",
    fullWidth: Boolean = false,
    interactionSource: MutableInteractionSource? = null,
    content: @Composable RowScope.() -> Unit,
) {
    val theme = UndTheme.current
    val source = interactionSource ?: remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val hovered by source.collectIsHoveredAsState()
    val focused by source.collectIsFocusedAsState()
    val reduced = theme.reducedMotion
    val motion = theme.spec.motion
    val isLink = variant == UndButtonVariant.Link
    val m = UndButtonMetrics.of(theme, size)
    val target = UndButtonColors.resolve(
        theme.colors, variant, tone, UndInteraction(enabled, hovered, pressed),
    )
    val duration = if (hovered || pressed) motion.motionHover else motion.motionHoverOut
    val background by animateColorAsState(
        target.background, UndMotionPolicy.tweenSpec(duration, motion, reduced), label = "bg",
    )
    val border by animateColorAsState(
        target.border, UndMotionPolicy.tweenSpec(duration, motion, reduced), label = "border",
    )
    val scale by animateFloatAsState(
        UndMotionPolicy.pressScale(if (isLink) 1f else 0.97f, pressed, reduced),
        UndMotionPolicy.springSpec(UndSpringPreset.Snap, motion, reduced),
        label = "press",
    )
    val radius = theme.spec.radii.md
    val shape = RoundedCornerShape(radius)
    val minHeight = if (isLink) 0.dp else m.height

    Box(
        modifier = modifier
            .then(if (fullWidth) Modifier.fillMaxWidth() else Modifier)
            .defaultMinSize(minWidth = UndMinimumTarget, minHeight = UndMinimumTarget)
            .semantics {
                if (loading) {
                    stateDescription = loadingLabel
                    liveRegion = LiveRegionMode.Polite
                }
            }
            .clickable(
                interactionSource = source,
                indication = null,
                enabled = enabled,
                role = Role.Button,
                onClick = { if (!loading) onClick() },
            ),
        contentAlignment = Alignment.Center,
    ) {
        Row(
            modifier = Modifier
                .then(if (fullWidth) Modifier.fillMaxWidth() else Modifier)
                .scale(scale)
                .undFocusRing(
                    visible = focused,
                    color = theme.colors.focusRing,
                    halo = theme.colors.bgCanvas,
                    width = theme.focusWidth,
                    cornerRadius = radius,
                )
                .defaultMinSize(minWidth = minHeight, minHeight = minHeight)
                .clip(shape)
                .background(background, shape)
                .border(UndBorderWidth.thin, border, shape)
                .padding(
                    PaddingValues(
                        horizontal = if (isLink) 0.dp else m.paddingX,
                        vertical = if (isLink) 0.dp else UndSpacing.s1,
                    ),
                ),
            horizontalArrangement = Arrangement.spacedBy(m.gap, Alignment.CenterHorizontally),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Box(contentAlignment = Alignment.Center) {
                Row(
                    modifier = Modifier.alpha(if (loading) 0f else 1f),
                    horizontalArrangement = Arrangement.spacedBy(m.gap),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    CompositionLocalProvider(LocalUndContentColor provides target.foreground) {
                        content()
                    }
                }
                if (loading) {
                    // Reduced motion slows the spinner instead of stopping it.
                    val period = if (reduced) UndReducedMotion.MOTION_SPINNER else motion.motionSpinner
                    UndSpinner(color = target.foreground, size = m.iconSize * 0.9f, periodMillis = period)
                }
            }
        }
    }
}

/** A button with a text [text] label. See the content overload for details. */
@Composable
fun UndButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    variant: UndButtonVariant = UndButtonVariant.Solid,
    tone: UndTone = UndTone.Primary,
    size: UndButtonSize = UndButtonSize.Md,
    loading: Boolean = false,
    loadingLabel: String = "Loading",
    fullWidth: Boolean = false,
) {
    val theme = UndTheme.current
    val m = UndButtonMetrics.of(theme, size)
    UndButton(
        onClick = onClick,
        modifier = modifier,
        enabled = enabled,
        variant = variant,
        tone = tone,
        size = size,
        loading = loading,
        loadingLabel = loadingLabel,
        fullWidth = fullWidth,
    ) {
        val color = LocalUndContentColor.current
        BasicText(
            text = text,
            style = UndTypography.labelMd.copy(
                fontSize = m.fontSize.sp,
                lineHeight = (m.fontSize * 1.25f).sp,
                fontWeight = FontWeight.SemiBold,
                color = color,
                textAlign = TextAlign.Center,
                textDecoration = if (variant == UndButtonVariant.Link) {
                    TextDecoration.Underline
                } else {
                    null
                },
            ),
        )
    }
}

/** A small indeterminate spinner. Decorative: the button exposes the loading state. */
@Composable
internal fun UndSpinner(color: Color, size: Dp, periodMillis: Int) {
    val transition = rememberInfiniteTransition(label = "spinner")
    val angle by transition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = periodMillis, easing = LinearEasing),
            repeatMode = RepeatMode.Restart,
        ),
        label = "angle",
    )
    val strokeWidth = 2.dp
    Canvas(modifier = Modifier.size(size)) {
        drawArc(
            color = color,
            startAngle = angle,
            sweepAngle = 270f,
            useCenter = false,
            style = Stroke(width = strokeWidth.toPx(), cap = StrokeCap.Round),
        )
    }
}
