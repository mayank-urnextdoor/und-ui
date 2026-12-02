import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.jvm.tasks.Jar
import org.gradle.plugins.signing.SigningExtension

plugins {
    alias(libs.plugins.android.library) apply false
    // AGP 9 compiles Kotlin itself (built-in Kotlin), so there is no org.jetbrains.kotlin.android
    // plugin. Declaring the Compose compiler plugin here also aligns the Kotlin Gradle plugin AGP
    // uses to the catalog's kotlin version instead of AGP's bundled default.
    alias(libs.plugins.kotlin.compose) apply false
}

// Publishing shared by und-ui-tokens and und-ui-compose. Each module only sets its POM name and
// description. Channels:
// - JitPack: jitpack.yml at the repository root runs publishToMavenLocal with -Pgroup/-Pversion.
// - Maven Central: .github/workflows/release-native.yml runs publishAllPublicationsToCentralBundleRepository
//   with the signing key in the environment, zips build/central-bundle and uploads it to the
//   Central Portal.
// Coordinates come from gradle.properties (group, version).
subprojects {
    pluginManager.withPlugin("maven-publish") {
        // Maven Central requires a javadoc jar next to every jar or aar. A placeholder that holds
        // the README is allowed, and avoids running Dokka over Kotlin sources.
        val placeholderJavadocJar = tasks.register<Jar>("placeholderJavadocJar") {
            archiveClassifier.set("javadoc")
            from(rootProject.file("README.md"))
        }

        extensions.configure<PublishingExtension> {
            publications.withType<MavenPublication>().configureEach {
                artifact(placeholderJavadocJar)
                pom {
                    url.set("https://github.com/mayank-urnextdoor/und-ui")
                    inceptionYear.set("2026")
                    licenses {
                        license {
                            name.set("MIT License")
                            url.set("https://opensource.org/license/mit")
                            distribution.set("repo")
                        }
                    }
                    developers {
                        developer {
                            id.set("mayank-urnextdoor")
                            name.set("Mayank")
                            email.set("172920539+mayank-urnextdoor@users.noreply.github.com")
                            url.set("https://github.com/mayank-urnextdoor")
                        }
                    }
                    scm {
                        url.set("https://github.com/mayank-urnextdoor/und-ui/tree/main/native/compose")
                        connection.set("scm:git:https://github.com/mayank-urnextdoor/und-ui.git")
                        developerConnection.set("scm:git:ssh://git@github.com/mayank-urnextdoor/und-ui.git")
                    }
                    issueManagement {
                        system.set("GitHub Issues")
                        url.set("https://github.com/mayank-urnextdoor/und-ui/issues")
                    }
                }
            }
            repositories {
                // A local Maven layout that release-native.yml zips into a Central Portal bundle.
                maven {
                    name = "centralBundle"
                    url = uri(rootProject.layout.buildDirectory.dir("central-bundle"))
                }
            }
        }
    }

    // Signing reads an ASCII-armoured private key and its passphrase from the environment
    // (SIGNING_KEY, SIGNING_PASSWORD). They exist only in the Maven Central release job; without
    // them nothing is signed, so local builds, CI and JitPack work unchanged.
    pluginManager.withPlugin("signing") {
        val signingKey = providers.environmentVariable("SIGNING_KEY").orNull
        if (!signingKey.isNullOrBlank()) {
            val signingPassword = providers.environmentVariable("SIGNING_PASSWORD").orNull
            extensions.configure<SigningExtension> {
                useInMemoryPgpKeys(signingKey, signingPassword)
                this@subprojects.extensions.getByType<PublishingExtension>().publications
                    .withType<MavenPublication>()
                    .configureEach { sign(this) }
            }
        }
    }
}
