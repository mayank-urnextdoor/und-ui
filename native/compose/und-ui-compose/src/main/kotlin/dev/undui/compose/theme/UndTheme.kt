package dev.undui.compose.theme

import android.app.UiModeManager
import android.content.Context
import android.os.Build
import android.provider.Settings
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.text.selection.LocalTextSelectionColors
import androidx.compose.foundation.text.selection.TextSelectionColors
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.Dp
import dev.undui.tokens.UndColors
import dev.undui.tokens.UndControl
import dev.undui.tokens.UndDensity
import dev.undui.tokens.UndFocus
import dev.undui.tokens.UndThemeName
import dev.undui.tokens.UndThemeSpec

/** Which colour scheme an UND theme uses. */
enum class UndColorMode {
    /** Follow the system dark theme setting. */
    System,

    /** Always light. Ignored by dark-only themes (Raat, Gothic). */
    Light,

    /** Always dark. */
    Dark,
}

/**
 * A fully resolved UND theme: the theme spec plus colours for one appearance.
 *
 * Read it in composables with [UndTheme.current] (or the shortcuts [UndTheme.colors],
 * [UndTheme.spec]).
 */
@Immutable
data class UndThemeData(
    val spec: UndThemeSpec,
    val colors: UndColors,
    val dark: Boolean,
    val highContrast: Boolean,
    val reducedMotion: Boolean,
    val density: UndDensity = spec.density,
) {
    /** Control heights and paddings for [density]. */
    val control: UndControl get() = UndControl.of(density)

    /** Focus ring width: thicker under high contrast. */
    val focusWidth: Dp get() = if (highContrast) UndFocus.widthHighContrast else UndFocus.width

    companion object {
        /**
         * Resolves [name] for an appearance. Dark-only themes (Raat, Gothic) are always dark.
         */
        fun of(
            name: UndThemeName,
            dark: Boolean = false,
            highContrast: Boolean = false,
            reducedMotion: Boolean = false,
        ): UndThemeData {
            val spec = UndThemeSpec.of(name)
            val isDark = dark || spec.darkOnly
            return UndThemeData(
                spec = spec,
                colors = UndColors.of(name, isDark, highContrast),
                dark = isDark,
                highContrast = highContrast,
                reducedMotion = reducedMotion,
            )
        }
    }
}

/** The active UND theme. Defaults to Neutral light when no [UndTheme] is above. */
val LocalUndTheme = staticCompositionLocalOf { UndThemeData.of(UndThemeName.Neutral) }

/**
 * Provides an UND theme to [content].
 *
 * @param theme one of the 14 themes: Neutral (default), Nabh, Ujala, Kesar, Neem, Mitti, Raat (dark only), Sutra, Stone, Butter, Chocolate, Gothic (dark only), Matcha and Y2k.
 * @param mode [UndColorMode.System] follows [isSystemInDarkTheme].
 * @param highContrast `null` follows the system contrast setting (Android 14+); `true` or
 *   `false` forces it.
 * @param reducedMotion `null` follows "Remove animations" (animator duration scale 0);
 *   `true` or `false` forces it.
 */
@Composable
fun UndTheme(
    theme: UndThemeName = UndThemeName.Neutral,
    mode: UndColorMode = UndColorMode.System,
    highContrast: Boolean? = null,
    reducedMotion: Boolean? = null,
    content: @Composable () -> Unit,
) {
    val systemDark = isSystemInDarkTheme()
    val context = LocalContext.current
    val systemContrast = remember(context) { UndSystemSettings.highContrast(context) }
    val systemReducedMotion = remember(context) { UndSystemSettings.reducedMotion(context) }
    val dark = when (mode) {
        UndColorMode.System -> systemDark
        UndColorMode.Light -> false
        UndColorMode.Dark -> true
    }
    val data = UndThemeData.of(
        name = theme,
        dark = dark,
        highContrast = highContrast ?: systemContrast,
        reducedMotion = reducedMotion ?: systemReducedMotion,
    )
    UndTheme(data = data, content = content)
}

/** Provides an already resolved [UndThemeData] to [content]. */
@Composable
fun UndTheme(data: UndThemeData, content: @Composable () -> Unit) {
    val selection = TextSelectionColors(
        handleColor = data.colors.accentSolid,
        backgroundColor = data.colors.selectionBg,
    )
    CompositionLocalProvider(
        LocalUndTheme provides data,
        LocalUndContentColor provides data.colors.fgDefault,
        LocalTextSelectionColors provides selection,
        content = content,
    )
}

/** Shortcuts to the active theme. */
object UndTheme {
    /** The resolved theme. */
    val current: UndThemeData
        @Composable @ReadOnlyComposable
        get() = LocalUndTheme.current

    /** Colours for the current appearance. */
    val colors: UndColors
        @Composable @ReadOnlyComposable
        get() = LocalUndTheme.current.colors

    /** The theme spec: radii, motion, density and font families. */
    val spec: UndThemeSpec
        @Composable @ReadOnlyComposable
        get() = LocalUndTheme.current.spec
}

/** Colour for text and icons inside a component (set by buttons, badges, cards). */
val LocalUndContentColor = staticCompositionLocalOf { Color.Unspecified }

/** Reads the Android accessibility settings UND follows. */
internal object UndSystemSettings {
    /** "Remove animations" (animator duration scale 0). */
    fun reducedMotion(context: Context): Boolean = try {
        Settings.Global.getFloat(
            context.contentResolver,
            Settings.Global.ANIMATOR_DURATION_SCALE,
            1f,
        ) == 0f
    } catch (e: Exception) {
        false
    }

    /** Android 14+ contrast setting at medium or higher. */
    fun highContrast(context: Context): Boolean {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.UPSIDE_DOWN_CAKE) return false
        return try {
            val manager = context.getSystemService(Context.UI_MODE_SERVICE) as? UiModeManager
            (manager?.contrast ?: 0f) >= 0.5f
        } catch (e: Exception) {
            false
        }
    }
}
