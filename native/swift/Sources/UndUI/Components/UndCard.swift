import Foundation
import UndUITokens
#if canImport(SwiftUI)
    import SwiftUI
#endif

/// Visual style of `UndCard`.
public enum UndCardVariant: String, CaseIterable, Sendable {
    /// Surface with a subtle border and a level-1 shadow (level 2 when hovered).
    case elevated
    /// Surface with a border and no shadow.
    case outlined
    /// Subtle fill with no border.
    case filled
}

/// One drop shadow. Values mirror the `shadow.1` / `shadow.2` tokens (CSS blur / 2 = radius).
public struct UndShadow: Sendable, Equatable {
    public var color: UndRGBA
    public var radius: CGFloat
    public var y: CGFloat

    /// Drop shadows for an elevation level (0 to 2). Dark mode relies on borders instead.
    public static func level(_ level: Int, dark: Bool) -> [UndShadow] {
        if dark || level <= 0 { return [] }
        let ink = UndRGBA(19.0 / 255, 21.0 / 255, 31.0 / 255)
        if level == 1 {
            return [
                UndShadow(color: ink.withAlpha(0.06), radius: 1, y: 1),
                UndShadow(color: ink.withAlpha(0.08), radius: 1.5, y: 1),
            ]
        }
        return [
            UndShadow(color: ink.withAlpha(0.06), radius: 2, y: 2),
            UndShadow(color: ink.withAlpha(0.10), radius: 6, y: 4),
        ]
    }
}

/// Resolved colours of `UndCard`.
public struct UndCardColors: Sendable, Equatable {
    public var background: UndRGBA
    public var border: UndRGBA

    public static func resolve(_ p: UndPalette, variant: UndCardVariant, hovered: Bool)
        -> UndCardColors
    {
        let strongBorder = hovered || p.appearance.increasedContrast
        switch variant {
        case .elevated, .outlined:
            return UndCardColors(
                background: p[\.bgSurface],
                border: strongBorder ? p[\.borderStrong] : p[\.borderSubtle])
        case .filled:
            return UndCardColors(
                background: hovered ? p[\.bgMuted] : p[\.bgSubtle],
                border: p.appearance.increasedContrast ? p[\.borderStrong] : .clear)
        }
    }
}

#if canImport(SwiftUI)
    /// A surface that groups related content.
    ///
    /// - Static cards keep their children as separate VoiceOver elements.
    /// - With an `action`, the whole card becomes one native button (children are combined into
    ///   its label). Don't put other buttons inside an interactive card.
    /// - Padding is 16 pt, or 24 pt in regular width (iPad, macOS), unless you pass `padding`.
    public struct UndCard<Content: View>: View {
        private let variant: UndCardVariant
        private let padding: CGFloat?
        private let action: (@MainActor () -> Void)?
        private let content: Content

        public init(
            variant: UndCardVariant = .elevated,
            padding: CGFloat? = nil,
            action: (@MainActor () -> Void)? = nil,
            @ViewBuilder content: () -> Content
        ) {
            self.variant = variant
            self.padding = padding
            self.action = action
            self.content = content()
        }

        public var body: some View {
            if let action {
                Button(action: action) {
                    content.frame(maxWidth: .infinity, alignment: .leading)
                }
                .buttonStyle(UndCardButtonStyle(variant: variant, padding: padding))
            } else {
                UndCardSurface(
                    variant: variant, padding: padding, hovered: false, pressed: false
                ) {
                    content
                }
                .accessibilityElement(children: .contain)
            }
        }
    }

    private struct UndCardButtonStyle: ButtonStyle {
        let variant: UndCardVariant
        let padding: CGFloat?

        func makeBody(configuration: Configuration) -> some View {
            UndCardButtonBody(configuration: configuration, variant: variant, padding: padding)
        }
    }

    private struct UndCardButtonBody: View {
        let configuration: ButtonStyleConfiguration
        let variant: UndCardVariant
        let padding: CGFloat?
        @State var hovered = false

        var body: some View {
            UndCardSurface(
                variant: variant, padding: padding, hovered: hovered,
                pressed: configuration.isPressed
            ) {
                configuration.label
            }
            .onHover { hovered = $0 }
        }
    }

    private struct UndCardSurface<Content: View>: View {
        let variant: UndCardVariant
        let padding: CGFloat?
        let hovered: Bool
        let pressed: Bool
        @ViewBuilder let content: () -> Content

        @UndEnvironment var und
        #if !os(macOS)
            @Environment(\.horizontalSizeClass) var sizeClass
        #endif

        private var insets: CGFloat {
            if let padding { return padding }
            #if os(macOS)
                return UndSpacing.s6
            #else
                return sizeClass == .regular ? UndSpacing.s6 : UndSpacing.s4
            #endif
        }

        var body: some View {
            let active = hovered || pressed
            let colors = UndCardColors.resolve(und.palette, variant: variant, hovered: active)
            let shape = RoundedRectangle(cornerRadius: und.theme.radius.xl, style: .continuous)
            let shadows =
                variant == .elevated
                ? UndShadow.level(active ? 2 : 1, dark: und.palette.appearance.dark) : []
            let first = shadows.first
            let second = shadows.dropFirst().first

            content()
                .padding(insets)
                .background(shape.fill(colors.background.color))
                .overlay(shape.strokeBorder(colors.border.color, lineWidth: UndBorderWidth.thin))
                .shadow(
                    color: first?.color.color ?? .clear, radius: first?.radius ?? 0,
                    y: first?.y ?? 0
                )
                .shadow(
                    color: second?.color.color ?? .clear, radius: second?.radius ?? 0,
                    y: second?.y ?? 0
                )
                .contentShape(shape)
                .scaleEffect(
                    UndMotionPolicy.pressScale(0.98, pressed: pressed, reduceMotion: und.reduceMotion)
                )
                .animation(und.animation(.snap), value: pressed)
                .animation(
                    und.easedAnimation(
                        hovered ? und.theme.motion.motionHover : und.theme.motion.motionHoverOut),
                    value: hovered)
        }
    }
#endif
