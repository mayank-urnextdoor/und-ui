#if canImport(SwiftUI)
    import SwiftUI
    import Testing
    import UndUI

    private let renderThemes: [UndTheme] = [.nabh, .ujala, .kesar, .neem, .mitti, .raat, .sutra, .neutral, .stone, .butter, .chocolate, .gothic, .matcha, .y2k]

    /// Renders every component offscreen in every theme, both modes and both layout directions,
    /// at the default and the largest accessibility Dynamic Type size. This catches layout
    /// crashes and runtime traps; visual snapshots come later (see README).
    @MainActor
    @Suite("Rendering")
    struct RenderTests {
        struct Gallery: View {
            @State var on = true

            var body: some View {
                VStack(alignment: .leading, spacing: 12) {
                    UndText("Heading", variant: .headingLg, headingLevel: 2)
                    UndText("नमस्ते दुनिया", variant: .bodyMd, tone: .muted)
                    HStack {
                        UndButton("Join") {}
                        UndButton("Soft", variant: .soft, tone: .success, size: .sm) {}
                        UndButton("Saving", variant: .outline, loading: true) {}
                        UndButton("Off", variant: .ghost) {}.disabled(true)
                        UndButton("Link", variant: .link, tone: .info) {}
                    }
                    HStack {
                        UndBadge("New", tone: .primary, variant: .solid)
                        UndBadge("3", tone: .danger, size: .sm, dot: true)
                        UndBadge("Beta", variant: .outline)
                    }
                    UndCard {
                        UndText("Card body")
                    }
                    UndCard(variant: .filled, action: {}) {
                        UndText("Tappable card")
                    }
                    UndSwitch("Notifications", isOn: $on)
                    Toggle("Native toggle", isOn: .constant(false)).toggleStyle(.und)
                    Button("Native button") {}.buttonStyle(.und(.outline, tone: .neutral))
                }
                .padding()
                .frame(width: 420)
            }
        }

        @Test("Gallery renders", arguments: renderThemes)
        func renders(theme: UndTheme) throws {
            for mode in [UndColorMode.light, .dark] {
                for direction in [LayoutDirection.leftToRight, .rightToLeft] {
                    for size in [DynamicTypeSize.large, .accessibility5] {
                        let view = Gallery()
                            .undTheme(theme, mode: mode, highContrast: mode == .dark)
                            .environment(\.layoutDirection, direction)
                            .dynamicTypeSize(size)
                        let renderer = ImageRenderer(content: view)
                        let image = try #require(renderer.cgImage)
                        #expect(image.width > 0 && image.height > 0)
                    }
                }
            }
        }
    }
#endif
