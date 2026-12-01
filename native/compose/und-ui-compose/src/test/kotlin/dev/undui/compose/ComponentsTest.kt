package dev.undui.compose

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHasClickAction
import androidx.compose.ui.test.assertHasNoClickAction
import androidx.compose.ui.test.assertHeightIsAtLeast
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.assertWidthIsAtLeast
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isHeading
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.test.ext.junit.runners.AndroidJUnit4
import dev.undui.compose.components.UndBadge
import dev.undui.compose.components.UndButton
import dev.undui.compose.components.UndButtonSize
import dev.undui.compose.components.UndButtonVariant
import dev.undui.compose.components.UndCard
import dev.undui.compose.components.UndSwitch
import dev.undui.compose.components.UndText
import dev.undui.compose.components.UndTextVariant
import dev.undui.compose.components.undTextStyle
import dev.undui.compose.foundation.UndTone
import dev.undui.compose.theme.UndColorMode
import dev.undui.compose.theme.UndTheme
import dev.undui.compose.theme.UndThemeData
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndThemeName
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

private fun hasRole(role: Role) = SemanticsMatcher.expectValue(SemanticsProperties.Role, role)

/** Compose UI tests on the JVM (Robolectric): semantics, behaviour, targets, RTL, font scale. */
@RunWith(AndroidJUnit4::class)
class ComponentsTest {
    @get:Rule
    val rule = createComposeRule()

    @Test
    fun themeModeAndContrastOverrides() {
        var captured: UndThemeData? = null
        rule.setContent {
            UndTheme(theme = UndThemeName.Neem, mode = UndColorMode.Dark, highContrast = true) {
                captured = UndTheme.current
            }
        }
        rule.waitForIdle()
        val data = captured!!
        assertTrue(data.dark)
        assertEquals(UndColors.of(UndThemeName.Neem, dark = true, highContrast = true), data.colors)
    }

    @Test
    fun raatStaysDarkInLightMode() {
        var dark = false
        rule.setContent {
            UndTheme(theme = UndThemeName.Raat, mode = UndColorMode.Light) {
                dark = UndTheme.current.dark
            }
        }
        rule.waitForIdle()
        assertTrue(dark)
    }

    @Test
    fun buttonIsAButtonAndClicks() {
        var clicks = 0
        rule.setContent { UndTheme { UndButton("Join", onClick = { clicks++ }) } }
        rule.onNodeWithText("Join")
            .assert(hasRole(Role.Button))
            .assertIsEnabled()
            .assertHasClickAction()
            .performClick()
        assertEquals(1, clicks)
    }

    @Test
    fun disabledButtonDoesNotClick() {
        var clicks = 0
        rule.setContent {
            UndTheme { UndButton("Join", onClick = { clicks++ }, enabled = false) }
        }
        rule.onNodeWithText("Join").assertIsNotEnabled().performClick()
        assertEquals(0, clicks)
    }

    @Test
    fun loadingButtonBlocksClicksAndExposesState() {
        var clicks = 0
        rule.setContent {
            UndTheme {
                UndButton("Save", onClick = { clicks++ }, loading = true, loadingLabel = "Saving")
            }
        }
        rule.onNodeWithText("Save")
            .assert(SemanticsMatcher.expectValue(SemanticsProperties.StateDescription, "Saving"))
            .assertIsEnabled()
            .performClick()
        assertEquals(0, clicks)
    }

    @Test
    fun smallButtonsStillHave48dpTargets() {
        rule.setContent {
            UndTheme(theme = UndThemeName.Sutra) {
                Column {
                    UndButton("S", onClick = {}, size = UndButtonSize.Sm)
                    UndButton("Link", onClick = {}, variant = UndButtonVariant.Link)
                }
            }
        }
        for (label in listOf("S", "Link")) {
            rule.onNodeWithText(label).assertHeightIsAtLeast(48.dp).assertWidthIsAtLeast(48.dp)
        }
    }

    /**
     * Robolectric's default (legacy) graphics stub font metrics, so measured text height does not
     * follow the font size there. Check the contract the component owns instead: every size is in
     * sp, so its pixel size grows with the density's font scale.
     */
    @Test
    fun textSizesFollowFontScale() {
        val px = mutableMapOf<String, Pair<Float, Float>>()
        rule.setContent {
            UndTheme {
                val theme = UndTheme.current
                val style = undTextStyle(theme, UndTextVariant.BodyMd)
                with(LocalDensity.current) {
                    px["regular"] = style.fontSize.toPx() to style.lineHeight.toPx()
                }
                val density = LocalDensity.current
                CompositionLocalProvider(LocalDensity provides Density(density.density, 2f)) {
                    with(LocalDensity.current) {
                        px["doubled"] = style.fontSize.toPx() to style.lineHeight.toPx()
                    }
                    UndText("Doubled")
                }
            }
        }
        rule.waitForIdle()
        for (variant in UndTextVariant.entries) {
            assertTrue("$variant size", variant.style.fontSize.isSp)
            assertTrue("$variant line height", variant.style.lineHeight.isSp)
        }
        val (regularSize, regularLine) = px.getValue("regular")
        val (doubledSize, doubledLine) = px.getValue("doubled")
        // On Android 14+ (Robolectric SDK 34) sp to px goes through the platform's non-linear
        // FontScaleConverter, which grows large text less than 2x at fontScale 2 (16 sp is about
        // 1.75x, a 24 sp line about 1.5x). So check growth with a floor, not exact doubling.
        val sizeRatio = doubledSize / regularSize
        val lineRatio = doubledLine / regularLine
        val values = "size $regularSize -> $doubledSize px (x$sizeRatio), " +
            "line height $regularLine -> $doubledLine px (x$lineRatio)"
        assertTrue("expected text size to grow at least 1.5x, got $values", sizeRatio >= 1.5f)
        assertTrue("expected line height to grow at least 1.4x, got $values", lineRatio >= 1.4f)
        assertTrue("expected at most 2x, got $values", sizeRatio <= 2.01f && lineRatio <= 2.01f)
        rule.onNodeWithText("Doubled").assertExists()
    }

    @Test
    fun headingTextIsAHeading() {
        rule.setContent {
            UndTheme { UndText("Drives", variant = UndTextVariant.HeadingLg, headingLevel = 1) }
        }
        rule.onNodeWithText("Drives").assert(isHeading())
    }

    @Test
    fun switchTogglesWithRoleAndState() {
        rule.setContent {
            UndTheme {
                var on by remember { mutableStateOf(false) }
                UndSwitch(checked = on, onCheckedChange = { on = it }, label = "Notifications")
            }
        }
        rule.onNodeWithText("Notifications")
            .assert(hasRole(Role.Switch))
            .assertIsOff()
            .performClick()
            .assertIsOn()
    }

    @Test
    fun switchWithSemanticLabelOnly() {
        rule.setContent {
            UndTheme { UndSwitch(checked = true, onCheckedChange = {}, semanticLabel = "Dark mode") }
        }
        rule.onNodeWithContentDescription("Dark mode").assertIsOn()
            .assertHeightIsAtLeast(48.dp)
    }

    @Test
    fun switchLabelFollowsTheTrackInLtr() {
        rule.setContent {
            UndTheme { UndSwitch(checked = false, onCheckedChange = {}, label = "Wi-Fi") }
        }
        val row = rule.onNodeWithText("Wi-Fi").getUnclippedBoundsInRoot()
        val text = rule.onNodeWithText("Wi-Fi", useUnmergedTree = true).getUnclippedBoundsInRoot()
        // The 42 dp track and 12 dp gap come first.
        assertTrue((text.left - row.left).value > 40f)
    }

    @Test
    fun switchLabelStartsAtTheLeftInRtl() {
        rule.setContent {
            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                UndTheme { UndSwitch(checked = false, onCheckedChange = {}, label = "Wi-Fi") }
            }
        }
        val row = rule.onNodeWithText("Wi-Fi").getUnclippedBoundsInRoot()
        val text = rule.onNodeWithText("Wi-Fi", useUnmergedTree = true).getUnclippedBoundsInRoot()
        assertTrue((text.left - row.left).value < 1f)
    }

    @Test
    fun badgeContentDescriptionReplacesText() {
        rule.setContent {
            UndTheme { UndBadge("3", tone = UndTone.Danger, contentDescription = "3 unread messages") }
        }
        rule.onNodeWithContentDescription("3 unread messages").assertExists()
        rule.onNodeWithText("3").assertDoesNotExist()
    }

    @Test
    fun interactiveCardIsOneButton() {
        var opened = false
        rule.setContent {
            UndTheme {
                Column {
                    UndCard(onClick = { opened = true }) { UndText("Open drive") }
                    UndCard { UndText("Static body") }
                }
            }
        }
        rule.onNodeWithText("Open drive").assert(hasRole(Role.Button)).performClick()
        assertTrue(opened)
        rule.onNodeWithText("Static body").assertHasNoClickAction()
    }
}
