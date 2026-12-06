// Hand-written. Records where the generated UndTokens.kt next to this file came from.
//
// UndTokens.kt is a byte-for-byte copy of packages/tokens/dist/kotlin/UndTokens.kt, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 6a5987b (release v0.3.2)
// (tokens 0.3.2, DTCG 2025.10). To refresh it: build the tokens package, copy the file over,
// update the hash and commit below, then run ./gradlew test.

package dev.undui.tokens

/** Where the generated token file in this module came from. */
object UndTokensProvenance {
    const val SOURCE: String = "@und-ui/tokens 0.3.2 dist/kotlin/UndTokens.kt @ 6a5987b"

    /** SHA-256 of the vendored UndTokens.kt. */
    const val GENERATED_FILE_SHA256: String =
        "583e7d0d969c2be61a86cab96d709cc4259843c93a245fc6fb99472c35b5a0e7"
}
