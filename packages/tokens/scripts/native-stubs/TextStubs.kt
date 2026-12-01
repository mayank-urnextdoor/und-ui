@file:Suppress("unused")

package androidx.compose.ui.text

import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.TextUnit

data class TextStyle(
    val fontSize: TextUnit = TextUnit(0f, false),
    val lineHeight: TextUnit = TextUnit(0f, false),
    val fontWeight: FontWeight? = null,
    val letterSpacing: TextUnit = TextUnit(0f, false),
)
