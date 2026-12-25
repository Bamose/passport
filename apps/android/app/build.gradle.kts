import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.compose)
}

val signing = Properties().apply {
    rootProject.file("keystore.properties").takeIf { it.exists() }?.inputStream()?.use(::load)
}

android {
    namespace = "et.passguard.officer"
    compileSdk = 36

    defaultConfig {
        applicationId = "et.passguard.officer"
        minSdk = 29
        targetSdk = 36
        versionCode = 1
        versionName = "0.1.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        buildConfigField(
            "String",
            "DEFAULT_API_URL",
            "\"${providers.gradleProperty("passguardApiUrl").getOrElse("https://api.passguard.mela-create.com")}\"",
        )
    }

    signingConfigs {
        if (signing.isNotEmpty()) {
            create("release") {
                storeFile = rootProject.file(signing.getProperty("storeFile"))
                storePassword = signing.getProperty("storePassword")
                keyAlias = signing.getProperty("keyAlias")
                keyPassword = signing.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        debug {
            ndk { abiFilters += listOf("arm64-v8a", "x86_64") }
        }
        release {
            ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a") }
            signingConfig = signingConfigs.findByName("release")
        }
    }

    buildFeatures {
        buildConfig = true
        compose = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    packaging {
        resources {
            excludes += listOf(
                "META-INF/versions/**",
                "META-INF/LICENSE*",
                "META-INF/NOTICE*",
                "META-INF/DEPENDENCIES",
            )
        }
    }

    androidResources { noCompress += "onnx" }

    testOptions { unitTests.isReturnDefaultValues = true }
}

val checkModels by tasks.registering {
    val models = layout.projectDirectory.dir("src/main/assets/models").asFile
    doLast {
        check(models.resolve("sface.onnx").exists()) {
            "Face models are missing. Run apps/android/scripts/fetch-models.sh first."
        }
    }
}

tasks.named("preBuild") { dependsOn(checkModels) }

dependencies {
    implementation(platform(libs.compose.bom))
    implementation(libs.compose.ui)
    implementation(libs.compose.foundation)
    implementation(libs.compose.material3)
    implementation(libs.activity.compose)
    implementation(libs.camera.camera2)
    implementation(libs.camera.lifecycle)
    implementation(libs.camera.view)
    implementation(libs.coroutines.android)
    implementation(libs.mlkit.text)
    implementation(libs.mlkit.face)
    implementation(libs.onnxruntime)
    implementation(libs.jmrtd)
    implementation(libs.scuba.android)
    implementation(libs.bouncycastle.pkix)
    implementation(libs.jp2k)
    testImplementation(libs.junit)
    testImplementation(libs.json)
    androidTestImplementation(libs.androidx.test.runner)
    androidTestImplementation(libs.androidx.test.junit)
}
