@file:Suppress("unused")

package androidx.compose.ui.unit

data class Dp(val value: Float)
data class TextUnit(val value: Float, val isEm: Boolean)

val Int.dp: Dp get() = Dp(toFloat())
val Double.dp: Dp get() = Dp(toFloat())
val Float.dp: Dp get() = Dp(this)
val Int.sp: TextUnit get() = TextUnit(toFloat(), false)
val Double.sp: TextUnit get() = TextUnit(toFloat(), false)
val Float.sp: TextUnit get() = TextUnit(this, false)
val Int.em: TextUnit get() = TextUnit(toFloat(), true)
val Double.em: TextUnit get() = TextUnit(toFloat(), true)
val Float.em: TextUnit get() = TextUnit(this, true)
