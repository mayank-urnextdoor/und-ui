import Foundation
import UndUITokens

extension UndRGBA {
    /// Fully transparent.
    public static let clear = UndRGBA(0, 0, 0, 0)

    /// The same colour with a different alpha.
    public func withAlpha(_ alpha: Double) -> UndRGBA {
        UndRGBA(red, green, blue, alpha, space: space)
    }

    /// The colour expressed in another RGB space (both spaces use the sRGB transfer curve).
    /// Values outside the target gamut are clamped.
    public func converted(to target: Space) -> UndRGBA {
        if target == space { return self }
        let r = Self.linearize(red)
        let g = Self.linearize(green)
        let b = Self.linearize(blue)
        let out: (Double, Double, Double)
        switch target {
        case .sRGB:
            // Display P3 -> sRGB (linear light, D65).
            out = (
                1.2249401 * r - 0.2249404 * g,
                -0.0420569 * r + 1.0420571 * g,
                -0.0196376 * r - 0.0786361 * g + 1.0982735 * b
            )
        case .displayP3:
            // sRGB -> Display P3 (linear light, D65).
            out = (
                0.8224621 * r + 0.1775380 * g,
                0.0331941 * r + 0.9668058 * g,
                0.0170827 * r + 0.0723974 * g + 0.9105199 * b
            )
        }
        return UndRGBA(
            Self.encode(out.0), Self.encode(out.1), Self.encode(out.2), alpha, space: target)
    }

    /// Linear interpolation from this colour to `other` (gamma-encoded components, like
    /// Flutter's `Color.lerp`). Mixed spaces are blended in Display P3.
    public func mixed(with other: UndRGBA, by fraction: Double) -> UndRGBA {
        let t = min(max(fraction, 0), 1)
        let space: Space = self.space == other.space ? self.space : .displayP3
        let a = converted(to: space)
        let b = other.converted(to: space)
        return UndRGBA(
            a.red + (b.red - a.red) * t,
            a.green + (b.green - a.green) * t,
            a.blue + (b.blue - a.blue) * t,
            a.alpha + (b.alpha - a.alpha) * t,
            space: space
        )
    }

    /// WCAG 2.x relative luminance (sRGB).
    public var relativeLuminance: Double {
        let c = converted(to: .sRGB)
        return 0.2126 * Self.linearize(c.red) + 0.7152 * Self.linearize(c.green)
            + 0.0722 * Self.linearize(c.blue)
    }

    /// WCAG 2.x contrast ratio between two opaque colours.
    public static func contrastRatio(_ a: UndRGBA, _ b: UndRGBA) -> Double {
        let la = a.relativeLuminance
        let lb = b.relativeLuminance
        return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
    }

    static func linearize(_ c: Double) -> Double {
        c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4)
    }

    static func encode(_ c: Double) -> Double {
        let v = min(max(c, 0), 1)
        return v <= 0.0031308 ? v * 12.92 : 1.055 * pow(v, 1 / 2.4) - 0.055
    }
}
