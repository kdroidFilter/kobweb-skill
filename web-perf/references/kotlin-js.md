# Kotlin/JS and Compose HTML

## Compiler

- **`Long` as `BigInt`**: `target = "es2020"` and `-Xes-long-as-bigint`. Emulated `Long`s make date and calendar computations several times slower.
- Bundler: esbuild in development (half the script; most of a reload is Gradle and Kotlin anyway). In production, Rolldown takes the ES modules Kotlin makes and cuts them in parts.
- A direct `eval` (kotlinx-io's `eval('require')`) keeps every name of the script unminified: replace it with `(0, eval)`.
- In production, `Error.captureStackTrace = function () {}`: each `Flow.first()` and each effect left throws an exception, and stacks of minified names serve nobody.
- `main` in its own task: `setTimeout(mainWrapper, 0)`.
- Heavy libraries for one use: an HTML parser → `DOMParser`; `@js-joda/timezone` → its build limited to recent years, as it parses all its zones at start. `Invalid zone ID` in production only: dead code elimination dropped that data, reference it from the app.
- An incremental cache that breaks (`IncrementalJsCache`): `-Pkotlin.incremental.js=false`.

## One thread

`Dispatchers.Default` is the page's thread. `withContext(Default)` moves nothing away.

```kotlin
/** What follows runs in a task of its own. A timer: `yield` runs up to 16 coroutines in one task. */
suspend fun ownTask() = delay(1.milliseconds)

/** Cuts a long loop into tasks of 8 ms. */
class TaskPace {
    private var started = TimeSource.Monotonic.markNow()

    suspend fun pause() {
        if (started.elapsedNow() < 8.milliseconds) return
        ownTask()
        started = TimeSource.Monotonic.markNow()
    }
}
```

In code shared with other platforms, make `ownTask` an `expect` that does nothing where there are real threads.

## Compose HTML

```kotlin
/** Resumes on the browser's next frame. */
suspend fun nextFrame(): Double =
    suspendCancellableCoroutine { continuation -> window.requestAnimationFrame { continuation.resume(it) } }

/** Draws [content] some frames after its place, so that a page's heavy parts share no task. */
@Composable
fun AfterFrames(frames: Int, content: @Composable () -> Unit) {
    var drawn by remember { mutableStateOf(frames <= 0) }
    if (drawn) {
        content()
    } else {
        LaunchedEffect(Unit) {
            repeat(frames) { nextFrame() }
            drawn = true
        }
    }
}
```

- **Nothing is lazy**: a `forEach` over thousands of rows makes them all. Grow the list as it scrolls.
- **A row takes only what it draws**, never the screen's whole state. Remember the lambdas and objects given to rows.
- **A static `CompositionLocal` is given a remembered value**: a new object redraws everything under it.
- Per-frame values (drag, scroll) go straight to the element through `ref`, not through a state.
- A size is read a frame later or from an observer, never while composing.
- Recomposition runs on `requestAnimationFrame`: in a hidden tab nothing updates.
- Kobweb: depend on `silk-foundation` alone when Silk's widgets aren't used, as they register their styles at every start.
