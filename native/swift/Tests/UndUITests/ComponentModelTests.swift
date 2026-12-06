import Testing
import UndUI
import UndUITokens

private let light = UndPalette(theme: .ujala, appearance: UndAppearance(dark: false))

@Suite("Tones")
struct ToneTests {
    @Test("Primary maps to the accent roles")
    func primary() {
        let t = UndToneColors.resolve(light, .primary)
        #expect(t.solid == light[\.accentSolid])
        #expect(t.onSolid == light[\.fgOnAccent])
        #expect(t.fg == light[\.accentFg])
    }

    @Test("Neutral solid is the inverse surface")
    func neutral() {
        let t = UndToneColors.resolve(light, .neutral)
        #expect(t.solid == light[\.bgInverse])
        #expect(t.onSolid == light[\.fgInverse])
        #expect(t.solidHover != t.solid)
    }

    @Test("Status tones map to their status roles")
    func status() {
        #expect(UndToneColors.resolve(light, .danger).solid == light[\.statusDangerSolid])
        #expect(UndToneColors.resolve(light, .success).fg == light[\.statusSuccessFg])
        #expect(UndToneColors.resolve(light, .warning).border == light[\.statusWarningBorder])
        #expect(UndToneColors.resolve(light, .info).bg == light[\.statusInfoBg])
    }
}

@Suite("Button")
struct ButtonModelTests {
    @Test("Solid uses the solid fill, and the hover fill when hovered or pressed")
    func solidStates() {
        let rest = UndButtonColors.resolve(
            light, variant: .solid, tone: .primary, state: UndInteraction())
        let pressed = UndButtonColors.resolve(
            light, variant: .solid, tone: .primary, state: UndInteraction(pressed: true))
        #expect(rest.background == light[\.accentSolid])
        #expect(rest.foreground == light[\.fgOnAccent])
        #expect(pressed.background == light[\.accentSolidHover])
    }

    @Test("Disabled buttons use the disabled text colour", arguments: UndButtonVariant.allCases)
    func disabled(variant: UndButtonVariant) {
        let c = UndButtonColors.resolve(
            light, variant: variant, tone: .danger, state: UndInteraction(enabled: false))
        #expect(c.foreground == light[\.fgDisabled])
    }

    @Test("Link and ghost have no border at rest")
    func borderless() {
        for variant in [UndButtonVariant.link, .ghost] {
            let c = UndButtonColors.resolve(
                light, variant: variant, tone: .primary, state: UndInteraction())
            #expect(c.border == .clear)
            #expect(c.background == .clear)
        }
    }

    @Test("Neutral outline uses the default and strong borders")
    func neutralOutline() {
        let rest = UndButtonColors.resolve(
            light, variant: .outline, tone: .neutral, state: UndInteraction())
        let hover = UndButtonColors.resolve(
            light, variant: .outline, tone: .neutral, state: UndInteraction(hovered: true))
        #expect(rest.border == light[\.borderDefault])
        #expect(hover.border == light[\.borderStrong])
    }

    @Test("Comfortable heights are 32, 40, 48; Sutra is compact")
    func metrics() {
        #expect(UndButtonSize.allCases.map { UndButtonMetrics.of(.ujala, $0).height } == [32, 40, 48])
        #expect(UndButtonSize.allCases.map { UndButtonMetrics.of(.sutra, $0).height } == [28, 32, 40])
        #expect(UndButtonMetrics.of(.sutra, .md).paddingX == 12)
    }

    @Test("Solid label text clears AA on its fill", arguments: [UndTheme.nabh, .ujala, .kesar, .neem, .mitti, .raat, .sutra, .neutral, .stone, .butter, .chocolate, .gothic, .matcha, .y2k])
    func solidContrast(theme: UndTheme) {
        for dark in [false, true] {
            let p = UndPalette(theme: theme, appearance: UndAppearance(dark: dark))
            for tone in [UndTone.primary, .danger] {
                let c = UndButtonColors.resolve(
                    p, variant: .solid, tone: tone, state: UndInteraction())
                #expect(UndRGBA.contrastRatio(c.foreground, c.background) >= 4.5)
            }
        }
    }
}

@Suite("Switch, badge, card")
struct OtherModelTests {
    @Test("Switch track is accent when on and control border when off")
    func switchColors() {
        let on = UndSwitchColors.resolve(light, isOn: true, state: UndInteraction())
        let off = UndSwitchColors.resolve(light, isOn: false, state: UndInteraction())
        let disabled = UndSwitchColors.resolve(
            light, isOn: true, state: UndInteraction(enabled: false))
        #expect(on.track == light[\.accentSolid])
        #expect(off.track == light[\.borderControl])
        #expect(disabled.label == light[\.fgDisabled])
    }

    @Test("Switch metrics follow density")
    func switchMetrics() {
        let m = UndSwitchMetrics.of(.comfortable)
        #expect(m.trackHeight == 24)
        #expect(m.trackWidth == 42)
        #expect(m.thumb == 18)
        #expect(UndSwitchMetrics.of(.compact).trackHeight == 20)
    }

    @Test("Badge variants")
    func badge() {
        let solid = UndBadgeColors.resolve(light, tone: .success, variant: .solid)
        let outline = UndBadgeColors.resolve(light, tone: .success, variant: .outline)
        #expect(solid.background == light[\.statusSuccessSolid])
        #expect(solid.foreground == light[\.statusSuccessOnSolid])
        #expect(outline.background == .clear)
        #expect(outline.border == light[\.statusSuccessBorder])
    }

    @Test("Cards strengthen their border under increased contrast")
    func cardContrast() {
        let more = UndPalette(theme: .ujala, appearance: UndAppearance(increasedContrast: true))
        #expect(UndCardColors.resolve(light, variant: .outlined, hovered: false).border == light[\.borderSubtle])
        #expect(UndCardColors.resolve(more, variant: .outlined, hovered: false).border == more[\.borderStrong])
        #expect(UndCardColors.resolve(more, variant: .filled, hovered: false).border == more[\.borderStrong])
    }

    @Test("Elevated shadows: light only")
    func shadows() {
        #expect(UndShadow.level(1, dark: false).count == 2)
        #expect(UndShadow.level(1, dark: true).isEmpty)
        #expect(UndShadow.level(0, dark: false).isEmpty)
    }
}

@Suite("Text and motion")
struct TextMotionTests {
    @Test("Indic detection by text and by language")
    func indic() {
        #expect(UndScript.containsIndic("नमस्ते"))
        #expect(!UndScript.containsIndic("Hello"))
        #expect(UndScript.auto.isIndic(text: "Hello", languageCode: "hi"))
        #expect(!UndScript.auto.isIndic(text: "Hello", languageCode: "en"))
        #expect(UndScript.indic.isIndic(text: "Hello", languageCode: "en"))
        #expect(!UndScript.latin.isIndic(text: "नमस्ते", languageCode: "hi"))
    }

    @Test("Indic text is never tracked and gets taller lines")
    func indicMetrics() {
        let style = UndTextVariant.displayLg.style
        #expect(style.tracking(indic: true) == 0)
        #expect(style.tracking(indic: false) < 0)
        #expect(style.lineSpacing(indic: true) > style.lineSpacing(indic: false))
    }

    @Test("Every variant maps to a generated style")
    func variants() {
        #expect(UndTextVariant.allCases.count == 14)
        #expect(UndTextVariant.headingMd.role == "heading")
        #expect(UndTextVariant.code.role == "code")
        #expect(UndTextVariant.bodyMd.style == UndTypography.bodyMd)
    }

    @Test("Reduce Motion removes springs and press scale")
    func reduceMotion() {
        let motion = UndTheme.ujala.motion
        #expect(UndMotionPolicy.spring(.snappy, in: motion, reduceMotion: true) == nil)
        #expect(UndMotionPolicy.spring(.snappy, in: motion, reduceMotion: false) == motion.springSnappy)
        #expect(UndMotionPolicy.pressScale(0.97, pressed: true, reduceMotion: true) == 1)
        #expect(UndMotionPolicy.pressScale(0.97, pressed: true, reduceMotion: false) == 0.97)
        #expect(UndMotionPolicy.duration(0.2, reduceMotion: true) == 0)
    }

    @Test("Hit target is 44 pt outside macOS")
    func hitTarget() {
        #if os(macOS)
            #expect(UndHitTarget.minimum == 24)
        #else
            #expect(UndHitTarget.minimum == 44)
        #endif
    }
}
