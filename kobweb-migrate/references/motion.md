# Movements

CSS runs them: a class changes, a transition follows. Kotlin only decides when.

| Compose | On the page |
|---|---|
| `animate*AsState` | a transition on the property |
| `updateTransition` | transitions of the same element, or a class on their parent |
| `AnimatedVisibility` | [below](#coming-and-going) |
| `AnimatedContent`, `Crossfade` | the two contents in one grid cell, one keyframes animation each |
| `animateContentSize` | `grid-template-rows` from `0fr` to `1fr`; or `interpolate-size` where it exists |
| `rememberInfiniteTransition` | `Keyframes`, infinite |
| `Animatable`, a chain in a coroutine | the Web Animations API (`element.asDynamic().animate(…)`) |
| `Modifier.animateItem` | [below](#lists-that-move) |
| `LaunchedEffect(Unit) { animateTo }` in an item of a lazy list | it runs each time the item comes in sight: an `IntersectionObserver` sets an attribute, takes it off when the item leaves, and a CSS animation is under that attribute |
| `SharedTransitionLayout` | [below](#shared-elements) |
| `NavHost`'s transitions | none by default: a page that is there at once beats a crossfade. A view transition if the app is known for it |
| an animated theme change | `startViewTransition`. Its callback has no frame for a recomposition: set the color class directly, then the state |

Everything stops under `prefers-reduced-motion: reduce`, except what informs.

**An entrance made with `element.animate(…)` flickers** unless:

- it has `fill: "backwards"`: when the frame is heavy, the browser starts the animation some frames later, and until then the element shows as if finished;
- it starts in a `DisposableEffect`, before the paint. A `LaunchedEffect` may come a frame after it, with the page already in sight.

## The curves

| Spec | CSS |
|---|---|
| `tween(300)` | 300 ms, `cubic-bezier(0.4, 0, 0.2, 1)` (`FastOutSlowIn`, the default) |
| `LinearOutSlowIn`, `FastOutLinearIn` | `(0, 0, 0.2, 1)`, `(0.4, 0, 1, 1)` |
| `spring()` without bounce | a `linear()` easing, computed |
| `spring(dampingRatio < 1)` | the same: `linear()` goes over 1 |
| `keyframes`, `repeatable`, `snap()` | `Keyframes`, `iterationCount`, no transition |

**No spec means a spring**, `spring()` of stiffness 1500, not a 300 ms tween. `fadeIn()`, `expandVertically()` and `slideIn()` have springs of stiffness 400 (`MediumLow`). `StiffnessLow` is 200, `VeryLow` 50, `High` 10 000.

```kotlin
/** A Compose spring as a transition, until 1/1000 of the way is left. */
class Spring(stiffness: Double, private val damping: Double = 1.0) {
    private val omega = sqrt(stiffness)
    private val end = (if (damping < 1) 6.9 / damping else 9.2) / omega

    val duration: CSSTimeNumericValue = (end * 1000).ms
    val easing: TransitionTimingFunction = (0..32).joinToString(", ", "linear(", ")") { step ->
        (1 - left(end * step / 32)).asDynamic().toFixed(3) as String
    }.unsafeCast<TransitionTimingFunction>()

    private fun left(time: Double): Double {
        val decay = exp(-damping * omega * time)
        if (damping >= 1) return (1 + omega * time) * decay
        val pulse = omega * sqrt(1 - damping * damping)
        return decay * (cos(pulse * time) + damping * omega / pulse * sin(pulse * time))
    }
}

fun Spring.on(vararg properties: String): Array<Transition.Listable> =
    properties.map { Transition.of(it, duration, easing) }.toTypedArray()
```

`Modifier.transition(*Spring(1500.0).on("background-color", "color"))` is `animateColorAsState` twice.

## Coming and going

What leaves must stay in the composition until the end of its exit:

```kotlin
@Composable
fun AnimatedVisibility(visible: Boolean, spring: Spring, exit: Duration, content: @Composable () -> Unit) {
    var composed by remember { mutableStateOf(visible) }
    var shown by remember { mutableStateOf(visible) }
    LaunchedEffect(visible) {
        if (visible) {
            composed = true
            repeat(2) { withFrameMillis { } } // the first frame draws the start
            shown = true
        } else {
            shown = false
            delay(exit)
            composed = false
        }
    }
    if (!composed) return
    Div(
        Modifier.display(DisplayStyle.Grid).opacity(if (shown) 1 else 0)
            .gridTemplateRows { size(if (shown) 1.fr else 0.fr) }
            .transition(*spring.on("opacity", "grid-template-rows"))
            .toAttrs(),
    ) {
        Div(Modifier.minHeight(0.px).overflow(Overflow.Hidden).toAttrs()) { content() }
    }
}
```

- Read what grows: `fadeIn()` alone takes its place **at once** and only fades; `expandVertically` grows. The default of `AnimatedVisibility` in a `Column` does both.
- Once open, take `overflow: hidden` off, or focus rings and tooltips are cut.
- What is visible from the start does not animate.
- For `<dialog>` and `popover`: `@starting-style` and `transition-behavior: allow-discrete`.

**An entrance on an exported page** starts with the HTML, then Kobweb empties the root and draws the page again: it would play twice. In `@InitKobweb`, before that, read the `currentTime` of `document.getAnimations()`, and give the new ones that much negative delay.

## Shared elements

A view transition, with the same `view-transition-name` on the element left and on the one that comes. Four things decide whether it works:

- **The names are unique**: in a list, only the item that opens, or the one just left, takes them.
- **Kobweb changes the page by itself**, from its `Anchor` and from `popstate`. A shared link is an `<a>` of yours whose plain click calls the function below, and Back needs the same wrapping.
- **The browser draws no frame while it waits for the new page**, and Compose composes on a frame. Give it some by hand, or the transition ends on its timeout:

```kotlin
private var onPageComposed: (() -> Unit)? = null

fun transitionTo(navigate: () -> Unit) {
    if (document.asDynamic().startViewTransition == undefined || prefersReducedMotion) return navigate()
    document.asDynamic().startViewTransition {
        Promise { resolve, _ ->
            val frames = window.asDynamic().requestAnimationFrame
            window.asDynamic().requestAnimationFrame = { callback: (Double) -> Unit ->
                Promise.resolve(Unit).then { callback(window.performance.now()) }
                0
            }
            onPageComposed = {
                window.asDynamic().requestAnimationFrame = frames
                resolve(Unit)
            }
            navigate()
        }
    }
}

/** In the layout. */
@Composable
fun PageComposed(path: String) {
    DisposableEffect(path) {
        onPageComposed?.invoke()
        onPageComposed = null
        onDispose { }
    }
}
```

- **The browser's defaults are not Compose's**: the groups are stacked as on the page left (`::view-transition-group(title) { z-index: 1 }`, or a title flies under its card on the way back); a text is enlarged with its group (`::view-transition-new(title) { width: auto }`); the crossfade adds the colors up (`mix-blend-mode: normal`).

## Lists that move

`animateItem` = FLIP: before the change, keep the rectangle of each item on screen, by key (in composition, in a `remember(keys)`); after it (`DisposableEffect(keys)`), animate `translate` from the old place to the new one, opacity for the new items, and put those that left back as `position: fixed` for the time of their exit. A change *above* the list moves its items too: a filter panel that opens.

When items only slide, one `MutationObserver` on the list does it for all of them: it runs after the change and before the paint, compares each item's `offsetLeft`/`offsetTop` with the ones kept, and animates `translate` with `composite: "add"`, so that a second change adds to a slide not finished. A `ResizeObserver` keeps the places again without animating. Keep the first places only once a frame has shown the list: measured before the layout has placed them, the items slide in from nowhere. Pass its options as `json("childList" to true, "subtree" to true)`: Kotlin's `MutationObserverInit(…)` carries a null `attributeFilter`, which the browser refuses.

## Hover, press, tooltip

- **Ripple**: hovered, a veil of the content color at 8 %, in 15 ms; focused 10 %; pressed, a wave of 10 % growing from the pointer for 225 ms, gone in 150 ms after its end. `::after` for the veil; one `pointerdown` listener on the document, which adds an element, for all the waves. These are Material 3's. Material 2: 4, 12 and 12 % on dark content, 8, 24 and 24 % on light content, and text is black at 87 %. An app without Material has its own `Indication`: read it.
- **Tooltip** of `BasicTooltipBox`: at once, no fade; hidden with `display: none`; shown on `:hover` under `@media (hover: hover)` and on `:has(:focus-visible)`; slid back inside the window on `mouseenter`. Its text is `aria-hidden` when it repeats the button's `aria-label`.
- Hovers under `@media (hover: hover)`, or a tap on a phone leaves one behind.

Compose draws a change on the next frame, the page on the same one: 16 ms early is right.
