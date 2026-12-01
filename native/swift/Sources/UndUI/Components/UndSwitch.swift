#if canImport(SwiftUI)
    import SwiftUI
    import UndUITokens

    /// UND switch styling for a native SwiftUI `Toggle`.
    ///
    /// VoiceOver sees a real `Toggle` (switch trait, on/off value) through
    /// `accessibilityRepresentation`. The whole row is the hit target and is at least the
    /// platform minimum tall. The thumb moves with the theme's snappy spring, or instantly under
    /// Reduce Motion. The track mirrors in right-to-left layouts.
    ///
    /// ```swift
    /// Toggle("Notifications", isOn: $on).toggleStyle(.und)
    /// ```
    public struct UndToggleStyle: ToggleStyle {
        public init() {}

        public func makeBody(configuration: Configuration) -> some View {
            UndToggleBody(configuration: configuration)
        }
    }

    extension ToggleStyle where Self == UndToggleStyle {
        /// The UND switch style.
        public static var und: UndToggleStyle { UndToggleStyle() }
    }

    private struct UndToggleBody: View {
        let configuration: ToggleStyleConfiguration

        @UndEnvironment var und
        @Environment(\.isEnabled) var isEnabled
        @ScaledMetric(relativeTo: .body) var scale: CGFloat = 1
        @State var hovered = false

        var body: some View {
            let isOn = configuration.isOn
            let colors = UndSwitchColors.resolve(
                und.palette, isOn: isOn,
                state: UndInteraction(enabled: isEnabled, hovered: hovered))
            let m = UndSwitchMetrics.of(und.theme.density)

            Button {
                configuration.isOn.toggle()
            } label: {
                HStack(spacing: UndSpacing.s3) {
                    configuration.label
                        .font(UndTypography.bodyMd.font)
                        .foregroundStyle(colors.label.color)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    track(colors: colors, metrics: m, isOn: isOn)
                }
                .frame(minHeight: UndHitTarget.minimum)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .onHover { hovered = $0 }
            .animation(und.animation(.snappy), value: isOn)
            .accessibilityRepresentation {
                // The system style here stops the representation from re-entering this style.
                Toggle(isOn: configuration.$isOn) {
                    configuration.label
                }
                .toggleStyle(.switch)
            }
        }

        private func track(colors: UndSwitchColors, metrics m: UndSwitchMetrics, isOn: Bool)
            -> some View
        {
            Capsule(style: .continuous)
                .fill(colors.track.color)
                .frame(width: m.trackWidth * scale, height: m.trackHeight * scale)
                .overlay(alignment: isOn ? .trailing : .leading) {
                    Circle()
                        .fill(colors.thumb.color)
                        .frame(width: m.thumb * scale, height: m.thumb * scale)
                        .shadow(
                            color: Color.black.opacity(isEnabled ? 0.12 : 0), radius: 1.5, y: 1
                        )
                        .padding(m.inset * scale)
                }
                .overlay {
                    // Increase Contrast: outline the track so the off state reads on any surface.
                    if und.palette.appearance.increasedContrast {
                        Capsule(style: .continuous)
                            .strokeBorder(und.palette.color(\.borderStrong), lineWidth: 1)
                    }
                }
        }
    }

    /// An on/off switch with a label, styled with `UndToggleStyle`.
    public struct UndSwitch<Label: View>: View {
        @Binding private var isOn: Bool
        private let label: Label

        public init(isOn: Binding<Bool>, @ViewBuilder label: () -> Label) {
            _isOn = isOn
            self.label = label()
        }

        public var body: some View {
            Toggle(isOn: $isOn) { label }
                .toggleStyle(.und)
        }
    }

    extension UndSwitch where Label == Text {
        /// Creates a switch with a localized label.
        public init(_ titleKey: LocalizedStringKey, isOn: Binding<Bool>) {
            self.init(isOn: isOn) { Text(titleKey) }
        }

        /// Creates a switch with a verbatim label.
        @_disfavoredOverload
        public init<S: StringProtocol>(_ title: S, isOn: Binding<Bool>) {
            self.init(isOn: isOn) { Text(title) }
        }
    }
#endif
