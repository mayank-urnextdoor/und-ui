// Hand-written. Records where the generated UndTokens.kt next to this file came from.
//
// UndTokens.kt is a byte-for-byte copy of packages/tokens/dist/kotlin/UndTokens.kt, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit ff9b7283c632cd4b5dd597c55d04ba3dbed531d9
// (tokens 0.1.0, DTCG 2025.10). To refresh it: build the tokens package, copy the file over,
// update the hash and commit below, then run ./gradlew test.

package dev.undui.tokens

/** Where the generated token file in this module came from. */
object UndTokensProvenance {
    const val SOURCE: String = "@und-ui/tokens 0.1.0 dist/kotlin/UndTokens.kt @ ff9b728"

    /** SHA-256 of the vendored UndTokens.kt. */
    const val GENERATED_FILE_SHA256: String =
        "ef1d27df491bad25d887444e39cb592e279e327b0325b642111733b8d330de83"
}
