# Screens → pages

| Compose | Kobweb |
|---|---|
| a route class, a destination of `NavHost`/`NavDisplay` | `@Page("/things/{id}")` |
| the route's arguments | the address: the identity in the path, the rest (search, filter, tab) in the query |
| what is around the `NavHost` (bar, rail, drawer) | `@Layout` |
| `navController.navigate(X)` in an `onClick` | a link: `Anchor(href)` around what is clicked |
| `popBackStack()` | `window.history.back()`, or the parent page when the site was opened here (`navigation.canGoBack`) |
| `popUpTo`, `launchSingleTop` | `UpdateHistoryMode.REPLACE` |
| tabs that each keep their back stack | nothing: the browser has one history |
| a dialog, a bottom sheet | `<dialog>`; an address only if one would share it |
| a deep link of the app | the page's address; keep the old ones with redirects |

A click that opens a page is an `<a href>`, always: the middle click, "open in a new tab" and the keyboard come with it. A click that acts is a `<button>`.

## The focus follows

The link that was pressed is gone with its page, and the next Tab starts from the top of the document. After each navigation, not at the first load, give the focus to the content: `<main tabindex="-1">`, `focus(FocusOptions(preventScroll = true))`, without an outline.

## Back finds the page as it was

Kobweb scrolls up on `navigateTo`, puts no scroll back on Back, and forgets the page's state. Three things to keep per entry of the history, whose key is `navigation.currentEntry.key` (without the Navigation API, use the path). An app without view models needs the scroll only:

- a `ViewModelStore`, cleared when the entry is dropped, so that the view models of the common code live as long as on the other platforms;
- the scroll position, put back after the first composition, with `history.scrollRestoration = "manual"`;
- the `rememberSaveable` values, through one `rememberSaveableStateHolder()` in the **layout** (`org.jetbrains.compose.runtime:runtime-saveable`).

```kotlin
class PageEntry(val id: Int) : ViewModelStoreOwner {
    override val viewModelStore = ViewModelStore()
    var scrollY = 0.0
}
```

Another holder of state than a `ViewModel` (a Decompose component, a store) is kept the same way: one per entry, destroyed with it. Limit their number (30, say). The pages then write `viewModel` calls much as the Compose screens did.

## What to know of Kobweb's router

- A page is recreated when its path changes, not when its query does: a search in `?q=` keeps the page alive. Read it from `ctx.route.queryParams`, write it with `REPLACE` while typing.
- `pages/things/Index.kt` has the address `/things/`, with its slash. For `/things` beside `/things/{id}`: `pages/Things.kt` and `pages/things/Id.kt`.
- `Anchor` navigates by itself; a second `onClick` navigating too does it twice.
- `rememberPageContext()` does not exist yet in `@App`: use `window.location`.
- A file-level annotation (`@file:Layout`) belongs in one file of the package.
- **The addresses with an identity are not exported** (`/things/{id}`): opened directly on a static host, they are an empty 404, while all goes well on the development server. Export one of them as the page of unknown addresses, `kobweb.app.export { addExtraRoute("/things/0", exportPath = "404.html") }`, and open one on the exported site to check. A page of 44 bytes there is an export that failed in silence (seen in 0.25.1): when the exported pages hold no content of their own, copy `index.html` to `404.html` in a `doLast` of `kobwebExport`.
- The export leaves its own server running, on the site's port or the next free one: `kobwebStop` after each export, or it answers in place of the exported files, and the next export fails.
- During the export (`AppGlobals.isExporting`) no redirection: the page to export would be another one.

## Scrolling

The **window** scrolls, not a box in it: the phone's bars fold, the space bar and the search in the page work. A fixed bar of the app is `position: sticky`; count its height where something is scrolled to (`scroll-margin-top`).

`overflow-anchor: none` on `:root` if the app's lists do not hold their place when what is above grows.
