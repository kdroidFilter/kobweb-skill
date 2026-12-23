# The app without a window

[`scripts/reference/ReferenceServer.kt`](../scripts/reference/ReferenceServer.kt) draws the app's root composable off screen, on the JVM, and obeys `compare.mjs --url compose://localhost:PORT`: same scenario, same clicks by text, same frozen clock as the site. No emulator, no recording, no permission of the system.

It needs the UI to compile for the JVM. An app for Android or iOS only: add a `jvm()` target to its UI modules in the reference's copy, with stubs for what the platform does. Too tied to Android for that: take the pictures from an emulator (`adb exec-out screencap -p`), one per state, and compare by eye; the movements then rest on the sources alone.

## Setting it up

In a copy of the original, on a branch of its own:

1. Put the files of `scripts/reference/` in the JVM test sources of the module that holds `App()`, with `org.jetbrains.compose.ui:ui-test` at the version of Compose (written for 1.12). For an old one (1.5): `ui-test-junit4`, `runSkikoComposeUiTest` without the `.v2` package nor `testTimeout`, and a `KeyEvent` made from an AWT event.
2. The recorded answers go under **every** HTTP client, the image loader's too (it often makes one of its own): `Replay.kt` is an OkHttp interceptor, `ReplayMock.kt` an engine for any other Ktor client; keep one of the two. Their folder has compare.mjs's format: both sides read the same answers.
3. Write `main`: a clean state at each opening, then the wanted theme, then the app.

```kotlin
fun main(args: Array<String>) {
    Locale.setDefault(Locale.US)
    val homes = File(System.getProperty("user.home"))
    var opened = 0
    ReferenceServer(args[0].toInt()) { opening ->
        stopKoin()
        System.setProperty("user.home", File(homes, "${opened++}").apply { mkdirs() }.path)
        initKoin()
        runBlocking { GlobalContext.get().get<SettingsRepository>().setDark(opening.dark) }
        return@ReferenceServer { App(deepLink = opening.address.ifEmpty { null }) }
    }.run()
}
```

4. A `JavaExec` task runs it:

```kotlin
tasks.register<JavaExec>("reference") {
    val tests = kotlin.jvm().compilations["test"]
    dependsOn(tests.compileTaskProvider, "jvmProcessResources")
    classpath(tests.output.allOutputs, tests.runtimeDependencyFiles)
    mainClass = "reference.MainKt"
    val port = providers.gradleProperty("port").getOrElse("8501")
    args(port)
    systemProperty("user.home", layout.buildDirectory.dir("reference-home-$port").get().asFile.path)
    systemProperty("reference.platform", providers.gradleProperty("platform").getOrElse("desktop"))
    systemProperty("replay.dir", rootDir.resolve("../fixtures").path)
}
```

- **Its own storage, always.** The user of the machine may use this app: a home of its own, `java.io.tmpdir` or another path if the app doesn't read `user.home` (it must exist before the JVM starts), and no system keychain. Check that the real folder doesn't change.
- **The phone's look**: a second server, with the function that names the platform answering Android, `touch: true` and a phone's size in the variant's `opening`. What Android alone draws (`androidMain`) isn't there: read it in the sources.
- The home of a restarted app is empty: what the inventory wants filled (favorites, history) is written by `start`, from the `opening`.
- What a library keeps for the whole process (Decompose's `setMainThreadId`) is set once, outside `start`.
- An app that follows the system's theme: provide `LocalSystemTheme` from `opening.dark`.
- **Chance**: a color or a width drawn at random differs at each run. `Random(0)` in the reference's copy, `open(address, { script: 'Math.random = () => 0' })` on the site: Kotlin/JS seeds `Random.Default` from it, and both sides draw the same series.
- **States of the network** (loading for ever, an error, a list already filled): `open(address, { opening: { api: 'silent' } })` tells the reference, a `script` that replaces `fetch` tells the site.
- An old project's `jvmToolchain(11)` stops the build where that JDK is missing: raise it in the copy.
- `compare.mjs` drives one state at a time in a reference: two runs at once wait for each other. One reference per run, each on its port.

## The variants

One scenario for both. The site's variants need what the reference gets from `opening`:

```js
phone: {
    width: 390, height: 844, dark: false, opening: { touch: true },
    urls: { before: 'compose://localhost:8502' },
    storage: { theme: 'LIGHT' },               // what the browser finds in localStorage
    userAgent: '… Android 16; Pixel 9 …', platform: 'Linux armv81',
    userAgentMetadata: { platform: 'Android', platformVersion: '16', architecture: 'arm', bitness: '64', model: 'Pixel 9', mobile: true },
},
```

The last three matter when the app chooses by device (a file, a text). `navigator.userAgentData` answers from the metadata alone.

## The loop

For each screen:

1. `shot('x')` and `layout('x')` in the same state, on both sides.
2. `compare.mjs layout shots/before shots/after`: the texts that moved, in pixels. The first one that moved names the culprit; the rest follow it. Repeat until under 2 px.
3. `diff`, then the pictures side by side, for what is not text: colors, borders, icons, patterns.
4. Scrolled parts with `bring('a title', 120)`: the wheel never goes as far on both sides.

## What the reference does that a device doesn't

- Input and effects run on Swing's main thread (`onMain`), as navigation asks: *must be called on the main thread* says that something of yours bypassed it.
- A finger moves 18 dp before a list takes it.
- A mouse doesn't drag a row of cards; a finger off screen may not focus a field: use Tab.
- A click by the harness can leave the focus ring of the keyboard, and a phone's picture can show a hover: neither is to be drawn.
- `App()` reads the time: relative dates ("3 h ago") move between two runs. Take both sides close together, or give both a fixed clock.
- A splash, a consent or a "what's new" sheet hides the first screen of a new home: dismiss it in `start`, and compare it once for itself.
