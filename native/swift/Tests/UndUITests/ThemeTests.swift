import Testing
import UndUI
import UndUITokens

private let allThemes: [UndTheme] = [.nabh, .ujala, .kesar, .neem, .mitti, .raat, .sutra, .neutral, .stone, .butter, .chocolate, .gothic, .matcha, .y2k]

@Suite("Themes and palettes")
struct ThemeTests {
    @Test("14 themes, Nabh first, names match the token enum")
    func fourteenThemes() {
        #expect(allThemes.map(\.name) == UndThemeName.allCases)
        #expect(Set(allThemes.map(\.label)).count == 14)
        #expect(allThemes.first?.name == .nabh)
    }

    @Test("Only Raat and Gothic are dark-only")
    func darkOnly() {
        #expect(allThemes.filter(\.darkOnly).map(\.name) == [.raat, .gothic])
    }

    @Test("Dark-only themes resolve dark even when light is asked for")
    func raatForcesDark() {
        let appearance = UndAppearance.resolve(
            theme: .raat, mode: .light, systemDark: false, systemIncreasedContrast: false)
        #expect(appearance.dark)
        let palette = UndPalette(theme: .raat, appearance: UndAppearance(dark: false))
        #expect(palette.appearance.dark)
        #expect(palette[\.bgCanvas] == UndTheme.raat.colors.bgCanvas.dark)
    }

    @Test("Grouped colour roles match the flat accessors")
    func groupedRoles() {
        for theme in allThemes {
            let roles = theme.colors
            #expect(roles.bg.canvas == roles.bgCanvas)
            #expect(roles.fg.default == roles.fgDefault)
            #expect(roles.status.dangerSolid == roles.statusDangerSolid)
            #expect(roles.dataviz.n8 == roles.dataviz8)
            #expect(roles == UndColorRoles(
                accent: roles.accent, bg: roles.bg, border: roles.border, data: roles.data,
                dataviz: roles.dataviz, elevation: roles.elevation, fg: roles.fg, focus: roles.focus,
                icon: roles.icon, link: roles.link, material: roles.material, selection: roles.selection,
                status: roles.status, syntax: roles.syntax, tint: roles.tint, tone: roles.tone))
        }
        #expect(UndTheme.nabh.colors != UndTheme.raat.colors)
    }

    @Test("Mode overrides the system scheme; system follows it")
    func modeOverride() {
        let light = UndAppearance.resolve(
            theme: .ujala, mode: .light, systemDark: true, systemIncreasedContrast: false)
        let dark = UndAppearance.resolve(
            theme: .ujala, mode: .dark, systemDark: false, systemIncreasedContrast: false)
        let system = UndAppearance.resolve(
            theme: .ujala, mode: .system, systemDark: true, systemIncreasedContrast: false)
        #expect(!light.dark)
        #expect(dark.dark)
        #expect(system.dark)
    }

    @Test("Contrast override wins over the system setting")
    func contrastOverride() {
        let forcedOn = UndAppearance.resolve(
            theme: .neem, systemDark: false, systemIncreasedContrast: false, contrastOverride: true)
        let forcedOff = UndAppearance.resolve(
            theme: .neem, systemDark: false, systemIncreasedContrast: true, contrastOverride: false)
        let system = UndAppearance.resolve(
            theme: .neem, systemDark: false, systemIncreasedContrast: true)
        #expect(forcedOn.increasedContrast)
        #expect(!forcedOff.increasedContrast)
        #expect(system.increasedContrast)
    }

    @Test("Palette picks the right appearance column", arguments: allThemes)
    func paletteColumns(theme: UndTheme) {
        let role = theme.colors.fgDefault
        #expect(UndPalette(theme: theme, appearance: .init())[\.fgDefault] == role.resolve(
            dark: theme.darkOnly, increasedContrast: false))
        #expect(
            UndPalette(theme: theme, appearance: .init(dark: true, increasedContrast: true))[
                \.fgDefault] == role.darkMore)
    }

    @Test(
        "Body text clears WCAG AA on every surface",
        arguments: allThemes, [false, true])
    func bodyContrast(theme: UndTheme, dark: Bool) {
        for more in [false, true] {
            let p = UndPalette(theme: theme, appearance: .init(dark: dark, increasedContrast: more))
            // Some surfaces are translucent overlays (Nabh bg.subtle): measure them over the canvas.
            let canvas = p[\.bgCanvas]
            for layer in [p[\.bgCanvas], p[\.bgSurface], p[\.bgSubtle]] {
                let surface = canvas.mixed(with: layer.withAlpha(1), by: layer.alpha)
                #expect(UndRGBA.contrastRatio(p[\.fgDefault], surface) >= 4.5)
                #expect(UndRGBA.contrastRatio(p[\.fgMuted], surface) >= 4.5)
            }
        }
    }

    @Test("Package metadata and provenance")
    func metadata() {
        #expect(UndUI.tokensVersion == UndTokens.version)
        #expect(UndTokens.provenance.contains("@und-ui/tokens \(UndTokens.version)"))
        #expect(UndTokens.generatedFileSHA256.count == 64)
        #expect(UndTokens.provenance.contains("dist/swift/UndTokens.swift"))
    }
}

@Suite("Colour maths")
struct ColorMathTests {
    @Test("Mixing returns the endpoints at 0 and 1")
    func mixEndpoints() {
        let a = UndRGBA(0.1, 0.2, 0.3)
        let b = UndRGBA(0.9, 0.8, 0.7)
        #expect(a.mixed(with: b, by: 0) == a)
        #expect(a.mixed(with: b, by: 1) == b)
        let mid = a.mixed(with: b, by: 0.5)
        #expect(abs(mid.red - 0.5) < 1e-9)
    }

    @Test("sRGB to Display P3 and back is stable")
    func roundTrip() {
        let c = UndRGBA(0.31, 0.29, 0.95)
        let back = c.converted(to: .displayP3).converted(to: .sRGB)
        #expect(abs(back.red - c.red) < 0.002)
        #expect(abs(back.green - c.green) < 0.002)
        #expect(abs(back.blue - c.blue) < 0.002)
        #expect(back.space == .sRGB)
    }

    @Test("Contrast ratio of black on white is 21")
    func contrastRatio() {
        let ratio = UndRGBA.contrastRatio(UndRGBA(0, 0, 0), UndRGBA(1, 1, 1))
        #expect(abs(ratio - 21) < 0.01)
    }
}
