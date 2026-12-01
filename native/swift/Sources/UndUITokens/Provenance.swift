// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit ff9b7283c632cd4b5dd597c55d04ba3dbed531d9
// (tokens 0.1.0, DTCG 2025.10). SHA-256 of the copy:
// 479493310f18809a34145116a07c51098b0a1e9aaaa8b42161852cf0c39a5c3f
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.1.0 dist/swift/UndTokens.swift @ ff9b728"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "479493310f18809a34145116a07c51098b0a1e9aaaa8b42161852cf0c39a5c3f"
}
