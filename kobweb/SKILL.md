---
name: kobweb
description: Idiomatic Kobweb (Compose HTML, Silk, CssStyle, Modifier) in Kotlin/JS. Use when writing, reviewing or refactoring code of a Kobweb project (styles, widgets, pages, layouts, API routes, workers, its Gradle build or export), or when porting raw CSS or a design to it.
---

# Idiomatic Kobweb

The rule under all the others: **typed first**. A CSS value is a Kotlin value until Kobweb has no type for it. Checked against Kobweb 0.26; on another version, the sources of the `kobweb-compose`, `compose-html-ext`, `browser-ext` and `silk-foundation` artifacts decide. They also decide over the official docs, whose examples lag in places.

Before writing `property("x", …)` or `js("…")`, search those sources for the API. For a whole block of CSS, start from the converter's draft (next section).

Read the matching reference before touching its area:

- [widgets.md](references/widgets.md): a reusable widget or its variants, `Box`/`Row`/`Column`, breakpoints, color mode, keyframes, CSS layers, a DOM element behind a composable, icons.
- [pages.md](references/pages.md): `@Page`, `@Layout`, `@App`, `@InitRoute`, dynamic routes, links and navigation, title and metadata, error page, saved state.
- [build.md](references/build.md): Gradle setup, `conf.yaml`, `<head>`, fonts, public files, base path, export, bundlers, Markdown, web workers.
- [server.md](references/server.md): `@Api`, `ApiStream`, serialization, HTTP calls from the client.

## Do / don't

| Instead of | Write |
|---|---|
| `styleModifier { property("touch-action", "none") }` | `touchAction(TouchAction.None)` |
| `styleModifier { fontVariantNumeric(…) }`, `backgroundSize(…)` | the modifier's scope: `fontVariant { numeric(…) }`, `background { size(…) }` |
| `property("border-color", …)` | the side of a shorthand through its scope: `border { color(…) }`, `borderBottom { … }`, `marginInline { end(…) }`, `overscrollBehavior { x(…) }` |
| `"var(--my-color)"` | `val MyColor by StyleVariable<CSSColorValue>()`, set with `setVariable(MyColor, …)`, read with `MyColor.value()` |
| `CSSLengthValue`, `CSSAngleValue` as a parameter or variable type | `CSSLengthNumericValue`, `CSSAngleNumericValue`…: they also take the result of a calculation |
| `"color-mix(in srgb, $c 40%, transparent)"` | `colorMix(ColorInterpolationMethod.Srgb, c to 40.percent, Colors.Transparent)`, in one extension of yours (`c.faded(40)`) |
| `"calc(100% - 1rem)"`, `"min(85vw, 22rem)"` | `calc { 100.percent - 1.cssRem }`, `min(85.vw, 22.cssRem)`, `max`, `clamp` |
| `"auto"` in a length | `autoLength` |
| `const val WIDTH = "2.5rem"`, `const val EASE = "cubic-bezier(…)"` | `val Width = 2.5.cssRem`, `val Ease = AnimationTimingFunction.cubicBezier(…)` |
| `"linear-gradient(…)"` | `linearGradient(from, to, LinearGradient.Direction.ToRight)`, `linearGradient(…) { add(color, 40.percent) }`, `radialGradient(…)` |
| `"0 1px 2px …, inset 0 0 0 1px …"` | `boxShadow(BoxShadow.of(…), BoxShadow.of(…, inset = true))` |
| `"repeat(auto-fill, minmax(6rem, 1fr))"` | `gridTemplateColumns { repeat(autoFill) { minmax(6.cssRem, 1.fr) } }` |
| `"opacity 200ms ease, translate 280ms"` | `transition(Transition.of("opacity", 200.ms, …), Transition.of("translate", 280.ms))` |
| `property("animation", "spin 1s")` | `SpinKeyframes.toAnimation(duration = 1.s)`; in a global rule, `Animation.of("spin", …)` |
| `cssRule(":hover")`, `":focus-visible"`, `"::before"`, `":disabled"` | `hover { }`, `focusVisible { }`, `before { }`, `disabled { }` (`silk.style.selectors`), combined with `+`: `(hover + after) { }` |
| `if (x) modifier.y() else modifier` | `.thenIf(x, Modifier.y())`, `thenUnless`, `.thenIfNotNull(v) { Modifier.z(it) }` |
| `Modifier.attrsModifier { attr("aria-hidden", "true") }` | `Modifier.ariaHidden()`, `role`, `tabIndex`, `id`, `title`, `onClick`… |
| `js("new IntersectionObserver(…)")` | `IntersectionObserver(IntersectionObserver.Options(rootMargin = "400px")) { entries -> … }` |
| `js("encodeURIComponent")(x)` | `encodeURIComponent(x)` (`browser.uri`) |
| `localStorage.getItem("k")?.toIntOrNull()` | `val Key = IntStorageKey("k")`, `localStorage.getItem(Key)` (`browser.storage`), under the same key name: users keep their data |
| a whole browser class built through `js("new X(…)")` | an `external class X` |

## Porting a block of CSS

```bash
node <this skill's folder>/scripts/css2kobweb.cjs styles.css    # or the CSS on stdin
```

It prints the `CssStyle`, `Modifier` and `Keyframes` code of [css2kobweb](https://opletter.github.io/css2kobweb/), without imports: a draft, to finish in this order.

1. Do by hand each line of its last comment, `TO REDO BY HAND`: what it drops (`@media`, nested rules, `!important`) or gets wrong (variables, `color-mix`, several shadows).
2. Import `Color`, `AlignItems` and `JustifyContent` from Kobweb by name; the rest can come from the wildcards.
3. Compile. It targets Kobweb 0.23 and turns a property it doesn't know into a modifier of the same name, which may not exist: `mask(…)`, `insetInlineStart(…)`. An integer in `cubicBezier` needs its `.0`. A shadow without spread needs `color = …` named.
4. Review against this page: names (`sharedModifier1`), `cssRule(":hover::before")` → `(hover + before)`, repeated values → a `val`.

## When raw is right

Raw CSS is for what has no type. In 0.26: `env(…)`, `!important`, `attr()`, the `lh` unit, `safe center`, vendor prefixes, `mask`, `clip-path`, `content-visibility`, `field-sizing`, `overflow-anchor`, `scrollbar-color`, `perspective`, `font: inherit`, the logical `inset-*` and `border-inline-*`.

- One property alone in its `styleModifier`; its neighbours stay typed.
- A comment names what is missing.
- Used twice, it becomes a typed extension: `fun Modifier.insetInlineStart(value: CSSLengthOrPercentageNumericValue)`.
- Interpolate typed values in it (`"${MyColor.value()} transparent"`), so a rename still compiles or fails.

## Structure

- Pseudo-classes, breakpoints, media queries, and any style worth a name: a **public** `val XStyle = CssStyle { }` (or `CssStyle.base { }` when it has only a base), at top level or in an `object`. Kobweb generates the code that registers it, and so must see it; same for variants and `Keyframes`. A private or local one gives a build *warning*, then throws when used, unless an `@InitSilk` function registers it: `ctx.theme.registerStyle("name", XStyle)`.
- Its CSS class comes from the property's name (`TitleTextStyle` → `title-text`), for the whole site: two styles of the same name collide, whatever their packages.
- Simple layout (`Row(Modifier.fillMaxWidth())`) and what changes per element at runtime: an inline `Modifier` driven by Kotlin state. A `StyleVariable` only when a style, its keyframes or its children need the value.
- An inline value beats every class, hover and breakpoint: a property a `CssStyle` varies is set only there.
- Resets and element rules go in `@InitSilk`, inside `ctx.stylesheet.layer(SilkLayer.RESET)` or `BASE`, under the component styles.

## Traps

- **Layer order is reversed**: in `background(a, b)` the first layer is the *bottom* one, the opposite of CSS. Reverse the list when porting.
- **A shorthand erases**: `background(color)` after `background { size(…) }` resets the size. Shorthand first, scopes after.
- **Attributes in a `CssStyle`**: `tabIndex`, `role`, `onClick`… throw at startup. Pass them beside the block: `CssStyle(extraModifier = Modifier.tabIndex(0)) { … }`.
- **Computing with a variable**: `StyleVariable<Number>.value()` is typed `Number` and holds the text `var(--x)`, so Kotlin arithmetic compiles and gives garbage. Use `calc { num(MyVar.value()) * num(0.5) }`. Lengths compute directly: `MyLength.value() + 1.cssRem`.
- **Kobweb's `ResizeObserver` throws in Safari** (0.26): it copies `devicePixelContentBoxSize`, which Safari lacks. Declare the browser's own as an `external class`.
- **`IntersectionObserver.Options` has no `scrollMargin`**: use the browser's own when a nested scroller needs it.
- **Two packages for CSS types**, and importing both with `*` is ambiguous:
  - `com.varabyte.kobweb.compose.css`: `AlignItems`, `JustifyContent`, `TextAlign`, `Overflow`, `Cursor`, `ObjectFit`, `FontWeight`, `Transition`, `TransitionTimingFunction`, `Animation`, `StyleVariable`, `autoLength`.
  - `org.jetbrains.compose.web.css`: the units (`px`, `cssRem`, `percent`, `ms`), `DisplayStyle`, `Position`, `LineStyle`, `FlexWrap`, `AnimationTimingFunction`, `AnimationFillMode`, and `Color.currentColor`, which Kobweb's own `Color` lacks.
- **Extensions to import by name**, or the error speaks of a receiver mismatch: `plus`, `minus`, `times`, `unaryMinus` on lengths (`org.jetbrains.compose.web.css`), `add`, `addIfAbsent`, `getValue` on `ctx.data` (`com.varabyte.kobweb.core.data` in pages, `com.varabyte.kobweb.api.data` on the server).
- `url(…)`, not the internal `CSSUrl` constructor.

## Refactoring raw CSS

1. Keep a build of the site from before.
2. Convert, compile, format.
3. Serve both builds and compare, on each route, in light and dark, wide and narrow: `getComputedStyle` of every element, and every stylesheet rule applied to a probe element (this covers hover, focus and closed popups).

Done when each remaining difference is a named equivalence (`cover` = `cover, cover`, `0px` = `0%`), and when each remaining `property(` has its reason.
