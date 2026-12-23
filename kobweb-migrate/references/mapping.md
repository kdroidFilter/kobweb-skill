# From composables to the page

For the typed API behind each name, see the `kobweb` skill.

## Contents

[Layouts](#layouts) · [Modifiers](#modifiers) · [Material components](#material-components) · [Text](#text) · [Lists](#lists) · [State](#state) · [Gestures and keyboard](#gestures-and-keyboard) · [Canvas and pictures](#canvas-and-pictures) · [Traps](#traps) · [Without equivalent](#without-equivalent)

## Layouts

| Compose | Kobweb |
|---|---|
| `Column`, `Row`, `Box` | the same names. Prefer the semantic element when there is one (`Main`, `Nav`, `Header`, `Section`, `Article`, `Ul`) with `Modifier.display(DisplayStyle.Flex)` |
| `Arrangement.spacedBy(x)` | `Modifier.gap(x)` |
| `Modifier.weight(1f)` | `Modifier.flex(1, 1, 0.px).minWidth(0.px)` |
| `Spacer(Modifier.weight(1f))` | `Spacer()` |
| `FlowRow` | `Row(Modifier.flexWrap(FlexWrap.Wrap).gap(x))` |
| `Scaffold` | the layout: sticky header, fixed or sticky navigation, the window scrolling between them |
| `LazyVerticalGrid(Adaptive(x))` | `gridTemplateColumns { repeat(autoFill) { minmax(x, 1.fr) } }` |
| `LazyVerticalStaggeredGrid` | a grid of 1 px rows where each card spans its measured height; CSS columns change the reading order |
| `BoxWithConstraints`, `WindowSizeClass` | media queries, or container queries: right in the exported HTML, without a recomposition. Composing by size (`matchMedia`) only for what must not exist at the other sizes |
| `Popup`, `DropdownMenu` | the `popover` attribute, or an absolute child |
| `Dialog`, `ModalBottomSheet` | `<dialog>` with `showModal()`: focus, Escape and the backdrop come with it |
| `Layout { … }` (custom) | grid or flex nine times out of ten; else measured spans or a `ResizeObserver` |

## Modifiers

**Order.** Compose applies modifiers from the outside in, CSS has one box. `padding` before `background` or `clickable` is a **margin**, or the padding of a parent; after, it is the padding. `size` after `padding` is the size of the content: with `border-box`, add the paddings.

| Compose | Kobweb |
|---|---|
| `padding` outside the background | `gap` of the parent first, else `margin`; see margins in [Traps](#traps) |
| `border(w, color, shape)` | takes no room in Compose: `boxShadow(BoxShadow.of(0.px, 0.px, 0.px, w, color, inset = true))`, or a real border and `w` less padding |
| `widthIn(max)`, `sizeIn` | `maxWidth`; centered with `margin(leftRight = autoLength)` |
| `requiredSize` | a fixed size, `maxWidth(MaxWidth.None)`; Compose centers what overflows: use `translate` |
| `aspectRatio`, `alpha`, `rotate`, `scale` | the same; `rotate` and `scale` are properties of their own, which do not erase one another |
| `graphicsLayer { translationX = … }` | `translate(…)`: like it, out of the layout |
| `offset` | `position(Position.Relative)` and `left`/`top`, or `translate` |
| `shadow(elevation)` | `boxShadow(…)`, compared by eye: Skia's has two lights |
| `clip(shape)` | `borderRadius` + `overflow(Overflow.Hidden)`; other shapes `clip-path` |
| `clickable` | a link or a button, never an `onClick` on a `Div` |
| `clickable` card holding other buttons | the title's link, whose `::after` covers the card (`inset(0)`), and `zIndex(1)` on the inner buttons |
| `toggleable`, `selectable`, `Role.X` | a `<button>` with `role` and `aria-checked`/`-pressed`/`-selected`, styled by that attribute: `cssRule("[aria-checked=true]")` |
| `semantics { heading() }` | `h1`…`h3` in order |
| `contentDescription` | `alt`, or `ariaLabel` on the button |
| `verticalScroll` | nothing: the window scrolls. A box that scrolls on purpose: `overflow` and `overscrollBehavior` |

Kobweb has modifiers for a few ARIA attributes only; make the others once: `fun Modifier.ariaPressed(value: Boolean) = attrsModifier { attr("aria-pressed", value.toString()) }`.

## Material components

Port the **drawing** of the component as the app themes it, on the native element that has its behavior.

| Compose | Element |
|---|---|
| `Button`, `IconButton`, `FAB` | `<button>`, or `<a>` when it navigates |
| `Checkbox`, `RadioButton`, `Switch` | `<input type="checkbox">` / `radio` with `appearance: none`, or a button with `role="switch"` |
| `TextField`, `BasicTextField` | `<input>`, `<textarea>`, with a label; `field-sizing: content` for a field that grows |
| `KeyboardOptions` | `inputmode`, `enterkeyhint`, `autocomplete`, `autocapitalize` |
| `Slider` | `<input type="range">` |
| `SearchBar` | `<input type="search">` in a `role="search"` |
| `TabRow` | links when a tab has an address, else `role="tablist"` |
| `NavigationBar`, `NavigationRail` | one `<nav>` of links that media queries move |
| `AlertDialog` | `<dialog>`; an undo rather than a confirmation when it can be undone |
| `Snackbar` | a `role="status"` element, always present, whose text changes |
| `LinearProgressIndicator` | `<progress>` |
| `Tooltip`, `BasicTooltipBox` | an absolute child on `:hover` and `:focus-visible`, see `motion.md` |
| `HorizontalDivider` | `borderTop`, or `<hr>` |
| `Card` | `<article>`, `<section>`, or the link itself |
| `Icon(painter, tint)` | an inline SVG with `fill="currentColor"`, `flexShrink(0)` |

## Text

| Compose | Kobweb |
|---|---|
| `Text(style)` | an element of the right meaning and the style's class |
| `AnnotatedString`, `SpanStyle` | `Span`s; `<mark>` for a search highlight, `Em`, `B`, `A` |
| `LinkAnnotation` | `<a>` |
| `InlineTextContent` | an inline-block; centered on the text: `vertical-align` of `(ascent − descent) / 2 − height / 2` em, from the font's metrics. `middle` is the middle of an x, lower |
| `maxLines = 1`, `Ellipsis` | `white-space: nowrap; overflow: hidden; text-overflow: ellipsis` |
| `maxLines = n` | `-webkit-line-clamp` |
| `SelectionContainer` | nothing: text is selectable. `userSelect(None)` only on what one drags |
| a Markdown library | parse with `org.jetbrains:markdown` and compose the nodes. Read the library's own spacing: some put a space above *each* node, the ends of lines being nodes too |

## Lists

A `LazyColumn` of some hundreds of items is a plain `forEach` with `key(item.id)`: search in the page and selection work. `content-visibility: auto` with `contain-intrinsic-size` for longer ones; compose by slices of a few items per frame when the first composition blocks. Thousands of rich items: a window over the list.

| Compose | On the page |
|---|---|
| `firstVisibleItemIndex` | the children's `getBoundingClientRect`, found by a binary search, on a `scroll` event at most once per frame |
| `scrollToItem`, `animateScrollToItem` | `window.scrollTo(ScrollToOptions(top = …, behavior = …))`, less the header's height |
| `stickyHeader` | `position: sticky` |
| the first item held in place when items change above it | by hand: measure it before the change and after, scroll by the difference. A `LazyColumn` does it by key |
| `Arrangement.spacedBy` around a child that can be empty | the empty child stays: Compose counts its gap |
| `Modifier.animateItem` | see `motion.md` |
| `LazyRow`, `HorizontalPager` | `overflow-x: auto` with `scroll-snap-type` |
| `pullToRefresh` | the browser's own reload |

## State

`remember`, `derivedStateOf`, `LaunchedEffect`, `CompositionLocal`, `collectAsState` are the same. `collectAsStateWithLifecycle` → `collectAsState`. `rememberSaveable` needs the holder of `navigation.md`. `LocalDensity`, `LocalConfiguration` and measures in general → CSS.

What only changes the look by state (hovered, focused, pressed, selected, wide) is CSS, not a Kotlin state.

`var element by remember { mutableStateOf<HTMLElement?>(null) }`, set in `ref { … }`, replaces `FocusRequester`, `BringIntoViewRequester` (`scrollIntoView`, whose rectangle becomes `scroll-margin`) and `onGloballyPositioned`.

## Gestures and keyboard

| Compose | On the page |
|---|---|
| `detectTapGestures(onDoubleTap, onLongPress)` | `click`, `dblclick`, `contextmenu` |
| `detectDragGestures`, `detectTransformGestures` | pointer events with `setPointerCapture`, `touch-action: none` on the element; `wheel` (with `ctrlKey` for a trackpad's pinch), listened to with `passive: false` |
| `draggable`, `anchoredDraggable` | the same, or `scroll-snap` when it is a carousel |
| `onKeyEvent` | `onKeyDown`, `preventDefault()` only for the keys handled |
| `focusRequester.requestFocus()` | `focus()`, with `preventScroll` when the scroll is handled |
| `HapticFeedback` | nothing |

What a pointer does, a keyboard must do: an area one drags takes `tabIndex(0)`, a name, and the arrow keys.

## Canvas and pictures

- A still drawing (chart, badge, map) → SVG in the page: sharp, selectable, colored by CSS.
- An animated scene → `<canvas>` with the scene of the common code. Size it in device pixels, draw from one `requestAnimationFrame`, and stop it when it leaves the screen or the page is hidden.
- `Brush.linearGradient` → `linearGradient(…)`, but in a box that is not square Compose's default direction is the diagonal itself, and CSS's `to bottom right` is not: `container-type: size` on the box, and in its `::before` `linear-gradient(calc(90deg + atan2(100cqh, 100cqw)), …)`; `Brush.radialGradient` → `radialGradient(…)`; `ColorFilter.tint` → `currentColor`, or `mask`.
- `AsyncImage` → `Img` with `loading="lazy"` (Chrome still loads some screens ahead: files at the size they are drawn, `srcset`, count more), `alt`, and a size known before it loads. `ContentScale.Crop` → `ObjectFit.Cover`, `Fit` → `Contain` (which enlarges, as `Fit` does; `ScaleDown` is `Inside`), `crossfade(true)` → 200 ms of opacity on `load`, unless `complete`.
- `AnimatedImageVector`, Lottie → an SVG with CSS animations when it is simple, else Lottie's web player, loaded late.

## Traps

- **Vertical margins collapse** in CSS and paddings of Compose add up. A column whose children keep their margins is a grid: `display(DisplayStyle.Grid).gridTemplateColumns { minmax(0.px, 1.fr) }`. Most wrong positions of a page come from there.
- **`if (selected) A() else B()`** makes a new element: the transition is lost and so is the keyboard's focus. One call site, whose modifiers change.
- `cssRule("[aria-checked=true] > &")` does not work: the suffix comes after the class. Write the rule from the parent: `cssRule("[aria-checked=true] > .child-class")`.
- An inline modifier beats the classes: what varies with a media query or a state is all in the `CssStyle`.
- `Column`, `Row` and `Box` of Kobweb bring classes of their own; on a link or a button, set `display`, `flexDirection` and `alignItems` in its style instead of borrowing them.
- A flexible child does not go under the width of its content: `minWidth(0.px)`; an icon shrinks: `flexShrink(0)`.
- `registerStyle("a, button") { focusVisible { … } }` puts the suffix on the last selector only, and every link is outlined: `:is(a, button)`.
- What is hidden and absolute still widens the page: `display: none`, not `opacity: 0`.
- A decoration in `::before`, positioned, is painted over the content that is not: `z-index: -1` on it, `isolation: isolate` on its parent.
- The last parameter of a component takes the trailing lambda: with `onRemove` after `onClick`, `Chip("x") { … }` compiles and the chip does nothing. Click every control once.
- A CSS shadow is cut under its box: behind a translucent face (a disabled button), paint it back.
- `clip-path` on an SVG `<g>` is measured from the drawing with its strokes: put it on the `<svg>`.

### Dialogs and fields

- The browser gives `<dialog>` a margin, a border, a padding and a `max-width` and `max-height` a little under the window: undo them all.
- **Compose rewrites every attribute of an element when one of them depends on a state**, and takes off those it doesn't know: the browser's own `open` goes from a `<dialog>` without `close()`, which leaves it hidden and still modal, the whole page dead under it. A changing attribute is written on the element itself (`element.setAttribute`). Same danger for `<details>` and a field's `value`. Open every dialog twice.
- `showModal()` focuses the first field, which opens a phone's keyboard: `tabIndex(-1)` and `focus()` on the dialog itself.
- A `<dialog>` that Compose removes gives the focus back to nobody: keep the element that opened it, and focus it.
- `popover="auto"` closes at the press, and the click that follows on its button opens it again: ignore a click within 250 ms of the close.
- Material's sizes are the content's: a sheet's 85 % is without its handle, a dialog keeps 280 to 560 px. Scrims: 32 % under Material's sheets, 60 % under a desktop `Dialog`.
- `field-sizing: content` ignores `rows`: `min-height` in `lh`.
- A field whose `value` is written again at each letter loses its caret; one with `defaultValue` alone opens with the caret at 0. Write the value only when it differs from the field's.

## Without equivalent

| Compose | What to do |
|---|---|
| `RenderEffect`, `RuntimeShader`, AGSL | CSS `filter` and `backdrop-filter`; else WebGL, if it is the point of the app |
| `BlendMode` in a `Canvas` | `mix-blend-mode`, or `globalCompositeOperation` |
| `movableContentOf` | one element moved by CSS (`order`, grid areas) |
| `SubcomposeLayout` | two compositions, or a measure then a composition |
| physics of a fling | the browser's scroll |
| system bars, window insets | `env(safe-area-inset-*)`, `theme-color`, `100dvh` |
