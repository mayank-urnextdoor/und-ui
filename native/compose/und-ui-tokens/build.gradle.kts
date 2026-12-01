import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.android)
    `maven-publish`
    signing
}

android {
    namespace = "dev.undui.tokens"
    compileSdk = 36

    defaultConfig {
        minSdk = 24
    }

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

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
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
