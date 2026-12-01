package dev.undui.compose.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import dev.undui.compose.foundation.UndTone
import dev.undui.compose.foundation.UndToneColors
import dev.undui.compose.theme.UndTheme
import dev.undui.tokens.UndBorderWidth
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndSpacing
import dev.undui.tokens.UndTypography

/** Visual style of [UndBadge]. */
enum class UndBadgeVariant { Solid, Soft, Outline }

/** Size of [UndBadge]. */
enum class UndBadgeSize { Sm, Md }

/** Resolved colours of [UndBadge]. */
@Immutable
data class UndBadgeColors(
    val background: Color,
    val foreground: Color,
    val border: Color,
    /** Colour of the optional status dot. */
    val dot: Color,
) {
    companion object {
        fun resolve(c: UndColors, tone: UndTone, variant: UndBadgeVariant): UndBadgeColors {
            val t = UndToneColors.resolve(c, tone)
            return when (variant) {
                UndBadgeVariant.Solid -> UndBadgeColors(t.solid, t.onSolid, t.solid, t.onSolid)
                UndBadgeVariant.Soft -> UndBadgeColors(t.bg, t.fg, t.bg, t.solid)
                UndBadgeVariant.Outline -> UndBadgeColors(Color.Transparent, t.fg, t.border, t.solid)
            }
        }
    }
}

/**
 * A static status label: Solid, Soft or Outline, any tone, two sizes, optional dot.
 *
 * TalkBack reads it as one text node. Pass [contentDescription] to give counts meaning, for
 * example a "3" badge read as "3 unread messages".
 */
@Composable
fun UndBadge(
    text: String,
    modifier: Modifier = Modifier,
    tone: UndTone = UndTone.Neutral,
    variant: UndBadgeVariant = UndBadgeVariant.Soft,
    size: UndBadgeSize = UndBadgeSize.Md,
    dot: Boolean = false,
    contentDescription: String? = null,
) {
    val theme = UndTheme.current
    val colors = UndBadgeColors.resolve(theme.colors, tone, variant)
    val small = size == UndBadgeSize.Sm
    val shape = RoundedCornerShape(theme.spec.radii.full)
    val a11y = if (contentDescription != null) {
        Modifier.clearAndSetSemantics { this.contentDescription = contentDescription }
    } else {
        Modifier.semantics(mergeDescendants = true) {}
    }
    Row(
        modifier = modifier
            .then(a11y)
            .heightIn(min = if (small) 20.dp else 24.dp)
            .background(colors.background, shape)
            .border(UndBorderWidth.thin, colors.border, shape)
            .padding(
                horizontal = if (small) UndSpacing.s1p5 else UndSpacing.s2,
                vertical = UndSpacing.s0p5,
            ),
        horizontalArrangement = Arrangement.spacedBy(UndSpacing.s1p5),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (dot) {
            Box(Modifier.size(6.dp).background(colors.dot, CircleShape))
        }
        BasicText(
            text = text,
            style = (if (small) UndTypography.labelSm else UndTypography.labelMd)
                .copy(color = colors.foreground),
        )
    }
}
