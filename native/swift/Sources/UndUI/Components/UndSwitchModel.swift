import Foundation
import UndUITokens

/// Track and thumb metrics of `UndSwitch`, before Dynamic Type scaling.
public struct UndSwitchMetrics: Sendable, Equatable {
    public var trackWidth: CGFloat
    public var trackHeight: CGFloat
    public var thumb: CGFloat
    public var inset: CGFloat

    /// Metrics for a density. Same numbers as the Flutter package.
    public static func of(_ density: UndDensity) -> UndSwitchMetrics {
        let height: CGFloat
        switch density {
        case .compact: height = 20
        case .comfortable: height = 24
        case .touch: height = 28
        }
        let inset: CGFloat = 3
        return UndSwitchMetrics(
            trackWidth: height * 1.75, trackHeight: height, thumb: height - inset * 2, inset: inset)
    }
}

/// Resolved colours of `UndSwitch`.
public struct UndSwitchColors: Sendable, Equatable {
    public var track: UndRGBA
    public var thumb: UndRGBA
    public var label: UndRGBA

    public static func resolve(_ p: UndPalette, isOn: Bool, state: UndInteraction)
        -> UndSwitchColors
    {
        let track: UndRGBA
        let thumb: UndRGBA
        if !state.enabled {
            track = isOn ? p[\.bgMutedActive] : p[\.bgMutedHover]
            thumb = p[\.bgSubtle]
        } else if isOn {
            track = state.hovered ? p[\.accentSolidHover] : p[\.accentSolid]
            thumb = p[\.fgOnAccent]
        } else {
            track = state.hovered ? p[\.borderControlHover] : p[\.borderControl]
            thumb = p[\.bgSurface]
        }
        return UndSwitchColors(
            track: track, thumb: thumb, label: state.enabled ? p[\.fgDefault] : p[\.fgDisabled])
    }
}
