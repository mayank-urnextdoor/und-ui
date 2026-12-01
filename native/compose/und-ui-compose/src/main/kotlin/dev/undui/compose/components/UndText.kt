package dev.undui.compose.components

import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.intl.Locale
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import dev.undui.compose.theme.UndTheme
import dev.undui.compose.theme.UndThemeData
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndTypography

/** The UND type ramp. */
enum class UndTextVariant(
    /** Line-height multiplier for Indic scripts (same values as the Swift tokens). */
    val indicLineHeight: Float,
) {
    Display2xl(1.3f),
    DisplayXl(1.32f),
    DisplayLg(1.35f),
    HeadingXl(1.4f),
    HeadingLg(1.45f),
    HeadingMd(1.5f),
    HeadingSm(1.55f),
    BodyLg(1.8f),
    BodyMd(1.75f),
    BodySm(1.7f),
    LabelMd(1.5f),
    LabelSm(1.5f),
    Caption(1.6f),
    Code(1.55f),
    ;

    /** The generated text style. */
    val style: TextStyle
        get() = when (this) {
            Display2xl -> UndTypography.display2xl
            DisplayXl -> UndTypography.displayXl
            DisplayLg -> UndTypography.displayLg
            HeadingXl -> UndTypography.headingXl
            HeadingLg -> UndTypography.headingLg
            HeadingMd -> UndTypography.headingMd
            HeadingSm -> UndTypography.headingSm
            BodyLg -> UndTypography.bodyLg
            BodyMd -> UndTypography.bodyMd
            BodySm -> UndTypography.bodySm
            LabelMd -> UndTypography.labelMd
            LabelSm -> UndTypography.labelSm
            Caption -> UndTypography.caption
            Code -> UndTypography.code
        }

    /** Font role: "display", "heading", "body" or "code". */
    val role: String
        get() = when (this) {
            Display2xl, DisplayXl, DisplayLg -> "display"
            HeadingXl, HeadingLg, HeadingMd, HeadingSm -> "heading"
            Code -> "code"
            else -> "body"
        }
}

/** Text colour intent. */
enum class UndTextTone {
    Normal, Muted, Subtle, Accent, Danger, Success, Warning, Info, Disabled;

    /** The colour for this tone in [c]. */
    fun color(c: UndColors): Color = when (this) {
        Normal -> c.fgDefault
        Muted -> c.fgMuted
        Subtle -> c.fgSubtle
        Accent -> c.accentFg
        Danger -> c.statusDangerFg
        Success -> c.statusSuccessFg
        Warning -> c.statusWarningFg
        Info -> c.statusInfoFg
        Disabled -> c.fgDisabled
    }
}

/** Script handling for line height and letter spacing. */
enum class UndScript {
    /** Indic if the text contains Indic characters or the locale is an Indic language. */
    Auto,
    Latin,
    Indic,
    ;

    /** Whether to use Indic metrics for [text] in [language]. */
    fun isIndic(text: String, language: String): Boolean = when (this) {
        Latin -> false
        Indic -> true
        Auto -> containsIndic(text) || language in INDIC_LANGUAGES
    }

    companion object {
        /** ISO 639 codes that get Indic metrics. */
        val INDIC_LANGUAGES: Set<String> = setOf(
            "hi", "mr", "ne", "sa", "bn", "gu", "pa", "ta", "te", "kn", "ml", "or", "as", "kok",
            "mai", "sd", "doi", "brx", "mni", "sat",
        )

        /** Whether [text] contains characters from the Indic blocks (U+0900 to U+0DFF). */
        fun containsIndic(text: String): Boolean = text.any { it.code in 0x0900..0x0DFF }
    }
}

/** Resolves the full text style for [variant] in [theme]. */
fun undTextStyle(theme: UndThemeData, variant: UndTextVariant, indic: Boolean = false): TextStyle {
    var style = variant.style
    if (indic) style = UndTypography.indic(style, variant.indicLineHeight)
    val family = when (variant.role) {
        "code" -> FontFamily.Monospace
        "heading", "display" -> {
            val face = theme.spec.fontFamilies["heading"]?.firstOrNull().orEmpty()
            if (face.contains("Serif", ignoreCase = true)) FontFamily.Serif else null
        }
        else -> null
    }
    return if (family != null) style.copy(fontFamily = family) else style
}

/**
 * Text on the UND type ramp.
 *
 * Sizes are in sp, so text follows the user's font scale (including Android 14's non-linear
 * scaling up to 200%) with no clamping. [headingLevel] marks the text as a heading for TalkBack
 * heading navigation. Indic text gets taller lines and no letter spacing. Mitti headings are serif.
 */
@Composable
fun UndText(
    text: String,
    modifier: Modifier = Modifier,
    variant: UndTextVariant = UndTextVariant.BodyMd,
    tone: UndTextTone = UndTextTone.Normal,
    headingLevel: Int? = null,
    script: UndScript = UndScript.Auto,
    textAlign: TextAlign? = null,
    maxLines: Int = Int.MAX_VALUE,
    overflow: TextOverflow = TextOverflow.Clip,
) {
    require(headingLevel == null || headingLevel in 1..6) { "headingLevel must be between 1 and 6" }
    val theme = UndTheme.current
    val indic = script.isIndic(text, Locale.current.language)
    var style = undTextStyle(theme, variant, indic).copy(color = tone.color(theme.colors))
    if (textAlign != null) style = style.copy(textAlign = textAlign)
    BasicText(
        text = text,
        modifier = if (headingLevel != null) modifier.semantics { heading() } else modifier,
        style = style,
        overflow = overflow,
        maxLines = maxLines,
    )
}
