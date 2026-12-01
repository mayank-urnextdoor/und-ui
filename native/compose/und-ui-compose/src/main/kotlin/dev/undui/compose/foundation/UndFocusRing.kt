package dev.undui.compose.foundation

import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.Dp
import dev.undui.tokens.UndFocus

/** Minimum touch target for interactive UND components on Android (48 dp). */
val UndMinimumTarget: Dp = UndFocus.minimumTarget

/**
 * Draws the UND keyboard focus ring outside the bounds when [visible]: a [width] ring in [color]
 * offset by 2 dp, with a [halo] gap so it shows on solid fills. Focus is never animated.
 */
fun Modifier.undFocusRing(
    visible: Boolean,
    color: Color,
    halo: Color,
    width: Dp,
    cornerRadius: Dp,
): Modifier = if (!visible) {
    this
} else {
    drawWithContent {
        drawContent()
        val offset = UndFocus.offset.toPx()
        val stroke = width.toPx()
        // Halo fills the offset gap, then the ring sits outside it.
        val haloInset = offset / 2f
        drawRoundRect(
            color = halo,
            topLeft = Offset(-haloInset, -haloInset),
            size = Size(size.width + haloInset * 2, size.height + haloInset * 2),
            cornerRadius = CornerRadius(cornerRadius.toPx() + haloInset),
            style = Stroke(width = offset),
        )
        val ringInset = offset + stroke / 2f
        drawRoundRect(
            color = color,
            topLeft = Offset(-ringInset, -ringInset),
            size = Size(size.width + ringInset * 2, size.height + ringInset * 2),
            cornerRadius = CornerRadius(cornerRadius.toPx() + ringInset),
            style = Stroke(width = stroke),
        )
    }
}
