#if canImport(SwiftUI)
    import SwiftUI
    import UndUITokens

    private struct UndHighContrastKey: EnvironmentKey {
        static let defaultValue: Bool? = nil
    }

    extension EnvironmentValues {
        /// Forces UND's increased-contrast colours on (`true`) or off (`false`).
        /// `nil` (the default) follows the system Increase Contrast setting.
        public var undHighContrast: Bool? {
            get { self[UndHighContrastKey.self] }
            set { self[UndHighContrastKey.self] = newValue }
        }
    }

    extension View {
        /// Applies an UND theme to this view hierarchy with an explicit colour mode.
        ///
        /// Unlike the generated `.undTheme(_:)`, this sets `colorScheme` for the subtree only,
        /// so a dark island can sit inside a light screen. Dark-only themes (Raat, Gothic) are always dark.
        ///
        /// - Parameters:
        ///   - theme: Any of the 14 themes, e.g. `UndTheme.neutral` (the default), `.nabh`, `.ujala`, `.kesar`, `.raat` or `.gothic`.
        ///   - mode: `.system` follows the surrounding colour scheme.
        ///   - highContrast: `nil` follows Increase Contrast; `true` or `false` forces it.
        public func undTheme(
            _ theme: UndTheme, mode: UndColorMode, highContrast: Bool? = nil
        ) -> some View {
            modifier(UndThemeModifier(theme: theme, mode: mode, highContrast: highContrast))
        }
    }

    private struct UndThemeModifier: ViewModifier {
        let theme: UndTheme
        let mode: UndColorMode
        let highContrast: Bool?
        @Environment(\.colorScheme) var surroundingScheme

        func body(content: Content) -> some View {
            let scheme: ColorScheme
            if theme.darkOnly {
                scheme = .dark
            } else {
                switch mode {
                case .system: scheme = surroundingScheme
                case .light: scheme = .light
                case .dark: scheme = .dark
                }
            }
            return
                content
                .environment(\.undTheme, theme)
                .environment(\.undHighContrast, highContrast)
                .environment(\.colorScheme, scheme)
        }
    }

    extension UndPalette {
        /// Resolves a palette from SwiftUI environment values.
        public static func resolve(
            theme: UndTheme,
            colorScheme: ColorScheme,
            contrast: ColorSchemeContrast,
            highContrast: Bool?
        ) -> UndPalette {
            UndPalette(
                theme: theme,
                appearance: UndAppearance(
                    dark: colorScheme == .dark,
                    increasedContrast: highContrast ?? (contrast == .increased)
                )
            )
        }

        /// A SwiftUI colour for one role, for example `palette.color(\.bgSurface)`.
        public func color(_ role: KeyPath<UndColorRoles, UndDynamicColor>) -> Color {
            self[role].color
        }
    }

    /// Reads the active UND theme and palette from the environment.
    ///
    /// Use it in your own views to match UND components:
    ///
    /// ```swift
    /// struct Row: View {
    ///     @UndEnvironment private var und
    ///     var body: some View {
    ///         Text("Hi").foregroundStyle(und.palette.color(\.fgMuted))
    ///     }
    /// }
    /// ```
    @MainActor
    @propertyWrapper
    public struct UndEnvironment: DynamicProperty {
        @Environment(\.undTheme) private var theme
        @Environment(\.colorScheme) private var colorScheme
        @Environment(\.colorSchemeContrast) private var contrast
        @Environment(\.undHighContrast) private var highContrast
        @Environment(\.accessibilityReduceMotion) private var reduceMotion

        public init() {}

        public var wrappedValue: UndContext {
            UndContext(
                theme: theme,
                palette: UndPalette.resolve(
                    theme: theme, colorScheme: colorScheme, contrast: contrast,
                    highContrast: highContrast),
                reduceMotion: reduceMotion
            )
        }
    }

    /// The resolved UND context for a view: theme, palette and motion preference.
    public struct UndContext: Sendable, Equatable {
        public let theme: UndTheme
        public let palette: UndPalette
        public let reduceMotion: Bool

        /// The SwiftUI animation for a spring preset, or `nil` under Reduce Motion.
        public func animation(_ preset: UndSpringPreset) -> Animation? {
            UndMotionPolicy.spring(preset, in: theme.motion, reduceMotion: reduceMotion)?.animation
        }

        /// An eased animation for a duration token, or `nil` under Reduce Motion.
        public func easedAnimation(_ duration: TimeInterval) -> Animation? {
            reduceMotion ? nil : theme.motion.motionEaseEnter.animation(duration: duration)
        }

        /// Focus ring width: thicker under increased contrast.
        public var focusWidth: CGFloat {
            palette.appearance.increasedContrast ? UndFocus.widthIncreasedContrast : UndFocus.width
        }
    }

    extension View {
        /// Animates changes to `value` with an UND spring preset from the active theme.
        /// Under Reduce Motion the change is instant.
        public func undSpring<V: Equatable>(_ preset: UndSpringPreset, value: V) -> some View {
            modifier(UndSpringModifier(preset: preset, value: value))
        }
    }

    private struct UndSpringModifier<V: Equatable>: ViewModifier {
        let preset: UndSpringPreset
        let value: V
        @UndEnvironment var und

        func body(content: Content) -> some View {
            content.animation(und.animation(preset), value: value)
        }
    }
#endif
