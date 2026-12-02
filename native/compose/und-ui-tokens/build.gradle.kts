plugins {
    alias(libs.plugins.android.library)
    `maven-publish`
    signing
}

android {
    namespace = "dev.undui.tokens"
    // Compose 1.13 (BOM 2026.11.01) and androidx.core 1.19 require compileSdk 37.1 or later.
    compileSdk {
        version = release(37) {
            minorApiLevel = 1
        }
    }

    defaultConfig {
        minSdk = 24
    }

    // Built-in Kotlin takes its jvmTarget from targetCompatibility, so this sets Java and Kotlin.
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    publishing {
        singleVariant("release") {
            withSourcesJar()
        }
    }
}

dependencies {
    api(platform(libs.compose.bom))
    api(libs.compose.runtime)
    api(libs.compose.ui)
    api(libs.compose.animation.core)
}

afterEvaluate {
    publishing {
        publications {
            // URL, licence, developers and SCM come from the root build.gradle.kts.
            register<MavenPublication>("release") {
                from(components["release"])
                artifactId = "und-ui-tokens"
                pom {
                    name.set("UND UI tokens (Kotlin)")
                    description.set("Generated UND design tokens for Jetpack Compose.")
                }
            }
        }
    }
}
