// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit e752ec7 (release v0.3.0)
// (tokens 0.3.0, DTCG 2025.10). SHA-256 of the copy:
// 05348bf3f8fdb30b8bc35638c5ca5932c50b0e986915cf56707c71b0d860d546
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.3.0 dist/swift/UndTokens.swift @ e752ec7"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "05348bf3f8fdb30b8bc35638c5ca5932c50b0e986915cf56707c71b0d860d546"
}
