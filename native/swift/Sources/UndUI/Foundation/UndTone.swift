import Foundation
import UndUITokens

/// Colour intent shared by buttons and badges.
public enum UndTone: String, CaseIterable, Sendable {
    /// Neutral chrome (no colour meaning).
    case neutral
    /// The theme accent. Default for buttons.
    case primary
    /// Destructive or error.
    case danger
    /// Positive outcome.
    case success
    /// Needs attention.
    case warning
    /// Informational.
    case info
}

/// The semantic colour roles for one `UndTone`, resolved from a palette.
public struct UndToneColors: Sendable, Equatable {
    /// Solid fill (step 9).
    public var solid: UndRGBA
    /// Solid fill when hovered or pressed (step 10).
    public var solidHover: UndRGBA
    /// Text and icons on `solid`.
    public var onSolid: UndRGBA
    /// Subtle fill (step 3).
    public var bg: UndRGBA
    /// Subtle fill when hovered (step 4).
    public var bgHover: UndRGBA
    /// Subtle fill when pressed (step 5).
    public var bgActive: UndRGBA
    /// Outline (step 7).
    public var border: UndRGBA
    /// Text and icons on transparent or subtle backgrounds (step 11).
    public var fg: UndRGBA

    /// Resolves `tone` against `palette`. Matches `UndToneColors.resolve` in the Flutter package.
    public static func resolve(_ p: UndPalette, _ tone: UndTone) -> UndToneColors {
        switch tone {
        case .neutral:
            return UndToneColors(
                solid: p[\.bgInverse],
                solidHover: p[\.bgInverse].mixed(with: p[\.fgInverse], by: 0.14),
                onSolid: p[\.fgInverse],
                bg: p[\.bgMuted],
                bgHover: p[\.bgMutedHover],
                bgActive: p[\.bgMutedActive],
                border: p[\.borderDefault],
                fg: p[\.fgDefault]
            )
        case .primary:
            return UndToneColors(
                solid: p[\.accentSolid],
                solidHover: p[\.accentSolidHover],
                onSolid: p[\.fgOnAccent],
                bg: p[\.accentBg],
                bgHover: p[\.accentBgHover],
                bgActive: p[\.accentBgActive],
                border: p[\.accentBorder],
                fg: p[\.accentFg]
            )
        case .danger:
            return status(
                p, solid: \.statusDangerSolid, solidHover: \.statusDangerSolidHover,
                onSolid: \.statusDangerOnSolid, bg: \.statusDangerBg,
                bgHover: \.statusDangerBgHover, border: \.statusDangerBorder,
                fg: \.statusDangerFg)
        case .success:
            return status(
                p, solid: \.statusSuccessSolid, solidHover: \.statusSuccessSolidHover,
                onSolid: \.statusSuccessOnSolid, bg: \.statusSuccessBg,
                bgHover: \.statusSuccessBgHover, border: \.statusSuccessBorder,
                fg: \.statusSuccessFg)
        case .warning:
            return status(
                p, solid: \.statusWarningSolid, solidHover: \.statusWarningSolidHover,
                onSolid: \.statusWarningOnSolid, bg: \.statusWarningBg,
                bgHover: \.statusWarningBgHover, border: \.statusWarningBorder,
                fg: \.statusWarningFg)
        case .info:
            return status(
                p, solid: \.statusInfoSolid, solidHover: \.statusInfoSolidHover,
                onSolid: \.statusInfoOnSolid, bg: \.statusInfoBg,
                bgHover: \.statusInfoBgHover, border: \.statusInfoBorder,
                fg: \.statusInfoFg)
        }
    }

    private static func status(
        _ p: UndPalette,
        solid: KeyPath<UndColorRoles, UndDynamicColor>,
        solidHover: KeyPath<UndColorRoles, UndDynamicColor>,
        onSolid: KeyPath<UndColorRoles, UndDynamicColor>,
        bg: KeyPath<UndColorRoles, UndDynamicColor>,
        bgHover: KeyPath<UndColorRoles, UndDynamicColor>,
        border: KeyPath<UndColorRoles, UndDynamicColor>,
        fg: KeyPath<UndColorRoles, UndDynamicColor>
    ) -> UndToneColors {
        UndToneColors(
            solid: p[solid],
            solidHover: p[solidHover],
            onSolid: p[onSolid],
            bg: p[bg],
            bgHover: p[bgHover],
            // No token for a pressed status fill: blend hover toward the border, as Flutter does.
            bgActive: p[bgHover].mixed(with: p[border], by: 0.35),
            border: p[border],
            fg: p[fg]
        )
    }
}

/// Pointer and press state of an interactive component.
public struct UndInteraction: Sendable, Equatable, Hashable {
    public var enabled: Bool
    public var hovered: Bool
    public var pressed: Bool

    public init(enabled: Bool = true, hovered: Bool = false, pressed: Bool = false) {
        self.enabled = enabled
        self.hovered = hovered
        self.pressed = pressed
    }
}

/// Minimum hit target for interactive components on the current platform.
public enum UndHitTarget {
    /// 44 pt on iOS, iPadOS and visionOS (Apple HIG). 24 pt on macOS (WCAG 2.2 target size),
    /// where pointers are precise and controls are denser.
    public static var minimum: CGFloat {
        #if os(macOS)
            return 24
        #else
            return UndFocus.minimumTarget
        #endif
    }
}
