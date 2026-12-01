import Foundation
import UndUITokens
#if canImport(SwiftUI)
    import SwiftUI
#endif

/// Visual style of `UndBadge`.
public enum UndBadgeVariant: String, CaseIterable, Sendable {
    case solid, soft, outline
}

/// Size of `UndBadge`.
public enum UndBadgeSize: String, CaseIterable, Sendable {
    case sm, md
}

/// Resolved colours of `UndBadge`.
public struct UndBadgeColors: Sendable, Equatable {
    public var background: UndRGBA
    public var foreground: UndRGBA
    public var border: UndRGBA
    /// Colour of the optional status dot.
    public var dot: UndRGBA

    public static func resolve(_ p: UndPalette, tone: UndTone, variant: UndBadgeVariant)
        -> UndBadgeColors
    {
        let t = UndToneColors.resolve(p, tone)
        switch variant {
        case .solid:
            return UndBadgeColors(
                background: t.solid, foreground: t.onSolid, border: t.solid, dot: t.onSolid)
        case .soft:
            return UndBadgeColors(background: t.bg, foreground: t.fg, border: t.bg, dot: t.solid)
        case .outline:
            return UndBadgeColors(
                background: .clear, foreground: t.fg, border: t.border, dot: t.solid)
        }
    }
}

#if canImport(SwiftUI)
    /// A static status label: `solid`, `soft` or `outline`, any tone, two sizes, optional dot.
    ///
    /// VoiceOver reads it as one text element. Give counts meaning with
    /// `.accessibilityLabel(_:)`, for example a "3" badge read as "3 unread messages".
    public struct UndBadge: View {
        private let title: Text
        private let tone: UndTone
        private let variant: UndBadgeVariant
        private let size: UndBadgeSize
        private let dot: Bool

        @UndEnvironment private var und

        /// Creates a badge with a localized title.
        public init(
            _ titleKey: LocalizedStringKey,
            tone: UndTone = .neutral,
            variant: UndBadgeVariant = .soft,
            size: UndBadgeSize = .md,
            dot: Bool = false
        ) {
            self.init(title: Text(titleKey), tone: tone, variant: variant, size: size, dot: dot)
        }

        /// Creates a badge with a verbatim title.
        @_disfavoredOverload
        public init<S: StringProtocol>(
            _ title: S,
            tone: UndTone = .neutral,
            variant: UndBadgeVariant = .soft,
            size: UndBadgeSize = .md,
            dot: Bool = false
        ) {
            self.init(title: Text(title), tone: tone, variant: variant, size: size, dot: dot)
        }

        private init(
            title: Text, tone: UndTone, variant: UndBadgeVariant, size: UndBadgeSize, dot: Bool
        ) {
            self.title = title
            self.tone = tone
            self.variant = variant
            self.size = size
            self.dot = dot
        }

        public var body: some View {
            let colors = UndBadgeColors.resolve(und.palette, tone: tone, variant: variant)
            let small = size == .sm
            HStack(spacing: UndSpacing.s1p5) {
                if dot {
                    Circle()
                        .fill(colors.dot.color)
                        .frame(width: 6, height: 6)
                        .accessibilityHidden(true)
                }
                title
                    .font(small ? UndTypography.labelSm.font : UndTypography.labelMd.font)
                    .foregroundStyle(colors.foreground.color)
            }
            .padding(.horizontal, small ? UndSpacing.s1p5 : UndSpacing.s2)
            .padding(.vertical, UndSpacing.s0p5)
            .frame(minHeight: small ? 20 : 24)
            .background(Capsule(style: .continuous).fill(colors.background.color))
            .overlay(
                Capsule(style: .continuous)
                    .strokeBorder(colors.border.color, lineWidth: UndBorderWidth.thin)
            )
            .accessibilityElement(children: .combine)
        }
    }
#endif
