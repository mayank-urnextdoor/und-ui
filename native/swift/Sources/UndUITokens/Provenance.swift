// Hand-written. Records where the generated UndTokens.swift next to this file came from.
//
// UndTokens.swift is a byte-for-byte copy of packages/tokens/dist/swift/UndTokens.swift, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 148dedf (release v0.5.1)
// (tokens 0.5.1, DTCG 2025.10). SHA-256 of the copy:
// 43a4397fdccd4a8dfaf741eb859fca933f1f93d6979a29aa4656ce52d7801dd6
//
// To refresh it: build the tokens package, copy the file over, update the hash and commit below,
// then run `swift test`.

extension UndTokens {
    /// Where the generated token file in this module came from.
    public static let provenance = "@und-ui/tokens 0.5.1 dist/swift/UndTokens.swift @ 148dedf"

    /// SHA-256 of the vendored UndTokens.swift.
    public static let generatedFileSHA256 =
        "43a4397fdccd4a8dfaf741eb859fca933f1f93d6979a29aa4656ce52d7801dd6"
}
