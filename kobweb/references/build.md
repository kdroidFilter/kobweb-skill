# Build, export, Markdown, workers

## Project

`com.varabyte.kobweb.application` on the site's module, with `configAsKobwebApplication()` in `kotlin { }`; `com.varabyte.kobweb.library` on a module that shares pages, layouts or styles; the Compose compiler plugin on both. Kobweb, Kotlin and Compose versions go together: see `COMPATIBILITY.md` in Kobweb's repository. Since 0.24: `androidx.compose.runtime:runtime` and `org.jetbrains.compose.html:html-core`.

`src/jsMain/kotlin/…`: `pages`, `components/layouts`, `components/sections`, `components/widgets`. Kobweb writes `index.html` and `main` itself: the project has neither.

Run: `kobweb run`, or `./gradlew kobwebStart -t` and `kobwebStop`.

## conf.yaml

`.kobweb/conf.yaml` holds what the server needs: `site.title`, `site.basePath`, the port, the files. The scripts are in `build/kobweb/bundle/dev/<name>.js` and `prod/<name>.js`, whatever the bundler; a `build/kotlin-webpack/…` path is the older form. When a path is wrong, the build fails and prints the exact value: copy it.

## The page's `<head>`

```kotlin
kobweb {
    app {
        globals.put("version", version.toString())          // AppGlobals.getValue("version") in the site
        index {
            description.set("…")
            lang.set("fr")
            faviconPath.set("/favicon.svg")
            head.add {
                link(rel = "stylesheet", href = basePath.prependTo("/fonts/faces.css"))
            }
            interceptUrls { enableSelfHosting() }            // CDN files copied in the site
        }
    }
}
```

`head` uses kotlinx.html (`import kotlinx.html.link`). Paths there don't know the base path: hence `basePath.prependTo`.

- **Public files**: `src/jsMain/resources/public/logo.png` → `/logo.png`.
- **Fonts**: `@font-face` in a CSS file of `public`, linked as above, not in `@InitSilk` (Firefox ignores it there). Relative URLs in that file survive a base path.
- **Base path** (GitHub Pages, a subfolder): `site.basePath: "myproject"`. `Link` and Silk's `Image` follow it.
- **Generated code or files**: a task with its own output folder, given to `kotlin.srcDir(task)` or `resources.srcDir(task)` in `jsMain`; a served file goes under `public/` in it.

## Export

```bash
./gradlew kobwebExport -PkobwebReuseServer=false -PkobwebEnv=DEV -PkobwebRunLayout=FULLSTACK -PkobwebBuildTarget=RELEASE -PkobwebExportLayout=STATIC
```

This is `kobweb export --layout static`; the result is in `.kobweb/site`. Check it with `kobweb run --env prod --layout static`.

- It needs a browser: downloaded, or a local one through `KOBWEB_EXPORT_BROWSER_PATH`. In CI, cache `~/.cache/ms-playwright` under the key `kobwebBrowserCacheId` prints.
- Dynamic routes are skipped: `kobweb.app.export { addExtraRoute("/posts/0", exportPath = "posts/index.html") }`, and the host sends unknown addresses to a page of the site.
- Read its log: a page whose script throws prints `Route "…" crashed mid-export`, while the build still says successful. A usual cause is an address of `kobweb.app.index` whose file is missing from `resources/public`: the server answers it with an HTML page, which the browser runs as a script.
- Run through Gradle, the export leaves its server on, and the next one fails with "already running": end with `./gradlew kobwebStop`.
- `export.filter` limits the pages, `KOBWEB_EXPORT_NUM_THREADS` the browsers at once, `export { enableTraces() }` shows why a page is slow.

## Bundlers

Webpack by default. Faster: apply `com.varabyte.kobwebx.bundlers.esbuild` (or `.rolldown`) *after* the application plugin. One per mode: `kobweb.app.bundlers { dev = EsbuildBundlers.dev; prod = WebpackBundlers.prod }`. A bundler of your own writes one self-contained script at the path Kobweb gives, with its source map; the Rolldown plugin's source is the model.

## Markdown

Plugin `com.varabyte.kobwebx.markdown` and dependency `kobwebx-markdown`. `src/jsMain/resources/markdown/docs/Intro.md` → the page `/docs/intro`.

- Front matter: `layout: .components.layouts.DocsLayout` (empty: no layout), `routeOverride`, `imports`, and your own keys, read with `ctx.markdown!!.frontMatter.getValue("author").single()`.
- Composables: `{{{ .components.widgets.Counter }}}` as a block, `${.components.widgets.Badge}` in a sentence, without spaces in the braces.
- Callouts: `> [!NOTE "Title"]`, also `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`, `QUESTION`, `QUOTE`.
- Build script, `kobweb.markdown { }`: `defaultLayout.set(".components.layouts.…")`, `imports.add(".components.widgets.*")`, `process.set { entries -> generateMarkdown("blog/index.md", …) }` for a listing page, `addSource(dir, ".components.sections.x")` for sections that aren't pages.

## Web workers

For long work without the DOM. One worker per module: plugin `com.varabyte.kobweb.worker`, `configAsKobwebWorker("primes-worker")`, dependency `kobweb-worker`; the site only depends on the module. Each one ships its own Kotlin runtime (about 60 KB compressed): for short work, a coroutine is enough.

```kotlin
internal class PrimesWorkerFactory : WorkerFactory<PrimesInput, PrimesOutput> {
    override fun createStrategy(postOutput: OutputDispatcher<PrimesOutput>) =
        WorkerStrategy<PrimesInput> { input -> postOutput(PrimesOutput(input.max, primes(input.max))) }

    override fun createIOSerializer() = Json.createIOSerializer<PrimesInput, PrimesOutput>()
}
```

- The class's name ends in `WorkerFactory`; the build generates `PrimesWorker` from it, for the site: `val worker = rememberWorker { PrimesWorker { output -> … } }`, `worker.postInput(PrimesInput(1000))`. `rememberWorker` ends it with the composable, plain `remember` doesn't.
- In the worker, `self` replaces `window`.
- Repeat in the output what identifies the request: answers come back asynchronously.
- `Json.createIOSerializer` is in `kobwebx-serialization-kotlinx`. Large binary data goes in `Attachments { add("pixels", array) }`, transferred, not copied.
