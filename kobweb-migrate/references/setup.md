# The site's module

The `kobweb` skill's `build.md` has Gradle, `conf.yaml`, the head and the export. What a migration adds:

- Kobweb's Gradle plugin, Kotlin, the Compose runtime and `html-core` must agree. Take the project's Kotlin version, then the Kobweb version built for it ([COMPATIBILITY.md](https://github.com/varabyte/kobweb/blob/main/COMPATIBILITY.md)), then override the Compose artifacts to the version the common module uses.
- With an older Kobweb than the `kobweb` skill's, some of its APIs are missing: the sources jar on Maven Central (`…-js-<version>-sources.jar`) decides.
- The path of the script in `conf.yaml` depends on Kobweb's version: `build/kotlin-webpack/js/developmentExecutable/<name>.js` in 0.24 and 0.25, `build/kobweb/bundle/…` in 0.26.
- `silk-foundation` alone (`com.varabyte.kobweb:silk-foundation`): the app brings its own widgets. Then `<html>` **must** carry the class `silk-light` or `silk-dark`, even in an app of one theme: every `CssStyle` is written under it, and without it none applies, silently. `SilkApp` used to put it.

```kotlin
@App
@Composable
fun AppEntry(content: @Composable () -> Unit) {
    KobwebApp {
        SilkFoundationStyles()
        content()
    }
}
```

- Kobweb reads the head's inline scripts as XML: a script with `&` or `<` stops the build. Write them without, or serve the script as a file.
- Ktor's JS engine looks for `process`: `window.process = { env: {}, release: {} }` in the head.
- The incremental compiler sometimes fails with a `NullPointerException`: run it again before looking for a mistake.

## Resources

[`scripts/resources.mjs`](../scripts/resources.mjs) converts `composeResources` folders: Android vectors to SVG (files, or Kotlin data for the icons that take the text's color), pictures and fonts copied, strings and plurals to an `object Strings`. Its head lists the options.

- Only pictures and fonts, no vector nor string: skip the script. A Gradle `Sync` task from the original folder, given to `resources.srcDir(…)`, avoids a second copy in the repository.
- **Fonts**: read the `weight` given to each `Font(…)`, not the file's name. Without it all are Normal: the first one draws every text, and bold is made from it.
- **Bitmaps** without a size: Compose shows a file of `drawable/` with one pixel per *device* pixel, half the size on a dense screen. `srcset="x.png 1x, x.png 2x, x.png 3x"` does the same.
- Strings with line breaks, with a space at an end or two in a row, need `white-space: pre-wrap`.
- Plurals: `Intl.PluralRules`, declared as an `external class`. On a `dynamic`, Kotlin's `.let` calls a JavaScript method of that name.

## Units

`sp` → `rem` (size / 16), so that the reader's text size counts. `dp` → `px`.

```kotlin
val Int.sp get() = (this / 16.0).cssRem
```

## Colors

An app of one theme only needs plain `val`s, and `silk-light` on `<html>`.

Each color of the theme is a `StyleVariable`, set on `:root` for light, on `:root.silk-dark` for dark, and on any element whose content has a theme of its own. Components read the variable and never ask which theme it is.

```kotlin
object Palette {
    val Background by StyleVariable<CSSColorValue>()
    val PrimaryText by StyleVariable<CSSColorValue>()
}

@InitSilk
fun initPalette(ctx: InitSilkContext) {
    ctx.stylesheet.layer(SilkLayer.BASE) {
        registerStyleBase(":root") {
            Modifier.setVariable(Palette.Background, Color.rgb(0xFFFFFF)).setVariable(Palette.PrimaryText, Color.rgb(0x19191C))
        }
        registerStyleBase(":root.silk-dark") {
            Modifier.setVariable(Palette.Background, Color.rgb(0x19191C)).setVariable(Palette.PrimaryText, Color.rgb(0xFFFFFF))
        }
    }
}
```

`Color(0xAARRGGBB)` → `Color.argb(0xAARRGGBB)`. In Kobweb 0.26 `Color.rgba(0xRRGGBBAA)` loses its transparency when red is 0x80 or more.

**The theme before the first paint**: a script in the head reads the stored choice, or the system's, and puts `silk-dark` or `silk-light` on `<html>`; the `@InitSilk` function takes the initial color mode from that class. Without it a dark page flashes white.

## Text

By default Compose cuts the extra line height above the first line and under the last one (`LineHeightStyle.Default`, `Trim.Both`). `text-box` makes the same cut, to the same pixel:

```kotlin
fun textStyle(size: Int, lineHeight: Int, weight: FontWeight = FontWeight.Normal): Modifier =
    Modifier.display(DisplayStyle.Block).fontSize(size.sp).lineHeight(lineHeight.sp).fontWeight(weight)
        .styleModifier { property("text-box", "trim-both text") } // no type for text-box

val BodyTextStyle = CssStyle.base { textStyle(16, 24) }
```

- **Read the theme's `lineHeightStyle`.** Material 3's own typography cuts nothing (`Alignment.Center`, `Trim.None`): plain CSS line height, without the `text-box` line. Custom `TextStyle(…)` take Compose's default. No `lineHeight` in the theme: the font's own, each line rounded up to a whole pixel; read it on the reference and write it.
- Firefox has no `text-box` yet: a few pixels more around each text there.
- Chrome forgets the cut at the end of a clamped text (`-webkit-line-clamp`) that is itself a flexible item: put it in a `Div` that is the item.
- `-webkit-font-smoothing: antialiased`: Skia smooths in gray, macOS thickens.

## Reset

Undo the browser's styles in `SilkLayer.RESET`: `box-sizing: border-box` everywhere, margins of headings, paragraphs and lists, `font: inherit` for headings, buttons and fields.

Your own **base element styles** (a link without underline, a button without a look, a card that is a link) go in `@CssLayer("component-styles")`, the layer under the styles that specialize them. In one layer, the order of names decides who wins.
