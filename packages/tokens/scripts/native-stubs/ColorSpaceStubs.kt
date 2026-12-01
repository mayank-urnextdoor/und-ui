@file:Suppress("unused")

package androidx.compose.ui.graphics.colorspace

open class ColorSpace(val name: String)

object ColorSpaces {
    val Srgb: ColorSpace = ColorSpace("sRGB")
    val DisplayP3: ColorSpace = ColorSpace("Display P3")
}
