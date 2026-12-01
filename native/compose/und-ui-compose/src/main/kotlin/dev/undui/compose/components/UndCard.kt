package dev.undui.compose.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.isTraversalGroup
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import dev.undui.compose.foundation.UndMotionPolicy
import dev.undui.compose.foundation.UndSpringPreset
import dev.undui.compose.foundation.undFocusRing
import dev.undui.compose.theme.UndThemeData
import dev.undui.compose.theme.UndTheme
import dev.undui.tokens.UndBorderWidth
import dev.undui.tokens.UndBreakpoint
import dev.undui.tokens.UndSpacing

/** Visual style of [UndCard]. */
enum class UndCardVariant {
    /** Surface with a subtle border and a small shadow (larger when hovered). */
    Elevated,

    /** Surface with a border and no shadow. */
    Outlined,

    /** Subtle fill with no border. */
    Filled,
}

/** Resolved colours of [UndCard]. */
@Immutable
data class UndCardColors(val background: Color, val border: Color) {
    companion object {
        fun resolve(theme: UndThemeData, variant: UndCardVariant, hovered: Boolean): UndCardColors {
            val c = theme.colors
            val strong = hovered || theme.highContrast
            return when (variant) {
                UndCardVariant.Elevated, UndCardVariant.Outlined ->
                    UndCardColors(c.bgSurface, if (strong) c.borderStrong else c.borderSubtle)
                UndCardVariant.Filled -> UndCardColors(
                    background = if (hovered) c.bgMuted else c.bgSubtle,
                    border = if (theme.highContrast) c.borderStrong else Color.Transparent,
                )
            }
        }

        /** Shadow elevation: light mode only; dark mode relies on borders. */
        fun elevation(theme: UndThemeData, variant: UndCardVariant, hovered: Boolean): Dp = when {
            variant != UndCardVariant.Elevated || theme.dark -> 0.dp
            hovered -> 4.dp
            else -> 1.dp
        }
    }
}

/**
 * A surface that groups related content.
 *
 * - A static card is a traversal group; its children stay separate TalkBack nodes.
 * - With [onClick], the whole card is one button (children merge into its label). Don't put
 *   other buttons inside an interactive card.
 * - Padding is 16 dp, or 24 dp in windows 768 dp wide or more, unless you pass [padding].
 */
@Composable
fun UndCard(
    modifier: Modifier = Modifier,
    variant: UndCardVariant = UndCardVariant.Elevated,
    onClick: (() -> Unit)? = null,
    onClickLabel: String? = null,
    padding: Dp? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val theme = UndTheme.current
    val source = remember { MutableInteractionSource() }
    val interactive = onClick != null
    val pressed by source.collectIsPressedAsState()
    val hovered by source.collectIsHoveredAsState()
    val focused by source.collectIsFocusedAsState()
    val active = interactive && (hovered || pressed)
    val motion = theme.spec.motion
    val target = UndCardColors.resolve(theme, variant, active)
    val duration = if (active) motion.motionHover else motion.motionHoverOut
    val background by animateColorAsState(
        target.background,
        UndMotionPolicy.tweenSpec(duration, motion, theme.reducedMotion),
        label = "bg",
    )
    val scale by animateFloatAsState(
        UndMotionPolicy.pressScale(0.98f, interactive && pressed, theme.reducedMotion),
        UndMotionPolicy.springSpec(UndSpringPreset.Snap, motion, theme.reducedMotion),
        label = "press",
    )
    val radius = theme.spec.radii.xl
    val shape = RoundedCornerShape(radius)
    val windowWidth = with(LocalDensity.current) {
        LocalWindowInfo.current.containerSize.width.toDp()
    }
    val wide = windowWidth >= UndBreakpoint.md
    val insets = padding ?: if (wide) UndSpacing.s6 else UndSpacing.s4

    val behaviour = if (onClick != null) {
        Modifier.clickable(
            interactionSource = source,
            indication = null,
            onClickLabel = onClickLabel,
            role = Role.Button,
            onClick = onClick,
        )
    } else {
        Modifier.semantics { isTraversalGroup = true }
    }

    Column(
        modifier = modifier
            .scale(scale)
            .undFocusRing(
                visible = focused,
                color = theme.colors.focusRing,
                halo = theme.colors.bgCanvas,
                width = theme.focusWidth,
                cornerRadius = radius,
            )
            .shadow(UndCardColors.elevation(theme, variant, active), shape, clip = false)
            .background(background, shape)
            .border(UndBorderWidth.thin, target.border, shape)
            .then(behaviour)
            .padding(insets),
        content = content,
    )
}
