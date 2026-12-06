// Hand-written. Records where the generated UndTokens.kt next to this file came from.
//
// UndTokens.kt is a byte-for-byte copy of packages/tokens/dist/kotlin/UndTokens.kt, built by
// `pnpm --filter @und-ui/tokens build` from monorepo commit 6893d1c (wave 3 merge, main)
// (tokens 0.2.0, DTCG 2025.10). To refresh it: build the tokens package, copy the file over,
// update the hash and commit below, then run ./gradlew test.

package dev.undui.tokens

/** Where the generated token file in this module came from. */
object UndTokensProvenance {
    const val SOURCE: String = "@und-ui/tokens 0.2.0 dist/kotlin/UndTokens.kt @ 6893d1c"

    /** SHA-256 of the vendored UndTokens.kt. */
    const val GENERATED_FILE_SHA256: String =
        "9c692e3431873593d9e18607fc49a6bc207c19c363ebf48f5dd1f9156574ade1"
}
