package dev.undui.compose

import androidx.compose.animation.core.SnapSpec
import androidx.compose.animation.core.SpringSpec
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.colorspace.ColorSpaces
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.unit.dp
import dev.undui.compose.components.UndBadgeColors
import dev.undui.compose.components.UndBadgeVariant
import dev.undui.compose.components.UndButtonColors
import dev.undui.compose.components.UndButtonMetrics
import dev.undui.compose.components.UndButtonSize
import dev.undui.compose.components.UndButtonVariant
import dev.undui.compose.components.UndCardColors
import dev.undui.compose.components.UndCardVariant
import dev.undui.compose.components.UndScript
import dev.undui.compose.components.UndSwitchColors
import dev.undui.compose.components.UndSwitchMetrics
import dev.undui.compose.components.UndTextVariant
import dev.undui.compose.foundation.UndInteraction
import dev.undui.compose.foundation.UndMotionPolicy
import dev.undui.compose.foundation.UndSpringPreset
import dev.undui.compose.foundation.UndTone
import dev.undui.compose.foundation.UndToneColors
import dev.undui.compose.theme.UndThemeData
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndDensity
import dev.undui.tokens.UndThemeName
import dev.undui.tokens.UndThemeSpec
import dev.undui.tokens.UndTokensProvenance
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** Plain JVM tests of the theme and component models (no Android runtime needed). */
class ModelTest {
    private val light = UndThemeData.of(UndThemeName.Nabh)
    private val c = light.colors

    private fun contrast(a: Color, b: Color): Float {
        val la = a.convert(ColorSpaces.Srgb).luminance()
        val lb = b.convert(ColorSpaces.Srgb).luminance()
        return (maxOf(la, lb) + 0.05f) / (minOf(la, lb) + 0.05f)
    }

    /** Modes a theme actually ships: dark-only themes have no validated light colours. */
    private fun modes(name: UndThemeName): List<Boolean> =
        if (UndThemeSpec.of(name).darkOnly) listOf(true) else listOf(false, true)

    @Test
    fun fourteenThemesAndOnlyRaatAndGothicAreDarkOnly() {
        assertEquals(14, UndThemeName.entries.size)
        assertEquals(UndThemeName.Nabh, UndThemeName.entries.first())
        val darkOnly = UndThemeName.entries.filter { UndThemeSpec.of(it).darkOnly }
        assertEquals(listOf(UndThemeName.Raat, UndThemeName.Gothic), darkOnly)
    }

    @Test
    fun raatIsAlwaysDark() {
        val raat = UndThemeData.of(UndThemeName.Raat, dark = false)
        assertTrue(raat.dark)
        assertEquals(UndColors.of(UndThemeName.Raat, dark = true), raat.colors)
    }

    @Test
    fun highContrastPicksTheMoreColours() {
        val more = UndThemeData.of(UndThemeName.Neem, dark = true, highContrast = true)
        assertEquals(UndColors.of(UndThemeName.Neem, dark = true, highContrast = true), more.colors)
        assertEquals(3.dp, more.focusWidth)
        assertEquals(2.dp, light.focusWidth)
    }

    @Test
    fun groupedRolesMatchFlatAccessors() {
        for (name in UndThemeName.entries) {
            val colors = UndColors.of(name, dark = true, highContrast = true)
            assertEquals(colors.bg.canvas, colors.bgCanvas)
            assertEquals(colors.fg.default, colors.fgDefault)
            assertEquals(colors.status.dangerSolid, colors.statusDangerSolid)
            assertEquals(colors.dataviz.n8, colors.dataviz8)
        }
        assertEquals(UndColors.nabhLight, UndColors.of(UndThemeName.Nabh, dark = false))
    }

    @Test
    fun bodyTextClearsAaInEveryTheme() {
        for (name in UndThemeName.entries) {
            for (dark in modes(name)) {
                for (more in listOf(false, true)) {
                    val colors = UndColors.of(name, dark, more)
                    // Some surfaces are translucent overlays (Nabh bg.subtle): measure them over the canvas.
                    for (layer in listOf(colors.bgCanvas, colors.bgSurface, colors.bgSubtle)) {
                        val surface = layer.compositeOver(colors.bgCanvas)
                        assertTrue("$name dark=$dark more=$more", contrast(colors.fgDefault, surface) >= 4.5f)
                        assertTrue("$name dark=$dark more=$more", contrast(colors.fgMuted, surface) >= 4.5f)
                    }
                }
            }
        }
    }

    @Test
    fun tonesMapToTheirRoles() {
        assertEquals(c.accentSolid, UndToneColors.resolve(c, UndTone.Primary).solid)
        assertEquals(c.bgInverse, UndToneColors.resolve(c, UndTone.Neutral).solid)
        assertNotEquals(c.bgInverse, UndToneColors.resolve(c, UndTone.Neutral).solidHover)
        assertEquals(c.statusDangerFg, UndToneColors.resolve(c, UndTone.Danger).fg)
        assertEquals(c.statusInfoBg, UndToneColors.resolve(c, UndTone.Info).bg)
    }

    @Test
    fun buttonColours() {
        val rest = UndButtonColors.resolve(c, UndButtonVariant.Solid, UndTone.Primary, UndInteraction())
        val pressed = UndButtonColors.resolve(
            c, UndButtonVariant.Solid, UndTone.Primary, UndInteraction(pressed = true),
        )
        assertEquals(c.accentSolid, rest.background)
        assertEquals(c.fgOnAccent, rest.foreground)
        assertEquals(c.accentSolidHover, pressed.background)
        for (variant in UndButtonVariant.entries) {
            val disabled = UndButtonColors.resolve(c, variant, UndTone.Danger, UndInteraction(enabled = false))
            assertEquals(c.fgDisabled, disabled.foreground)
        }
        val link = UndButtonColors.resolve(c, UndButtonVariant.Link, UndTone.Primary, UndInteraction())
        assertEquals(Color.Transparent, link.border)
    }

    @Test
    fun solidButtonsClearAaInEveryTheme() {
        for (name in UndThemeName.entries) {
            for (dark in modes(name)) {
                val colors = UndColors.of(name, dark)
                for (tone in listOf(UndTone.Primary, UndTone.Danger)) {
                    val b = UndButtonColors.resolve(colors, UndButtonVariant.Solid, tone, UndInteraction())
                    assertTrue("$name $tone dark=$dark", contrast(b.foreground, b.background) >= 4.5f)
                }
            }
        }
    }

    @Test
    fun buttonMetricsFollowDensity() {
        assertEquals(
            listOf(32.dp, 40.dp, 48.dp),
            UndButtonSize.entries.map { UndButtonMetrics.of(light, it).height },
        )
        val sutra = UndThemeData.of(UndThemeName.Sutra)
        assertEquals(
            listOf(28.dp, 32.dp, 40.dp),
            UndButtonSize.entries.map { UndButtonMetrics.of(sutra, it).height },
        )
        assertEquals(12.dp, UndButtonMetrics.of(sutra, UndButtonSize.Md).paddingX)
    }

    @Test
    fun switchModel() {
        val m = UndSwitchMetrics.of(UndDensity.Comfortable)
        assertEquals(24.dp, m.trackHeight)
        assertEquals(42.dp, m.trackWidth)
        assertEquals(18.dp, m.thumb)
        assertEquals(c.accentSolid, UndSwitchColors.resolve(c, true, UndInteraction()).track)
        assertEquals(c.borderControl, UndSwitchColors.resolve(c, false, UndInteraction()).track)
        assertEquals(c.fgDisabled, UndSwitchColors.resolve(c, true, UndInteraction(enabled = false)).label)
    }

    @Test
    fun badgeAndCardModels() {
        val solid = UndBadgeColors.resolve(c, UndTone.Success, UndBadgeVariant.Solid)
        assertEquals(c.statusSuccessSolid, solid.background)
        assertEquals(c.statusSuccessOnSolid, solid.foreground)
        val more = UndThemeData.of(UndThemeName.Ujala, highContrast = true)
        assertEquals(c.borderSubtle, UndCardColors.resolve(light, UndCardVariant.Outlined, false).border)
        assertEquals(more.colors.borderStrong, UndCardColors.resolve(more, UndCardVariant.Filled, false).border)
        assertEquals(0.dp, UndCardColors.elevation(UndThemeData.of(UndThemeName.Ujala, dark = true), UndCardVariant.Elevated, false))
    }

    @Test
    fun indicRules() {
        assertTrue(UndScript.containsIndic("नमस्ते"))
        assertFalse(UndScript.containsIndic("Hello"))
        assertTrue(UndScript.Auto.isIndic("Hello", "hi"))
        assertFalse(UndScript.Auto.isIndic("Hello", "en"))
        assertFalse(UndScript.Latin.isIndic("नमस्ते", "hi"))
        assertEquals(14, UndTextVariant.entries.size)
    }

    @Test
    fun reducedMotionSnaps() {
        val motion = light.spec.motion
        assertTrue(UndMotionPolicy.springSpec<Float>(UndSpringPreset.Snappy, motion, reduced = true) is SnapSpec<*>)
        assertTrue(UndMotionPolicy.springSpec<Float>(UndSpringPreset.Snappy, motion, reduced = false) is SpringSpec<*>)
        assertEquals(1f, UndMotionPolicy.pressScale(0.97f, pressed = true, reduced = true))
        assertEquals(0.97f, UndMotionPolicy.pressScale(0.97f, pressed = true, reduced = false))
    }

    @Test
    fun provenanceIsRecorded() {
        assertEquals(64, UndTokensProvenance.GENERATED_FILE_SHA256.length)
    }
}
