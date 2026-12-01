import Foundation
import UndUITokens

/// Visual style of `UndButton` / `UndButtonStyle`.
public enum UndButtonVariant: String, CaseIterable, Sendable {
    /// Filled with the tone's solid colour. The default.
    case solid
    /// Subtle tone-tinted fill.
    case soft
    /// Transparent with a tone border.
    case outline
    /// Transparent until hovered or pressed.
    case ghost
    /// Underlined text with no container (the hit target is still the platform minimum).
    case link
}

/// Size of `UndButton`. Heights follow the theme density (comfortable: 32, 40, 48).
public enum UndButtonSize: String, CaseIterable, Sendable {
    case sm, md, lg
}

/// Size metrics of a button, before Dynamic Type scaling.
public struct UndButtonMetrics: Sendable, Equatable {
    /// Visual minimum height.
    public var height: CGFloat
    /// Inline padding.
    public var paddingX: CGFloat
    /// Gap between icon and label.
    public var gap: CGFloat
    /// Icon size.
    public var iconSize: CGFloat
    /// Nominal label size in points (the label uses the matching Dynamic Type style).
    public var fontSize: CGFloat

    /// Metrics for `size` in `theme`. Same numbers as the Flutter package.
    public static func of(_ theme: UndTheme, _ size: UndButtonSize) -> UndButtonMetrics {
        let control = UndControlMetrics.of(theme.density)
        let compact = theme.density == .compact
        let padScale: CGFloat = compact ? 0.75 : 1
        switch size {
        case .sm:
            return UndButtonMetrics(
                height: control.sm, paddingX: UndSpacing.s3 * padScale, gap: UndSpacing.s1p5,
                iconSize: UndIconSize.sm, fontSize: compact ? 13 : 14)
        case .md:
            return UndButtonMetrics(
                height: control.md, paddingX: UndSpacing.s4 * padScale, gap: UndSpacing.s2,
                iconSize: compact ? UndIconSize.sm : UndIconSize.md, fontSize: compact ? 14 : 16)
        case .lg:
            return UndButtonMetrics(
                height: control.lg, paddingX: UndSpacing.s5 * padScale, gap: UndSpacing.s2,
                iconSize: UndIconSize.md, fontSize: compact ? 16 : 17)
        }
    }
}

/// Resolved colours for one button state.
public struct UndButtonColors: Sendable, Equatable {
    /// Container fill.
    public var background: UndRGBA
    /// Label and icon colour.
    public var foreground: UndRGBA
    /// Border colour (clear when there is none).
    public var border: UndRGBA

    /// Resolves colours for `variant` and `tone` in `state`. Mirrors the Flutter package.
    public static func resolve(
        _ p: UndPalette, variant: UndButtonVariant, tone: UndTone, state: UndInteraction
    ) -> UndButtonColors {
        let t = UndToneColors.resolve(p, tone)
        let active = state.hovered || state.pressed
        if !state.enabled {
            switch variant {
            case .solid:
                return UndButtonColors(
                    background: p[\.bgMutedHover], foreground: p[\.fgDisabled],
                    border: p[\.bgMutedHover])
            case .soft:
                return UndButtonColors(
                    background: p[\.bgSubtle], foreground: p[\.fgDisabled], border: .clear)
            case .outline:
                return UndButtonColors(
                    background: .clear, foreground: p[\.fgDisabled], border: p[\.borderSubtle])
            case .ghost, .link:
                return UndButtonColors(
                    background: .clear, foreground: p[\.fgDisabled], border: .clear)
            }
        }
        switch variant {
        case .solid:
            let bg = active ? t.solidHover : t.solid
            return UndButtonColors(background: bg, foreground: t.onSolid, border: bg)
        case .soft:
            return UndButtonColors(
                background: state.pressed ? t.bgActive : (state.hovered ? t.bgHover : t.bg),
                foreground: t.fg, border: .clear)
        case .outline:
            let border: UndRGBA
            if tone == .neutral {
                border = active ? p[\.borderStrong] : p[\.borderDefault]
            } else {
                border = active ? t.solid : t.border
            }
            return UndButtonColors(
                background: state.pressed ? t.bgHover : (state.hovered ? t.bg : .clear),
                foreground: t.fg, border: border)
        case .ghost:
            return UndButtonColors(
                background: state.pressed ? t.bgHover : (state.hovered ? t.bg : .clear),
                foreground: t.fg, border: .clear)
        case .link:
            return UndButtonColors(background: .clear, foreground: t.fg, border: .clear)
        }
    }
}
