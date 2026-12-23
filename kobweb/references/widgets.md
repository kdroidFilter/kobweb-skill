# Widgets and styles

## A reusable widget

Silk's own pattern: a component style typed by a marker interface, a `modifier`, then a `variant`.

```kotlin
sealed interface CardKind : ComponentKind

val CardStyle = CssStyle<CardKind> {
    base { Modifier.padding(1.cssRem) }
    hover { Modifier.opacity(0.8) }
}
val OutlinedCardVariant = CardStyle.addVariantBase { Modifier.border(1.px, LineStyle.Solid, Colors.Black) }

@Composable
fun Card(
    modifier: Modifier = Modifier,
    variant: CssStyleVariant<CardKind>? = null,
    content: @Composable () -> Unit,
) {
    Box(CardStyle.toModifier(variant).then(modifier)) { content() }
}
```

- The order is fixed: style, variant, then the caller's modifier.
- `toModifier()` is composable: an extension of `Modifier` that calls it is `@Composable` too.
- A card that is one whole link: `Anchor(href, CardStyle.toModifier(variant).then(modifier).toAttrs())`, not a `Box` with `onClick`. `Link` would add Silk's link colors.
- The kind and its style live in the same file, one style per kind, or the build fails.
- Names: `CardKind`, `CardStyle`, `OutlinedCardVariant`. Combine variants with `then`, `thenIf`.
- A parameter with a few allowed values (a size): `class CardSize(p: CSSLengthNumericValue) : CssStyle.Restricted.Base(Modifier.padding(p))`, its instances (`SM`, `MD`) in the companion object, applied with `size.toModifier()`.
- A plain style on top of another: `Base.extendedBy { }` or `extendedByBase { }`; `toModifier()` of the result has both.

Before writing a widget, look in `silk-widgets`: `Button`, `Checkbox`, `Switch`, `Input`, `Label`, `Tabs`, `SimpleGrid`, `HorizontalDivider`, `Surface`, `Callout`, `Tooltip`, `Popover`, `Overlay`, `SpanText`, `Toc`. Change one everywhere in `@InitSilk` with `ctx.theme.modifyStyle(ButtonStyle) { }`; `replaceStyle` also drops its future fixes.

## Layout

- `Box` stacks its children (a one-cell grid), aligned by `contentAlignment`. `Row` and `Column` are flexboxes: `Arrangement.spacedBy(10.px)` or `Modifier.gap`, `Modifier.weight(1)`, `Spacer()`, `Modifier.align(…)` on a child.
- These parameters are ordinary styles set by the widget. To drive them from a `CssStyle` (breakpoint, `Baseline`), pass `Arrangement.FromStyle` or `Alignment.FromStyle`.
- Columns that change with the screen: `SimpleGrid(numColumns(1, md = 2))`. Anything else: `Div(Modifier.grid { columns { size(200.px); size(1.fr) } }.toAttrs())`.
- Compose HTML elements (`Div`, `Input`) take `attrs`: `modifier.toAttrs { … }`, whose block is where the element's own attributes go (`placeholder(…)`).
- A layer over the page (dialog, menu): `Overlay`, `Popover` or `Deferred { }`, drawn after the rest, rather than a `z-index`.

## Breakpoints and media queries

```kotlin
val PanelStyle = CssStyle {
    base { Modifier.fontSize(1.cssRem) }                 // phone and up
    Breakpoint.MD { Modifier.fontSize(1.25.cssRem) }     // desktop and up
    until(Breakpoint.MD) { Modifier.padding(0.px) }      // below desktop
    cssRule(CSSMediaQuery.MediaFeature("prefers-reduced-motion", StylePropertyValue("reduce"))) {
        Modifier.animation(Animation.None)
    }
}
```

Mobile first; the order of the blocks matters when several apply. `Breakpoint.SM`…`XXL`, also `between(a, b)`. Sizes: `ctx.theme.breakpoints` in `@InitSilk`. `Modifier.displayIfAtLeast(Breakpoint.MD)` and `displayUntil` show or hide with CSS alone, which keeps the exported HTML right; `rememberBreakpoint()` recomposes, for content that really differs.

## Color mode

- In a style or `Keyframes`: `colorMode.isLight`, or `colorMode.toPalette()`. In a composable: `ColorMode.current`; to change it, `var mode by ColorMode.currentState`, then `mode = mode.opposite`.
- Site colors: `ctx.theme.palettes.light.background = …` in `@InitSilk`, and the same for `dark`.
- Remember the choice with Silk's own pair, so that both sides use the same key:

```kotlin
@InitSilk
fun initColorMode(ctx: InitSilkContext) {
    ctx.config.initialColorMode = ColorMode.loadFromLocalStorage() ?: ColorMode.systemPreference
}
// in the toggle
var colorMode by ColorMode.currentState
Button(onClick = {
    colorMode = colorMode.opposite
    colorMode.saveToLocalStorage()
}) { … }
```

Save in the click, not in a `LaunchedEffect(colorMode)` as the docs do: that one also runs at the first visit and freezes the system's preference before any choice.

One part of the page in the other mode: `Surface(colorModeOverride = ColorMode.DARK)`.

## Keyframes

```kotlin
val FadeKeyframes = Keyframes {
    from { Modifier.opacity(0) }
    each(20.percent, 80.percent) { Modifier.opacity(1) }
    to { Modifier.opacity(0) }
}
Modifier.animation(FadeKeyframes.toAnimation(duration = 1.s, iterationCount = AnimationIterationCount.Infinite))
```

With a `delay`, add `fillMode = AnimationFillMode.Backwards`, or the element shows before its entrance.

One after the other: the animation stays in the `CssStyle` and only its delay changes per element, through a variable. An animation inline would win over the reduced motion rule.

```kotlin
private val EntranceDelay by StyleVariable<CSSTimeNumericValue>()

val EntranceStyle = CssStyle {
    base {
        Modifier.animation(
            EntranceKeyframes.toAnimation(400.ms, delay = EntranceDelay.value(), fillMode = AnimationFillMode.Backwards)
        )
    }
    cssRule(CSSMediaQuery.MediaFeature("prefers-reduced-motion", StylePropertyValue("reduce"))) {
        Modifier.animation(Animation.None)
    }
}
// on each element
EntranceStyle.toModifier().setVariable(EntranceDelay, (index * 80).ms)
```

## CSS layers

From weakest to strongest: `reset`, `kobweb-compose`, `base`, `component-styles`, `component-variants`, `restricted-styles`, `general-styles`; a style outside any layer beats them all. So a plain `CssStyle` always beats a component style, and an element rule registered outside `layer(…)` beats your classes.

A layer of yours is declared before use: `ctx.stylesheet.cssLayers.add("vendor", after = SilkLayer.BASE)`, then `@CssLayer("vendor")` on a style. Third-party CSS that fights with yours goes in one, from the build script: `style { importCss("/lib.css", layerName = "vendor") }`.

## The DOM element

`Box`, `Row`, `Column` and Silk's widgets take a `ref`:

```kotlin
Box(ref = ref { it.focus() })                      // when it enters the DOM
Box(ref = ref(key) { element -> … })               // again when key changes
Box(ref = disposableRef(key) { element ->          // a listener or observer
    observer.observe(element)
    onDispose { observer.disconnect() }
})
Box(ref = refScope { ref { … }; disposableRef(key) { … } })
```

In a Compose HTML element, call `registerRefScope(ref { … })` inside its content.

## Icons

Silk has a few (`CloseIcon`, `MoonIcon`…); sets are artifacts `com.varabyte.kobwebx:silk-icons-fa` (`FaSpider()`), `-ms` (`MsError()`), `-lucide` (`LucideStar()`). Size and color through the modifier's `fontSize` and `color`. Your own SVG: `createIcon(renderStyle = IconRenderStyle.Stroke(2), attrs = modifier.toAttrs()) { … }` with the shapes of `compose.dom.svg`, not raw markup.
