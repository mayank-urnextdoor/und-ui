// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 1714462 (wave 4 integration: Nabh scrim)
// (tokens 0.2.0, DTCG 2025.10). SHA-256 of the copy:
// eaff3361fbc1812e0a233b8707ba80fda3c41ce6e34b53fb7828bb0fca8d6e74
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.2.0 dist/swift/UndTokens.swift @ 1714462"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "eaff3361fbc1812e0a233b8707ba80fda3c41ce6e34b53fb7828bb0fca8d6e74"
}
