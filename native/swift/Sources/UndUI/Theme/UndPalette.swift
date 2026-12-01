import Foundation
import UndUITokens

/// Which colour scheme an UND theme should use.
public enum UndColorMode: String, CaseIterable, Sendable {
    /// Follow the system (or the surrounding `colorScheme` environment).
    case system
    /// Always light. Ignored by dark-only themes (Raat).
    case light
    /// Always dark.
    case dark
}

/// The appearance a palette is resolved for.
public struct UndAppearance: Sendable, Equatable, Hashable {
    /// Dark colour scheme.
    public var dark: Bool
    /// Increase Contrast (iOS) / Increase contrast (macOS) is on, or forced by the app.
    public var increasedContrast: Bool

    public init(dark: Bool = false, increasedContrast: Bool = false) {
        self.dark = dark
        self.increasedContrast = increasedContrast
    }

    /// Resolves the appearance for `theme`.
    ///
    /// - Dark-only themes (Raat) are always dark.
    /// - `mode` overrides the system scheme; `contrastOverride` overrides the system contrast.
    public static func resolve(
        theme: UndTheme,
        mode: UndColorMode = .system,
        systemDark: Bool,
        systemIncreasedContrast: Bool,
        contrastOverride: Bool? = nil
    ) -> UndAppearance {
        let dark: Bool
        switch mode {
        case .system: dark = systemDark
        case .light: dark = false
        case .dark: dark = true
        }
        return UndAppearance(
            dark: dark || theme.darkOnly,
            increasedContrast: contrastOverride ?? systemIncreasedContrast
        )
    }
}

/// A theme's semantic colour roles resolved for one appearance.
///
/// Values are `UndRGBA`, so they are `Equatable` and easy to test. Convert with `.color` (SwiftUI).
public struct UndPalette: Sendable, Equatable {
    /// The theme's colour roles.
    public let roles: UndColorRoles
    /// The appearance the roles resolve for (dark-only themes are always dark).
    public let appearance: UndAppearance

    public init(theme: UndTheme, appearance: UndAppearance) {
        roles = theme.colors
        self.appearance = UndAppearance(
            dark: appearance.dark || theme.darkOnly,
            increasedContrast: appearance.increasedContrast
        )
    }

    /// The resolved value of one role, for example `palette[\.fgDefault]`.
    public subscript(_ role: KeyPath<UndColorRoles, UndDynamicColor>) -> UndRGBA {
        roles[keyPath: role].resolve(
            dark: appearance.dark, increasedContrast: appearance.increasedContrast)
    }
}
