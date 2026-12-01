import Foundation
import UndUITokens
#if canImport(SwiftUI)
    import SwiftUI
#endif

/// The UND type ramp.
public enum UndTextVariant: String, CaseIterable, Sendable {
    case display2xl, displayXl, displayLg
    case headingXl, headingLg, headingMd, headingSm
    case bodyLg, bodyMd, bodySm
    case labelMd, labelSm
    case caption, code

    /// The generated text style for this variant.
    public var style: UndTextStyle {
        switch self {
        case .display2xl: return UndTypography.display2xl
        case .displayXl: return UndTypography.displayXl
        case .displayLg: return UndTypography.displayLg
        case .headingXl: return UndTypography.headingXl
        case .headingLg: return UndTypography.headingLg
        case .headingMd: return UndTypography.headingMd
        case .headingSm: return UndTypography.headingSm
        case .bodyLg: return UndTypography.bodyLg
        case .bodyMd: return UndTypography.bodyMd
        case .bodySm: return UndTypography.bodySm
        case .labelMd: return UndTypography.labelMd
        case .labelSm: return UndTypography.labelSm
        case .caption: return UndTypography.caption
        case .code: return UndTypography.code
        }
    }

    /// Font role: "display", "heading", "body" or "code".
    public var role: String {
        switch self {
        case .display2xl, .displayXl, .displayLg: return "display"
        case .headingXl, .headingLg, .headingMd, .headingSm: return "heading"
        case .code: return "code"
        default: return "body"
        }
    }
}

/// Text colour intent.
public enum UndTextTone: String, CaseIterable, Sendable {
    case normal, muted, subtle, accent, danger, success, warning, info, disabled

    /// The palette value for this tone.
    public func rgba(in p: UndPalette) -> UndRGBA {
        switch self {
        case .normal: return p[\.fgDefault]
        case .muted: return p[\.fgMuted]
        case .subtle: return p[\.fgSubtle]
        case .accent: return p[\.accentFg]
        case .danger: return p[\.statusDangerFg]
        case .success: return p[\.statusSuccessFg]
        case .warning: return p[\.statusWarningFg]
        case .info: return p[\.statusInfoFg]
        case .disabled: return p[\.fgDisabled]
        }
    }
}

/// Script handling for line height and tracking.
public enum UndScript: String, CaseIterable, Sendable {
    /// Indic if the text contains Indic characters or the locale is an Indic language.
    case auto
    case latin
    case indic

    /// ISO 639 codes that get Indic metrics (taller lines, no tracking).
    public static let indicLanguages: Set<String> = [
        "hi", "mr", "ne", "sa", "bn", "gu", "pa", "ta", "te", "kn", "ml", "or", "as", "kok", "mai",
        "sd", "doi", "brx", "mni", "sat",
    ]

    /// Whether `text` contains characters from the Indic blocks (U+0900 to U+0DFF).
    public static func containsIndic(_ text: String) -> Bool {
        text.unicodeScalars.contains { $0.value >= 0x0900 && $0.value <= 0x0DFF }
    }

    /// Whether to use Indic metrics for `text` in `languageCode`.
    public func isIndic(text: String?, languageCode: String?) -> Bool {
        switch self {
        case .latin: return false
        case .indic: return true
        case .auto:
            if let text, Self.containsIndic(text) { return true }
            if let languageCode { return Self.indicLanguages.contains(languageCode) }
            return false
        }
    }
}

extension UndTextStyle {
    /// Extra space between lines, in points, for this style's line height.
    public func lineSpacing(indic: Bool) -> CGFloat {
        max(0, ((indic ? lineHeightIndic : lineHeight) - 1) * size)
    }

    /// Letter spacing in points (Indic scripts are never tracked).
    public func tracking(indic: Bool) -> CGFloat {
        indic ? 0 : trackingEm * size
    }
}

#if canImport(SwiftUI)
    /// Text on the UND type ramp.
    ///
    /// - Uses the system font at the variant's Dynamic Type style, so it scales through every
    ///   accessibility size without clamping. Headings use a serif design in themes whose heading
    ///   face is a serif (Mitti); `code` is monospaced.
    /// - `headingLevel` (1 to 6) adds the header trait and heading level for VoiceOver rotor use.
    /// - Indic text gets taller lines and no letter spacing.
    public struct UndText: View {
        private let text: Text
        private let raw: String?
        private let variant: UndTextVariant
        private let tone: UndTextTone
        private let headingLevel: Int?
        private let script: UndScript

        @UndEnvironment private var und
        @Environment(\.locale) private var locale
        @ScaledMetric(relativeTo: .body) private var scale: CGFloat = 1

        /// Creates text from a localized key.
        public init(
            _ key: LocalizedStringKey,
            variant: UndTextVariant = .bodyMd,
            tone: UndTextTone = .normal,
            headingLevel: Int? = nil,
            script: UndScript = .auto
        ) {
            self.init(
                text: Text(key), raw: nil, variant: variant, tone: tone,
                headingLevel: headingLevel, script: script)
        }

        /// Creates text from a verbatim string.
        @_disfavoredOverload
        public init<S: StringProtocol>(
            _ content: S,
            variant: UndTextVariant = .bodyMd,
            tone: UndTextTone = .normal,
            headingLevel: Int? = nil,
            script: UndScript = .auto
        ) {
            self.init(
                text: Text(content), raw: String(content), variant: variant, tone: tone,
                headingLevel: headingLevel, script: script)
        }

        private init(
            text: Text, raw: String?, variant: UndTextVariant, tone: UndTextTone,
            headingLevel: Int?, script: UndScript
        ) {
            precondition(
                headingLevel.map { (1...6).contains($0) } ?? true,
                "headingLevel must be between 1 and 6")
            self.text = text
            self.raw = raw
            self.variant = variant
            self.tone = tone
            self.headingLevel = headingLevel
            self.script = script
        }

        public var body: some View {
            let style = variant.style
            let indic = script.isIndic(
                text: raw, languageCode: locale.language.languageCode?.identifier)
            let styled = text
                .font(Self.font(variant: variant, theme: und.theme))
                .tracking(style.tracking(indic: indic))
                .foregroundStyle(tone.rgba(in: und.palette).color)
                .lineSpacing(style.lineSpacing(indic: indic) * scale)

            if let headingLevel {
                styled
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityHeading(Self.headingLevel(headingLevel))
            } else {
                styled
            }
        }

        /// The font for `variant` in `theme`.
        public static func font(variant: UndTextVariant, theme: UndTheme) -> Font {
            let style = variant.style
            let design: Font.Design
            switch variant.role {
            case "code":
                design = .monospaced
            case "heading", "display":
                let face = theme.typeface.heading.first ?? ""
                design = face.localizedCaseInsensitiveContains("serif") ? .serif : .default
            default:
                design = .default
            }
            if design == .default { return style.font }
            return .system(Self.textStyle(style.textStyle), design: design, weight: Self.weight(style.weight))
        }

        static func headingLevel(_ level: Int) -> AccessibilityHeadingLevel {
            switch level {
            case 1: return .h1
            case 2: return .h2
            case 3: return .h3
            case 4: return .h4
            case 5: return .h5
            default: return .h6
            }
        }

        static func textStyle(_ name: String) -> Font.TextStyle {
            switch name {
            case "largeTitle": return .largeTitle
            case "title": return .title
            case "title2": return .title2
            case "title3": return .title3
            case "headline": return .headline
            case "callout": return .callout
            case "subheadline": return .subheadline
            case "footnote": return .footnote
            case "caption": return .caption
            case "caption2": return .caption2
            default: return .body
            }
        }

        static func weight(_ name: String) -> Font.Weight {
            switch name {
            case "medium": return .medium
            case "semibold": return .semibold
            case "bold": return .bold
            default: return .regular
            }
        }
    }
#endif
