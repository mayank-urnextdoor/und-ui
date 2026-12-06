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
        "f62a34190d8f8d9986376e20d81d14e4a693f2c572a3280d5f0b0f34c6279f80"
}
