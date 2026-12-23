# Pages, layouts, navigation

## Routes

A `@Page @Composable` function lives under the `pages` package. Its URL comes from the **package and the file's name**, not the function's: `pages/admin/AboutUs.kt` → `/admin/about-us`, `Index.kt` → the folder itself.

| Annotation in `pages/posts/Post.kt` | Route |
|---|---|
| `@Page` | `/posts/post` |
| `@Page("other")` | `/posts/other` |
| `@Page("/other")` | `/other` |
| `@Page("{}")`, same as `"{post}"` | `/posts/{post}` |
| `@Page("{post?}")` | also `/posts/`, the value then empty |
| `@Page("{...path}")`, `"{...path?}"` | the rest of the URL; only at its end |

A dynamic folder: `@file:PackageMapping("{user}")` in a file of the package. A static route beats a dynamic one beside it.

```kotlin
@Page("{}")
@Composable
fun PostPage(ctx: PageContext) {
    val id = ctx.route.params.getValue("post")     // dynamic parts and query, the dynamic ones first
    val tab = ctx.route.queryParams["tab"]
}
```

A parameter comes from the visitor: parse it without throwing. Going from `/posts/1` to `/posts/2` keeps the same composition: pass the id as a key to `remember` and `LaunchedEffect`. Deeper composables get the context with `rememberPageContext()`.

## Links

- A link is a `Link("/about", "About")` (Silk) or `Anchor`: a real `<a href>` that goes through the router, knows the base path, opens other sites in a new tab. Compose HTML's `A` reloads the site.
- `ctx.router.navigateTo("/x")` is for what isn't a link (after a form). For transient state in the URL (a filter): `updateHistoryMode = UpdateHistoryMode.REPLACE`.
- A path given to anything else (`Img`, `Video`, `fetch`): `BasePath.prependTo("/logo.png")`. Silk's `Image` does it.

## The four levels

`@App` (one per site) → `@Layout` → child layout → `@Page`.

- **`@App`** wraps every page and calls `SilkApp { }` (or `KobwebApp`): full-screen `Surface`.
- **`@Layout`** holds what several pages share. It stays composed from page to page, so its `remember` survives: that is why it is preferred to a `PageLayout { }` called inside each page. Reset something per page with the key `ctx.route.path`.
- `@InitSilk` (styles) and `@InitKobweb` (router) functions run once at startup, in no particular order.

```kotlin
@Layout
@Composable
fun PageLayout(ctx: PageContext, content: @Composable () -> Unit) { … }

@Page
@Layout(".components.layouts.PageLayout")   // the leading dot stands for the project's group
@Composable
fun HomePage() { … }
```

`@file:Layout(".components.layouts.PageLayout")` in a file of `pages` applies it to the whole package and below; `@NoLayout` opts a page out. A layout has a parent by naming it the same way.

### From page to layout

A layout only takes the context and the content. A page talks to it through data set *before* rendering, in `@InitRoute` (one per file, in the file of its page or layout):

```kotlin
class PageLayoutData(val title: String)

@InitRoute
fun initHomePage(ctx: InitRouteContext) {
    ctx.data.add(PageLayoutData("Home"))
}

// in the layout's file: the default, as inits run page first, then up its layouts
@InitRoute
fun initPageLayout(ctx: InitRouteContext) {
    ctx.data.addIfAbsent { PageLayoutData("(Missing title)") }
}
// in the layout
val title = ctx.data.getValue<PageLayoutData>().title
```

The data is read-only while rendering and emptied at each navigation. A callback from the layout to the page goes the same way, over a private top-level `mutableStateOf`.

### From layout to page

A receiver on the content: `content: @Composable PageLayoutScope.() -> Unit`, and the page is `fun PageLayoutScope.HomePage()`. A page that doesn't need it leaves the receiver out.

## Title and metadata

What every page shares goes in the build script (see build.md). Per page, in the layout, from the page's data:

```kotlin
LaunchedEffect(title) { document.title = title }
```

Same for `meta[name='description']`: query it in `document.head`, create it when missing. The export keeps what this sets.

## Error page, redirects

In an `@InitKobweb` function: `ctx.router.setErrorPage(layoutId = "com.mysite.components.layouts.PageLayout", initRouteMethod = { it.data.add(…) }) { … }`. The layout's name is complete here: no leading dot. A moved page: `server.redirects` in `conf.yaml` (`from`, a regex, `to`), and also in the settings of a static host, which doesn't read that file.

## State that survives

Reload and later visits: `localStorage`; the tab only: `sessionStorage`. Always through a typed key: `IntStorageKey("brightness", defaultValue = 100)`, `Tab.entries.createStorageKey("tab")` for an enum, or a subclass of `StorageKey<T>` whose `convertFromString` returns null on bad text.

## During the export

A headless browser renders each page once and its HTML is saved at the `load` event, without waiting for data asked by the page: the `kobweb-perf` skill, `references/kobweb.md`, shows how to have it in the HTML. Keep what belongs to a real visitor (sign-in, analytics, random or dated content) behind `if (!AppGlobals.isExporting)`.
