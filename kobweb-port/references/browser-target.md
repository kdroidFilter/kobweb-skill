# The common code learns the browser

`MIGRATE/references/shared-code.md` says what is shared and how to cut it from the UI. Here, what stands in the way of a `js` target nobody asked for before.

## The order

1. Build and test the app as it is, for all its platforms. Write down the failures that were there before you.
   **An old project** moves first: the APIs of the `kobweb` skill need a recent Kobweb, which sets Kotlin, which sets Compose, AGP and Gradle. In [COMPATIBILITY.md](https://github.com/varabyte/kobweb/blob/main/COMPATIBILITY.md), the lowest row that has them moves the app the least. Versions first, all platforms green, the app looked at again, a commit; the js target after. From an app of 2023, it can cost more than the port: Gradle and AGP, the Compose compiler as a plugin, Material and icons versioned apart, Ktor 3, Koin 4, `@Parcelize` in common code, the default hierarchy template (`applyDefaultHierarchyTemplate` against hand-made source sets).
2. The target from the bottom up: domain, then data, then view models. One module compiled before the next.
3. **The source sets.** What needs files, a native database or an installer goes to an intermediate set of every platform but the browser (`localMain`), `git mv`, packages unchanged. The browser's own implementations are in `jsMain`.
4. The view models: compute by script the files each one reaches, then move that closure to a module without UI. `internal` becomes public; the packages stay.
5. Their texts: `getString(Res.string.x)` of a view model → a generated key (`Texts.x`) and a port, `TextSource`, that the app implements with its resources and the site with its JSON ([design.md](design.md)). A string resource is thousands of names: generate the keys.

   No `strings.xml`, the texts are in the composables: an `object Texts` in the common code.

A module without UI may keep `@Stable`, `@Immutable`, `mutableStateOf`: `compose.runtime` and the Compose compiler plugin, nothing else. The proof: `./gradlew :<module>:dependencies --configuration jsRuntimeClasspath | grep -E 'compose.(ui|foundation)|components-resources'` prints nothing.

## Libraries

Look in the `.module` file on Maven Central for a variant with `"org.jetbrains.kotlin.platform.type": "js"`, at the version used, then at the latest. Without one:

| Library | In the browser |
|---|---|
| Room | `room-common` has js: entities and DAO interfaces stay common, the `@Database` goes to `localMain`, the browser implements the DAOs on IndexedDB or `localStorage` |
| DataStore | the core has js from 1.3: implement `DataStore<Preferences>` on `localStorage`, the repositories stay as they are |
| SQLDelight | a few small tables: an interface over the DAO, SQL on the devices, `localStorage` in the browser. More: its web worker driver, whose `generateAsync` makes every query of every platform suspend |
| Ktor | `ktor-client-js`; engine, proxies and certificates are the platforms' |
| Coil, Lottie, Markdown renderers | drawing: the site has `<img>`, its own. Keep their parser if it has one apart |
| WorkManager, Shizuku, notifications | behind their port, absent |

Useful without any UI: `org.jetbrains:markdown`, `dev.snipme:highlights`, `com.materialkolor:material-color-utilities`, `okio`, `kotlinx-io`, `kotlinx-datetime`.

## What the JVM allowed

| JVM | Common |
|---|---|
| `Dispatchers.IO` | `expect val ioDispatcher` (`Dispatchers.Default` in js) |
| `System.currentTimeMillis()` | `Clock.System.now().toEpochMilliseconds()` |
| `java.io.IOException` | `kotlinx.io.IOException` (an alias on the JVM) |
| `@Volatile` | `kotlin.concurrent.Volatile` |
| `AtomicBoolean`, `ConcurrentHashMap` | a `MutableStateFlow`, a plain map with a `Mutex` |
| `runBlocking` | a suspend function; if really none, `expect`, which fails in js |
| `MessageDigest`, `Base64` | okio, `kotlin.io.encoding.Base64` |
| `SecureRandom`, `UUID` | `Uuid.random()` |
| `URLEncoder` | Ktor's `encodeURLParameter` |
| `"%.1f".format(x)` | `expect fun formatDecimal`; `"%02d"` → `padStart(2, '0')` |
| `TimeoutException` | a class of your own |
| `map.putIfAbsent`, an access-ordered `LinkedHashMap` | `getOrPut`; remove and put back |
| `error.localizedMessage` | `message` |
| `java.io.File` in a view model | a port |

## What compiles, then fails in the browser

- **Regular expressions.** Kotlin/JS builds them with the flag `u`: a lone `]` or `}`, `\!`, `\-` outside brackets and `(?i)` throw, when first used. Write `\]`, `RegexOption.IGNORE_CASE`, `[\s\S]` for `DOT_MATCHES_ALL`. `node scripts/regexes.mjs MODULE…` finds them all. An exception there is often caught as "failed to load".
- **A failed request throws a `kotlin.Error`** in Ktor's JS engine, neither `IOException` nor `Exception`: no `catch` of the common code sees it, and the screen loads for ever. In the browser's client, once: `HttpResponseValidator { handleResponseExceptionWithRequest { cause, _ -> if (cause is Error) throw IOException(cause.message, cause) } }`. Then look for the `HttpClient { }` made elsewhere, and open every screen without network.
- `Float` prints its digits as a `Double`: `69 / 10f` is `6.900000095367432`. Compute in integers, or format.
- An order nobody wrote: rows came sorted by SQLite's index. Write the sort.
- A DAO or a database in a constructor: the graph builds in the app, and fails in the browser at the first screen that needs it. Depend on the repository's interface.
- A top-level `val` runs when its file is first used, not at start.
- An `as` on an `external` type is not checked; `Long` and `Char` are objects: never through `dynamic`.
- `toSortedMap(comparator)`, `TreeMap`: two keys the comparator calls equal are one. Tidying such code while moving it changes it.
- `Dispatchers.Default` is the page's thread: a parser that took 50 ms aside now freezes the page.
- One tab was one app. Two tabs of the site share the storage: read it again when it changes (`storage` event), or accept that the last one wins and say so.

## The screens' own rules

A composable of the app knows things: which file is offered first, what a badge says, when a banner shows, the order of a menu. In the UI modules, look for `when`, `if`, `remember {`, `derivedStateOf`, `const val`, numbers compared with a width or a value, durations, colors chosen by a value, and the classes that say where a click goes (`Output`, routes): each is either drawing or a rule. Move the rules, make the composable call them, and let the app's build prove it.
