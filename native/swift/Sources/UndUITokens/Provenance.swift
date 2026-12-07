// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 988d810 (release v0.4.0)
// (tokens 0.4.0, DTCG 2025.10). SHA-256 of the copy:
// eee8a1c576345664838517cced5fa50866544624e0dbe9d5ff4e5cdf57e83d52
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.4.0 dist/swift/UndTokens.swift @ 988d810"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "eee8a1c576345664838517cced5fa50866544624e0dbe9d5ff4e5cdf57e83d52"
}
