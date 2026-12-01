#if canImport(SwiftUI)
    import SwiftUI
    import UndUITokens
    #if canImport(Accessibility)
        import Accessibility
    #endif

    /// UND button styling for a native SwiftUI `Button`.
    ///
    /// Using the native `Button` keeps keyboard activation, focus, the button trait, macOS
    /// default-button behaviour and visionOS hover effects. Disable it with `.disabled(true)`.
    ///
    /// ```swift
    /// Button("Join drive") { join() }
    ///     .buttonStyle(.und(.soft, tone: .success, size: .lg))
    /// ```
    public struct UndButtonStyle: ButtonStyle {
        public var variant: UndButtonVariant
        public var tone: UndTone
        public var size: UndButtonSize
        public var loading: Bool
        public var fullWidth: Bool

        public init(
            variant: UndButtonVariant = .solid,
            tone: UndTone = .primary,
            size: UndButtonSize = .md,
            loading: Bool = false,
            fullWidth: Bool = false
        ) {
            self.variant = variant
            self.tone = tone
            self.size = size
            self.loading = loading
            self.fullWidth = fullWidth
        }

        public func makeBody(configuration: Configuration) -> some View {
            UndButtonStyleBody(configuration: configuration, style: self)
        }
    }

    extension ButtonStyle where Self == UndButtonStyle {
        /// The UND button style.
        public static func und(
            _ variant: UndButtonVariant = .solid,
            tone: UndTone = .primary,
            size: UndButtonSize = .md,
            loading: Bool = false,
            fullWidth: Bool = false
        ) -> UndButtonStyle {
            UndButtonStyle(
                variant: variant, tone: tone, size: size, loading: loading, fullWidth: fullWidth)
        }
    }

    private struct UndButtonStyleBody: View {
        let configuration: ButtonStyleConfiguration
        let style: UndButtonStyle

        @UndEnvironment var und
        @Environment(\.isEnabled) var isEnabled
        @ScaledMetric(relativeTo: .body) var scale: CGFloat = 1
        @State var hovered = false

        var body: some View {
            let theme = und.theme
            let state = UndInteraction(
                enabled: isEnabled, hovered: hovered, pressed: configuration.isPressed)
            let colors = UndButtonColors.resolve(
                und.palette, variant: style.variant, tone: style.tone, state: state)
            let m = UndButtonMetrics.of(theme, style.size)
            let isLink = style.variant == .link
            let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
            let minHeight = isLink ? 0 : m.height * scale
            let foreground = colors.foreground.color

            configuration.label
                .font(Self.font(for: style.size))
                .lineLimit(nil)
                .multilineTextAlignment(.center)
                .underline(isLink, color: foreground)
                // Keep the label in place (and readable by VoiceOver) while loading.
                .foregroundStyle(style.loading ? Color.clear : foreground)
                .overlay {
                    if style.loading {
                        ProgressView()
                            .progressViewStyle(.circular)
                            .controlSize(.small)
                            .tint(foreground)
                            .accessibilityHidden(true)
                    }
                }
                .padding(.horizontal, isLink ? 0 : m.paddingX * scale)
                .padding(.vertical, isLink ? 0 : UndSpacing.s1)
                .frame(maxWidth: style.fullWidth ? .infinity : nil)
                .frame(minWidth: minHeight, minHeight: minHeight)
                .background(shape.fill(colors.background.color))
                .overlay(shape.strokeBorder(colors.border.color, lineWidth: UndBorderWidth.thin))
                .scaleEffect(
                    UndMotionPolicy.pressScale(
                        isLink ? 1 : 0.97, pressed: configuration.isPressed,
                        reduceMotion: und.reduceMotion))
                .frame(minWidth: UndHitTarget.minimum, minHeight: UndHitTarget.minimum)
                .contentShape(Rectangle())
                .onHover { hovered = $0 }
                .animation(und.animation(.snap), value: configuration.isPressed)
                .animation(
                    und.easedAnimation(
                        hovered ? theme.motion.motionHover : theme.motion.motionHoverOut),
                    value: hovered)
        }

        static func font(for size: UndButtonSize) -> Font {
            // Dynamic Type styles closest to the nominal 14 / 16 / 17 pt sizes.
            switch size {
            case .sm: return .system(.subheadline, weight: .semibold)
            case .md: return .system(.callout, weight: .semibold)
            case .lg: return .system(.body, weight: .semibold)
            }
        }
    }

    /// A button that triggers an action, styled with `UndButtonStyle`.
    ///
    /// - Variants `solid`, `soft`, `outline`, `ghost`, `link`; tones `neutral`, `primary`,
    ///   `danger`, `success`, `warning`, `info`; sizes `sm`, `md`, `lg`.
    /// - Disable it with `.disabled(true)`: VoiceOver reports it dimmed and it leaves focus order.
    /// - `loading` keeps focus and the label width, shows a spinner, blocks the action, sets the
    ///   loading label as the VoiceOver hint and announces it when loading starts.
    /// - Icon-only buttons need `.accessibilityLabel(_:)`.
    public struct UndButton<Label: View>: View {
        private let variant: UndButtonVariant
        private let tone: UndTone
        private let size: UndButtonSize
        private let loading: Bool
        private let loadingLabel: String
        private let fullWidth: Bool
        private let action: @MainActor () -> Void
        private let label: Label

        /// Creates a button with custom label content.
        public init(
            variant: UndButtonVariant = .solid,
            tone: UndTone = .primary,
            size: UndButtonSize = .md,
            loading: Bool = false,
            loadingLabel: String = "Loading",
            fullWidth: Bool = false,
            action: @escaping @MainActor () -> Void,
            @ViewBuilder label: () -> Label
        ) {
            self.variant = variant
            self.tone = tone
            self.size = size
            self.loading = loading
            self.loadingLabel = loadingLabel
            self.fullWidth = fullWidth
            self.action = action
            self.label = label()
        }

        public var body: some View {
            Button {
                if !loading { action() }
            } label: {
                label
            }
            .buttonStyle(
                UndButtonStyle(
                    variant: variant, tone: tone, size: size, loading: loading,
                    fullWidth: fullWidth)
            )
            .accessibilityHint(loading ? Text(loadingLabel) : Text(verbatim: ""))
            .onChange(of: loading) { _, isLoading in
                if isLoading { UndAccessibility.announce(loadingLabel) }
            }
        }
    }

    extension UndButton where Label == UndButtonLabel {
        /// Creates a button with a localized title and optional icons.
        public init(
            _ titleKey: LocalizedStringKey,
            startIcon: Image? = nil,
            endIcon: Image? = nil,
            variant: UndButtonVariant = .solid,
            tone: UndTone = .primary,
            size: UndButtonSize = .md,
            loading: Bool = false,
            loadingLabel: String = "Loading",
            fullWidth: Bool = false,
            action: @escaping @MainActor () -> Void
        ) {
            self.init(
                variant: variant, tone: tone, size: size, loading: loading,
                loadingLabel: loadingLabel, fullWidth: fullWidth, action: action
            ) {
                UndButtonLabel(title: Text(titleKey), startIcon: startIcon, endIcon: endIcon)
            }
        }

        /// Creates a button with a verbatim title and optional icons.
        @_disfavoredOverload
        public init<S: StringProtocol>(
            _ title: S,
            startIcon: Image? = nil,
            endIcon: Image? = nil,
            variant: UndButtonVariant = .solid,
            tone: UndTone = .primary,
            size: UndButtonSize = .md,
            loading: Bool = false,
            loadingLabel: String = "Loading",
            fullWidth: Bool = false,
            action: @escaping @MainActor () -> Void
        ) {
            self.init(
                variant: variant, tone: tone, size: size, loading: loading,
                loadingLabel: loadingLabel, fullWidth: fullWidth, action: action
            ) {
                UndButtonLabel(title: Text(title), startIcon: startIcon, endIcon: endIcon)
            }
        }
    }

    /// Title plus optional start and end icons. Icons are decorative (hidden from VoiceOver);
    /// the start icon sits on the leading side, so it moves to the right in right-to-left layouts.
    public struct UndButtonLabel: View {
        let title: Text
        let startIcon: Image?
        let endIcon: Image?

        public init(title: Text, startIcon: Image? = nil, endIcon: Image? = nil) {
            self.title = title
            self.startIcon = startIcon
            self.endIcon = endIcon
        }

        public var body: some View {
            HStack(spacing: UndSpacing.s2) {
                if let startIcon {
                    startIcon.accessibilityHidden(true)
                }
                title
                if let endIcon {
                    endIcon.accessibilityHidden(true)
                }
            }
        }
    }

    /// Accessibility helpers.
    public enum UndAccessibility {
        /// Posts a polite VoiceOver announcement.
        @MainActor
        public static func announce(_ message: String) {
            #if canImport(Accessibility)
                AccessibilityNotification.Announcement(message).post()
            #endif
        }
    }
#endif
