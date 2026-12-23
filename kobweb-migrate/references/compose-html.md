# A Compose HTML app without Kobweb

The DOM is already there, so nothing is to be redrawn. The app keeps running after each of these steps; commit each one.

1. **Reference**: serve the production build of today, and write the scenario of `compare.md`.
2. **Common code**: what the `@Composable`s hold beside their markup goes to a module without UI, view models included. The rules of [shared-code.md](shared-code.md) hold.
3. **Build**: the Kobweb plugin, `configAsKobwebApplication(…)`, `silk-foundation`, `.kobweb/conf.yaml`. `index.html` goes away: its head goes to the `index { }` block, its files under `resources/public`.
4. **Entry**: `renderComposable(rootElementId = "root") { … }` becomes an `@App` function; what was around the routing, a `@Layout`.
5. **Routing**: each branch of the router, or of a `when (screen)`, becomes a `@Page`, at the same addresses. An app that used `#/…` keeps its old links: a small script in the head sends them to the new ones.
6. **Styles**, component by component, both ways living side by side meanwhile:

| Compose HTML | Kobweb |
|---|---|
| `object S : StyleSheet()`, `val x by style { }` | `val XStyle = CssStyle { }`, `XStyle.toAttrs()` |
| `Style(S)` | nothing: Kobweb registers the styles itself |
| `self + hover style { }`, `media(…) { }` | `hover { }`, breakpoints, `cssRule(CSSMediaQuery…)` |
| `style { property("…") }` in the attributes | a typed `Modifier`, `.toAttrs { }` |
| `val x by variable<…>()` | `StyleVariable` |
| `val x by keyframes { }` | `Keyframes { }` |
| CSS files, a CSS framework | keep them in the head until the last component that uses them is ported; `css2kobweb` gives the draft |

7. **Export**: read what runs during composition. Anything that touches `localStorage` or starts a request there now also runs when the page is exported.

Done when no `StyleSheet`, `renderComposable` nor manual routing is left, and `compare.mjs diff` finds nothing: the engine is the same on both sides, so here zero is the target.
