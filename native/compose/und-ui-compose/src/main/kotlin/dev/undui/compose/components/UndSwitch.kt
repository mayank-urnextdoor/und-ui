package dev.undui.compose.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.BiasAlignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import dev.undui.compose.foundation.UndInteraction
import dev.undui.compose.foundation.UndMinimumTarget
import dev.undui.compose.foundation.UndMotionPolicy
import dev.undui.compose.foundation.UndSpringPreset
import dev.undui.compose.foundation.undFocusRing
import dev.undui.compose.theme.UndTheme
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndDensity
import dev.undui.tokens.UndSpacing
import dev.undui.tokens.UndTypography

/** Track and thumb metrics of [UndSwitch]. Same numbers as the Flutter and Swift packages. */
@Immutable
data class UndSwitchMetrics(val trackWidth: Dp, val trackHeight: Dp, val thumb: Dp, val inset: Dp) {
    companion object {
        fun of(density: UndDensity): UndSwitchMetrics {
            val height = when (density) {
                UndDensity.Compact -> 20.dp
                UndDensity.Comfortable -> 24.dp
                UndDensity.Touch -> 28.dp
            }
            val inset = 3.dp
            return UndSwitchMetrics(height * 1.75f, height, height - inset * 2, inset)
        }
    }
}

/** Resolved colours of [UndSwitch]. */
@Immutable
data class UndSwitchColors(val track: Color, val thumb: Color, val label: Color) {
    companion object {
        fun resolve(c: UndColors, checked: Boolean, state: UndInteraction): UndSwitchColors {
            val track: Color
            val thumb: Color
            when {
                !state.enabled -> {
                    track = if (checked) c.bgMutedActive else c.bgMutedHover
                    thumb = c.bgSubtle
                }
                checked -> {
                    track = if (state.hovered) c.accentSolidHover else c.accentSolid
                    thumb = c.fgOnAccent
                }
                else -> {
                    track = if (state.hovered) c.borderControlHover else c.borderControl
                    thumb = c.bgSurface
                }
            }
            return UndSwitchColors(track, thumb, if (state.enabled) c.fgDefault else c.fgDisabled)
        }
    }
}

/**
 * An on/off switch.
 *
 * - TalkBack: role Switch with on/off state and the label as its name. The label and track are
 *   one node and one 48 dp-tall touch target.
 * - The thumb moves with the theme's snappy spring, or instantly with "Remove animations".
 * - The track mirrors in RTL.
 * - Provide [label] (visible) or [semanticLabel] (TalkBack only).
 */
@Composable
fun UndSwitch(
    checked: Boolean,
    onCheckedChange: ((Boolean) -> Unit)?,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    label: String? = null,
    semanticLabel: String? = null,
) {
    require(label != null || semanticLabel != null) { "UndSwitch needs a label or a semanticLabel" }
    val theme = UndTheme.current
    val source = remember { MutableInteractionSource() }
    val hovered by source.collectIsHoveredAsState()
    val focused by source.collectIsFocusedAsState()
    val isEnabled = enabled && onCheckedChange != null
    val reduced = theme.reducedMotion
    val motion = theme.spec.motion
    val colors = UndSwitchColors.resolve(theme.colors, checked, UndInteraction(isEnabled, hovered))
    val m = UndSwitchMetrics.of(theme.density)
    val position by animateFloatAsState(
        if (checked) 1f else -1f,
        UndMotionPolicy.springSpec(UndSpringPreset.Snappy, motion, reduced),
        label = "thumb",
    )
    val track by animateColorAsState(
        colors.track,
        UndMotionPolicy.springSpec(UndSpringPreset.Snappy, motion, reduced),
        label = "track",
    )
    val trackShape = RoundedCornerShape(theme.spec.radii.full)

    Row(
        modifier = modifier
            .heightIn(min = UndMinimumTarget)
            .semantics { if (semanticLabel != null) contentDescription = semanticLabel }
            .toggleable(
                value = checked,
                interactionSource = source,
                indication = null,
                enabled = isEnabled,
                role = Role.Switch,
                onValueChange = { onCheckedChange?.invoke(it) },
            ),
        horizontalArrangement = Arrangement.spacedBy(UndSpacing.s3),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .undFocusRing(
                    visible = focused,
                    color = theme.colors.focusRing,
                    halo = theme.colors.bgCanvas,
                    width = theme.focusWidth,
                    cornerRadius = m.trackHeight / 2,
                )
                .size(width = m.trackWidth, height = m.trackHeight)
                .background(track, trackShape)
                .then(
                    if (theme.highContrast) {
                        Modifier.border(1.dp, theme.colors.borderStrong, trackShape)
                    } else {
                        Modifier
                    },
                )
                .padding(m.inset),
        ) {
            Box(
                modifier = Modifier
                    // BiasAlignment mirrors in RTL: -1 is start, 1 is end.
                    .align(BiasAlignment(position, 0f))
                    .size(m.thumb)
                    .shadow(if (isEnabled) 1.dp else 0.dp, CircleShape, clip = false)
                    .background(colors.thumb, CircleShape),
            )
        }
        if (label != null) {
            BasicText(
                text = label,
                // With a semanticLabel, TalkBack reads that instead of the visible text.
                modifier = if (semanticLabel != null) Modifier.clearAndSetSemantics {} else Modifier,
                style = UndTypography.bodyMd.copy(color = colors.label),
            )
        }
    }
}
