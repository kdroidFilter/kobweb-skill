# What goes in common code

The question for each file: *would the site write this again?* If so, it moves, now, even when it lives in a file of UI.

| Moves to the module without UI | Stays with the Compose UI |
|---|---|
| models, repositories, network, storage | composables, modifiers, themes |
| **view models** and their states | `LazyListState`, `ScrollState`, `Painter`, `ImageVector` |
| the route classes (`@Serializable`) | `NavHost`, `NavDisplay` |
| the dependency graph's common bindings | what each app binds: its engine, its storage, its texts |
| formats of dates, numbers, durations; search and its highlights (`List<IntRange>`) | `AnnotatedString` built from them |
| enums and data classes declared beside a composable | the composable |
| the rules hidden in a composable: which day is selected for a first visible item, when a button shows, what a tap on a map hits, zoom limits | the reading of the state they take |
| the scene of a `Canvas`: positions, speeds, one step of the simulation | the drawing of that scene |

The last two rows are the ones forgotten. Such a rule becomes a pure function of plain values (`fun buttonState(first: Int, offset: Int, last: Int)`), which the Compose app calls with its `LazyListState`, and the site with what it reads from the DOM.

## Cutting

1. New module, the same targets as the app plus `js { browser() }`. Without Android code of its own, a plain `jvm()` serves Android, TV and desktop. `compose.runtime` is allowed (`mutableStateOf`, `StateFlow.collectAsState`); it draws nothing.
2. Move the files without changing their packages: the UI module keeps its imports.
3. Break what holds them to the UI with a port, an interface the module declares and each app implements:
   - texts of `components-resources` used by a view model → `interface SomethingTexts { suspend fun reminder(): String }`;
   - files read with `Res.readBytes` → a function or an interface given to the class;
   - a model that holds a `Color` → a `Long` 0xAARRGGBB; a `DrawableResource` → the file's name, which the Compose UI turns back with `Res.allDrawableResources[name]` (the generated name: `-` becomes `_`, and a first digit takes a `_` before it).
4. `expect` and its `actual`s move together, for every target. The `actual` of `wasmJs` usually serves `js` from an intermediate `webMain`, with `@OptIn(ExperimentalWasmJsInterop::class)`.
5. Compile every target, then run the tests, then look at the original.

`components-resources` and `foundation` depend on Skiko: one of them in the dependencies adds megabytes to the site. Check with `./gradlew :<module>:dependencies --configuration jsRuntimeClasspath`.

## What breaks

- `internal` things used across the new border become `public`.
- A smart cast on a property of another module does not compile: read it into a `val` first.
- Dependency injection: the graph's interface with the common bindings moves; each app has its own graph extending it.
- A library without a `js` target: look for its core without UI (many publish one), or put it behind a port.
- `kotlinx-datetime` in the browser needs `@js-joda/timezone` for named time zones. A private top-level `val` that only loads it is removed from the production script: annotate it with `@EagerInitialization`. The file with ten years of rules is a tenth of the size of the full one.
- `ByteArray`, `Long` and dates are slower in JS than in Wasm: what computed over a whole data set at start is worth measuring.
