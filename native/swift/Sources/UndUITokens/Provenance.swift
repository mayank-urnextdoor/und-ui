// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 6893d1c (wave 3 merge, main)
// (tokens 0.2.0, DTCG 2025.10). SHA-256 of the copy:
// 6b8bb7c0756d2e5b13cb0d66fee3389416f571cc2ca20fa41864b1c870bcdcfa
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.2.0 dist/swift/UndTokens.swift @ 6893d1c"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "6b8bb7c0756d2e5b13cb0d66fee3389416f571cc2ca20fa41864b1c870bcdcfa"
}
