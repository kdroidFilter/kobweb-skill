plugins { kotlin("multiplatform") version "2.5.0" }

kotlin {
    js {
        nodejs()
        useCommonJs()
        binaries.executable()
        compilerOptions { freeCompilerArgs.add("-Xir-per-module=false") }
    }
}
