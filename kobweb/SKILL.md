---
name: kobweb
description: Idiomatic Kobweb (Compose HTML, Silk, CssStyle, Modifier) in Kotlin/JS. Use when writing, reviewing or refactoring Kobweb UI code, or when porting raw CSS or a design to it.
---

# Idiomatic Kobweb

The rule under all the others: **typed first**. A CSS value is a Kotlin value until Kobweb has no type for it. Checked against Kobweb 0.26; on another version, the sources of the `kobweb-compose`, `compose-html-ext`, `browser-ext` and `silk-foundation` artifacts decide.

Before writing `property("x", …)` or `js("…")`, search those sources for the API. For a block of CSS, [css2kobweb](https://opletter.github.io/css2kobweb/) gives a first draft; review it against this page.

## Do / don't

| Instead of | Write |
|---|---|
| `styleModifier { property("touch-action", "none") }` | `touchAction(TouchAction.None)` |
| `styleModifier { fontVariantNumeric(…) }`, `backgroundSize(…)` | the modifier's scope: `fontVariant { numeric(…) }`, `background { size(…) }` |
| `property("border-color", …)` | the side of a shorthand through its scope: `border { color(…) }`, `borderBottom { … }`, `marginInline { end(…) }`, `overscrollBehavior { x(…) }` |
| `"var(--my-color)"` | `val MyColor by StyleVariable<CSSColorValue>()`, set with `setVariable(MyColor, …)`, read with `MyColor.value()` |
| `"color-mix(in srgb, $c 40%, transparent)"` | `colorMix(ColorInterpolationMethod.Srgb, c to 40.percent, Colors.Transparent)`, in one extension of yours (`c.faded(40)`) |
| `"calc(100% - 1rem)"`, `"min(85vw, 22rem)"` | `calc { 100.percent - 1.cssRem }`, `min(85.vw, 22.cssRem)`, `max`, `clamp` |
| `"auto"` in a length | `autoLength` |
| `const val WIDTH = "2.5rem"`, `const val EASE = "cubic-bezier(…)"` | `val Width = 2.5.cssRem`, `val Ease = AnimationTimingFunction.cubicBezier(…)` |
| `"linear-gradient(…)"` | `linearGradient(…) { add(color, 40.percent) }`, `radialGradient(…)` |
| `"0 1px 2px …, inset 0 0 0 1px …"` | `boxShadow(BoxShadow.of(…), BoxShadow.of(…, inset = true))` |
| `"repeat(auto-fill, minmax(6rem, 1fr))"` | `gridTemplateColumns { repeat(autoFill) { minmax(6.cssRem, 1.fr) } }` |
| `"opacity 200ms ease, translate 280ms"` | `transition(Transition.of("opacity", 200.ms, …), Transition.of("translate", 280.ms))` |
| `property("animation", "spin 1s")` | `SpinKeyframes.toAnimation(duration = 1.s)`; in a global rule, `Animation.of("spin", …)` |
| `cssRule(":hover")`, `":focus-visible"`, `"::before"`, `":disabled"` | `hover { }`, `focusVisible { }`, `before { }`, `disabled { }` (`silk.style.selectors`) |
| `js("new IntersectionObserver(…)")` | `IntersectionObserver(IntersectionObserver.Options(rootMargin = "400px")) { entries -> … }` |
| `js("encodeURIComponent")(x)` | `encodeURIComponent(x)` (`browser.uri`) |
| `localStorage.getItem("k")?.toIntOrNull()` | `val Key = IntStorageKey("k")`, `localStorage.getItem(Key)` (`browser.storage`), under the same key name: users keep their data |
| a whole browser class built through `js("new X(…)")` | an `external class X` |

## When raw is right

Raw CSS is for what has no type. In 0.26: `env(…)`, `!important`, `attr()`, the `lh` unit, `safe center`, vendor prefixes, `mask`, `clip-path`, `content-visibility`, `field-sizing`, `overflow-anchor`, `scrollbar-color`, `perspective`, `font: inherit`, the logical `inset-*` and `border-inline-*`.

- One property alone in its `styleModifier`; its neighbours stay typed.
- A comment names what is missing.
- Used twice, it becomes a typed extension: `fun Modifier.insetInlineStart(value: CSSLengthOrPercentageNumericValue)`.
- Interpolate typed values in it (`"${MyColor.value()} transparent"`), so a rename still compiles or fails.

## Structure

- Hover, breakpoints, media queries: a **public top-level** `val XStyle = CssStyle { }`. KSP registers only those; a private one compiles and fails at runtime. Same for `Keyframes`.
- What changes per element at runtime: an inline `Modifier`, or a `StyleVariable` when the style or its keyframes need the value.
- An inline value beats every class, hover and breakpoint: a property a `CssStyle` varies is set only there.
- Resets and element rules go in `@InitSilk`, inside `ctx.stylesheet.layer(SilkLayer.RESET)` or `BASE`, under the component styles.

## Traps

- **Layer order is reversed**: in `background(a, b)` the first layer is the *bottom* one, the opposite of CSS. Reverse the list when porting.
- **A shorthand erases**: `background(color)` after `background { size(…) }` resets the size. Shorthand first, scopes after.
- **Kobweb's `ResizeObserver` throws in Safari** (0.26): it copies `devicePixelContentBoxSize`, which Safari lacks. Declare the browser's own as an `external class`.
- **`IntersectionObserver.Options` has no `scrollMargin`**: use the browser's own when a nested scroller needs it.
- **Double wildcard**: `kobweb.compose.css.*` and `jetbrains.compose.web.css.*` both have `AlignItems`, `JustifyContent`… Import Kobweb's by name.
- `StyleVariable<Int>.value()` is typed `Int` and holds the text `var(--x)`: pass it to CSS, never compute with it in Kotlin.
- `url(…)`, not the internal `CSSUrl` constructor.

## Refactoring raw CSS

1. Keep a build of the site from before.
2. Convert, compile, format.
3. Serve both builds and compare, on each route, in light and dark, wide and narrow: `getComputedStyle` of every element, and every stylesheet rule applied to a probe element (this covers hover, focus and closed popups).

Done when each remaining difference is a named equivalence (`cover` = `cover, cover`, `0px` = `0%`), and when each remaining `property(` has its reason.
