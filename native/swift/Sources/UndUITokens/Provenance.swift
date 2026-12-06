// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 6a5987b (release v0.3.2)
// (tokens 0.3.2, DTCG 2025.10). SHA-256 of the copy:
// ba1e80a836786c46eef315f287bf764527245954a02e14efa19a7aed05c0e365
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.3.2 dist/swift/UndTokens.swift @ 6a5987b"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "ba1e80a836786c46eef315f287bf764527245954a02e14efa19a7aed05c0e365"
}
