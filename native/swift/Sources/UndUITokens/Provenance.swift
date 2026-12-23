// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 264ee51 (release v0.5.0)
// (tokens 0.5.0, DTCG 2025.10). SHA-256 of the copy:
// 36ce221cdb045a4d070c5a6de2d1f227f25e2e8066e774587415debb320963ba
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.5.0 dist/swift/UndTokens.swift @ 264ee51"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "36ce221cdb045a4d070c5a6de2d1f227f25e2e8066e774587415debb320963ba"
}
