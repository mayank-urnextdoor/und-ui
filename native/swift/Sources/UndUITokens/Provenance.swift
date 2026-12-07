// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit cc2cc39 (Neutral becomes the default theme)
// (tokens 0.3.2, DTCG 2025.10). SHA-256 of the copy:
// 87c91cc415019b5dd0b4ed804fe3c288945f9787f2d8a07983e7cb8c3cf95be6
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.3.2 dist/swift/UndTokens.swift @ cc2cc39"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "87c91cc415019b5dd0b4ed804fe3c288945f9787f2d8a07983e7cb8c3cf95be6"
}
