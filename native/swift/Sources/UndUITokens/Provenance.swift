// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 6e3d1e4 (release v0.3.1)
// (tokens 0.3.1, DTCG 2025.10). SHA-256 of the copy:
// 45b48ef4c72811e096b1e900b90b3340e9a629c2ce1f567f6cf930562bf7d248
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.3.1 dist/swift/UndTokens.swift @ 6e3d1e4"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "45b48ef4c72811e096b1e900b90b3340e9a629c2ce1f567f6cf930562bf7d248"
}
