# The design, written by the app

The app knows every value. A small `main` in the **reference's** sources, run by a `JavaExec` like it, writes them for the site: after an upgrade, the other copy has another Material. Commit what it writes, with its origin in the first line.

## Icons

`Icons.Filled.Search` exists only as Kotlin code. `writeIcons` ([`Vectors.kt`](../scripts/reference/Vectors.kt)) takes the icon names, runs them, and writes an `object Icons` with the same names, drawn as `<svg>` in the color of the text around it. List the names from the uses (`Icons.X.Y`), not from the imports only. Android vectors of `drawable/`: `MIGRATE/scripts/resources.mjs`.

`AutoMirrored` icons turn around in a page written from right to left: `:dir(rtl)` and `scale: -1 1`.

## Colors

Walk the color class by reflection (`kotlin-reflect`, `memberProperties`) and write one CSS rule per theme, one variable per property:

```css
:root[data-look=classic][data-paper=dark][data-accent=red]{--palette-surface:#1b1110;…}
```

One or two themes only: a Kotlin file with a `StyleVariable` per color and a `Modifier` per theme is typed, and enough. Schemes that are `private` in the app open in the reference's copy.

The site reads the variables and never asks which theme it is; choosing one sets attributes on `<html>`, from the head's script before the first paint. A scheme computed from a color of the user: the same algorithm runs in the page (`material-color-utilities`).

An app that changes **look** and not only colors (Material and another) has the look as an attribute too. Each component is one composable of the site with a style per look, never two pages.

## Shapes

`MaterialShapes`, `RoundedPolygon`: `Morph(from, to).asCubics(0f)` and `(1f)` give two paths with the same commands. Written as `clip-path: path("…")`, a CSS transition goes from one to the other, as the app's morph does. The path is in pixels: one per size drawn.

## Text styles

Each style of the theme: size, line height, weight, tracking. Write the line height **as drawn**, measured by a `TextMeasurer` in the same program (the height of two lines less the height of one): a style of 44 can be drawn 45, when its font is taller.

## Fonts

An app without a font of its own uses the system's, which Skia and Chrome space differently (one title of 36 px: 666 px wide against 609). Name it, or give both sides the same font file for the time of the comparison.

[`scripts/fonts.py`](../scripts/fonts.py): `woff2`, one file per alphabet with its exact `unicode-range`, so that a page loads only the letters it shows; variable fonts keep their weight axis only. Fonts of several megabytes (Chinese, Japanese, Korean) stay with the system. Check each font's license for the web.

Line heights are the first difference: Chrome rounds a font's ascent and descent apart, Compose their sum. A line is as high as the larger of its `lineHeight` and the font's own; compare a title of each size before the screens.

## Texts

A Gradle task turns each `strings.xml` into a JSON file; a page loads the one of its language, which holds the English text of each missing key. Undo Android's escapes (`\'`, `\n`, `\u…`); plurals through `Intl.PluralRules`. `values-pt-rBR` is `pt-BR`.

Open the site in **each** language once: a missing file is a blank page, and a development server answers a missing JSON with an HTML page and the status 200.

## Third-party composables

A Markdown view, a code block, a chart bring their own typography, not the app's: read the values they are given, then their defaults, in their sources. The page of the reference shows which one won.
