# Server and network

Choose a static site unless a secret key, a private service or a link between visitors needs a server. A full-stack site: `configAsKobwebApplication(includeServer = true)`, `jvmMain` with `compileOnly` of `com.varabyte.kobweb:kobweb-api`, and `server.files.dev.api: "build/libs/<name>.jar"` in `conf.yaml`: the exact file `jvmJar` writes. With a wrong name the build passes and every route answers 404; only `.kobweb/server/logs` says why.

## API routes

Under the `api` package of `jvmMain`; the route follows the file, like a page's (`api/articles/Article.kt` with `@Api("{}")` → `/api/articles/{article}`).

```kotlin
@Api
suspend fun echo(ctx: ApiContext) {
    if (ctx.req.method != HttpMethod.POST) {
        ctx.res.status = 405
        return
    }
    val request = try {
        ctx.req.body?.decode<EchoRequest>()
    } catch (_: SerializationException) {                    // else malformed JSON is a 500
        null
    } ?: return                                              // neither status nor body: 400
    ctx.res.body = bodyOf(EchoResponse(request.text))        // sets the status to 200
}
```

- A route that sets neither `status` nor `body` answers 400; a `body` alone, 200. 404 is for an address without a route: set it yourself for a missing item. Redirect: `ctx.res.setAsRedirect(path)`.
- Services are created in `@InitApi fun init(ctx: InitApiContext)` with `ctx.data.add<Database>(db)`, and read in a route with `ctx.data.getValue<Database>()`. It runs again at each live reload.
- Something for all routes (headers, auth): the one `@ApiInterceptor suspend fun f(ctx: ApiInterceptorContext): Response`, which calls `ctx.dispatcher.dispatch()`. It sees neither pages, files nor streams.
- A value from the build: `kobweb.app.server.systemProperties.put("db.type", …)`, read with `System.getProperty`.

## From the client

Requests and responses are `@Serializable` classes of `commonMain`; add `com.varabyte.kobwebx:kobwebx-serialization-kotlinx` there and apply the serialization plugin.

```kotlin
val response = window.api.post("echo", EchoRequest("hi")).bodyAs<EchoResponse>()
```

- Imports: `com.varabyte.kobweb.api.api` (`browser.api` is deprecated), `com.varabyte.kobweb.api.post`, `com.varabyte.kobweb.browser.http.bodyAs`. The versions with the response as a type parameter (`post<A, B>`), `readBody`, `setBody`, `getBytes` are the older API, deprecated or gone, though the docs still show some.
- `window.api` adds `/api/`; another address: `window.http.get(url)`.
- They throw on a network or HTTP error; `tryPost`, `tryGet` return null instead. Read the answer in their block, so that a bad body gives null too: `window.api.tryPost("echo", request) { bodyAs<EchoResponse>() }`.
- Call them from `rememberCoroutineScope().launch { }` in an event, or a `LaunchedEffect`.

## Streams

For events the server pushes (chat, live updates); routes for everything else. `api/Chat.kt`: `val chat = ApiStream { ctx -> ctx.stream.broadcast(ctx.text) }`, public, without annotation. Client: `val stream = rememberApiStream("chat") { ctx -> ctx.text }`, `stream.send(…)`. A broadcast only reaches the clients of the same server process.

## The rest

- Another origin calling the server: `server.cors.hosts` in `conf.yaml` (`name`, `schemes`, `subdomains`).
- Ktor itself: a `KobwebServerPlugin` in its own JVM module, listed in `META-INF/services`, added by a top-level `dependencies { kobwebServerPlugin(project(":x")) }`. It needs a server restart.
- An existing backend: export the static site and serve `.kobweb/site`, with `/about` answered by `about.html`; no API routes, streams or live reload then.
- In production, set `server.logging.clearLogsOnStart: false`.
