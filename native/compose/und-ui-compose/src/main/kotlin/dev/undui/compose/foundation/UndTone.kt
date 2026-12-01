package dev.undui.compose.foundation

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import dev.undui.tokens.UndColors

/** Colour intent shared by buttons and badges. */
enum class UndTone {
    /** Neutral chrome (no colour meaning). */
    Neutral,

    /** The theme accent. Default for buttons. */
    Primary,

    /** Destructive or error. */
    Danger,

    /** Positive outcome. */
    Success,

    /** Needs attention. */
    Warning,

    /** Informational. */
    Info,
}

/** The semantic colour roles for one [UndTone]. Same mapping as the Flutter and Swift packages. */
@Immutable
data class UndToneColors(
    /** Solid fill (step 9). */
    val solid: Color,
    /** Solid fill when hovered or pressed (step 10). */
    val solidHover: Color,
    /** Text and icons on [solid]. */
    val onSolid: Color,
    /** Subtle fill (step 3). */
    val bg: Color,
    /** Subtle fill when hovered (step 4). */
    val bgHover: Color,
    /** Subtle fill when pressed (step 5). */
    val bgActive: Color,
    /** Outline (step 7). */
    val border: Color,
    /** Text and icons on transparent or subtle backgrounds (step 11). */
    val fg: Color,
) {
    companion object {
        /** Resolves [tone] against [c]. */
        fun resolve(c: UndColors, tone: UndTone): UndToneColors = when (tone) {
            UndTone.Neutral -> UndToneColors(
                solid = c.bgInverse,
                solidHover = lerp(c.bgInverse, c.fgInverse, 0.14f),
                onSolid = c.fgInverse,
                bg = c.bgMuted,
                bgHover = c.bgMutedHover,
                bgActive = c.bgMutedActive,
                border = c.borderDefault,
                fg = c.fgDefault,
            )
            UndTone.Primary -> UndToneColors(
                solid = c.accentSolid,
                solidHover = c.accentSolidHover,
                onSolid = c.fgOnAccent,
                bg = c.accentBg,
                bgHover = c.accentBgHover,
                bgActive = c.accentBgActive,
                border = c.accentBorder,
                fg = c.accentFg,
            )
            UndTone.Danger -> status(
                c.statusDangerSolid, c.statusDangerSolidHover, c.statusDangerOnSolid,
                c.statusDangerBg, c.statusDangerBgHover, c.statusDangerBorder, c.statusDangerFg,
            )
            UndTone.Success -> status(
                c.statusSuccessSolid, c.statusSuccessSolidHover, c.statusSuccessOnSolid,
                c.statusSuccessBg, c.statusSuccessBgHover, c.statusSuccessBorder,
                c.statusSuccessFg,
            )
            UndTone.Warning -> status(
                c.statusWarningSolid, c.statusWarningSolidHover, c.statusWarningOnSolid,
                c.statusWarningBg, c.statusWarningBgHover, c.statusWarningBorder,
                c.statusWarningFg,
            )
            UndTone.Info -> status(
                c.statusInfoSolid, c.statusInfoSolidHover, c.statusInfoOnSolid,
                c.statusInfoBg, c.statusInfoBgHover, c.statusInfoBorder, c.statusInfoFg,
            )
        }

        @Suppress("LongParameterList")
        private fun status(
            solid: Color,
            solidHover: Color,
            onSolid: Color,
            bg: Color,
            bgHover: Color,
            border: Color,
            fg: Color,
        ) = UndToneColors(
            solid = solid,
            solidHover = solidHover,
            onSolid = onSolid,
            bg = bg,
            bgHover = bgHover,
            // No token for a pressed status fill: blend hover toward the border.
            bgActive = lerp(bgHover, border, 0.35f),
            border = border,
            fg = fg,
        )
    }
}

/** Pointer and press state of an interactive component. */
@Immutable
data class UndInteraction(
    val enabled: Boolean = true,
    val hovered: Boolean = false,
    val pressed: Boolean = false,
)
