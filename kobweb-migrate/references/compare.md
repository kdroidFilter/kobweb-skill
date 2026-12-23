# Comparing with the reference

`scripts/compare.mjs` has five modes, described in its head: `shoot` (takes both sides through a scenario), `layout` (the texts that moved, in pixels: the fastest way to the first wrong height), `diff` (measures pairs of pictures), `motion` (measures animations frame by frame), `load` (weight and time to content). `scripts/serve.mjs DIR PORT [base]` serves a production build.

```bash
S=<this skill's folder>/scripts
node $S/compare.mjs shoot scenario.mjs --side before --url http://localhost:8301 --replay fixtures
node $S/compare.mjs shoot scenario.mjs --side after  --url http://localhost:8302 --replay fixtures
node $S/compare.mjs diff shots/before shots/after
```

## The scenario

One file, the states of the inventory as functions. `page.side` tells where the two sides differ: the address, seldom a gesture.

- **Same data.** `--replay DIR` records the answers of the listed hosts once and gives them to both sides. Everything but a GET is answered on the spot: a test never writes to a real server.
- **Same time.** Fix the clock the app believes through `answer` or its own setting, or "now" moves between two runs.
- **A variant shows what it is called.** Two variants with exactly the same figures are the same one: a dark theme with a setting of its own stayed light on both sides. Look at one picture of each before measuring.
- **`open` writes the variant's storage again**: to test what a visitor finds the next time, `evaluate('location.reload()')`.
- **Real events.** Clicks go through Chrome's mouse. A target is a point, a CSS selector or a text of the accessibility tree, which Compose gives for its canvas too. A text can be on screen twice: give the point then.
- **The pointer rests** out of everything after each click (`away()`), or one side is hovered and the other is not.
- **Wait for a text**, then for the network, then for the animations. A picture taken on a busy machine shows a moment, not a state: before looking for the cause of a surprising difference, take it again alone.
- **Scrolled parts**: `bring('a title', 120)`, on both sides. The same wheel never goes as far in Compose and in a page.
- **The site's side is the export**, not the development server: live reload keeps a request open, and each picture waits for it.
- **One Chrome per state**, eight at once at most.
- A variant whose reference is another build names it: `urls: { before: 'http://localhost:8304' }`.

Traps of the canvas app: a wheel distance is divided by the screen's density; it scrolls only when the pointer is over its content; a deep link may stack its screen over the start one, with another bar than the real path.

## Reading `diff`

`moved` is the share of 4 px blocks whose average color differs: it ignores how two engines smooth a letter, and sees what moved. Then look at the pictures, side by side, for each state, whatever the figure: a missing icon is 0.1 %.

| Seen | Usual cause |
|---|---|
| Everything under a point is shifted by the same amount | one height wrong at that point: margins that collapse, a text not cut, a border counted twice |
| The shift grows down a list | the item's height; find the first edge that differs, not the last |
| Cells of a grid shifted by less than a pixel | Compose rounds each cell to a whole pixel, CSS does not. Prove it at a width that divides evenly: the difference goes |
| A half pixel at density 2, none at density 1 | Skia rounds the lines' height up to device pixels: compare long texts at `--scale 1` |
| Lines break elsewhere | glyph widths, a pixel per line: name it. First make sure that the width of the block is the same |

Expect 1 to 3 % on texts from the smoothing alone, more on a page of small text; the pictures say which it is.

**A shared component changed for one screen: shoot them all again.** Fixing a chip on one page widened it on every card of another, by 4 px, which 0.3 % of moved blocks hid and `layout` showed.

## Frame by frame

`page.clock.freeze()` stops the page's time (timers, `requestAnimationFrame`, `Date`, CSS and Web animations), `page.frames(name, { count, step, clip, start })` takes one picture per step. The same frame is then the same instant on both sides.

```js
await page.clock.freeze();
await page.frames('tooltip', { count: 14, clip: [1100, 0, 180, 80], start: () => page.hover([1256, 24]) });
await page.clock.advance(1600);
await page.frames('tooltip-back', { count: 14, clip: [1100, 0, 180, 80], start: () => page.away() });
await page.clock.release();
```

`motion` prints the progress of each side in percent at each instant, the lag between the two, and how far apart they stay once the lag is taken off. One or two frames early is the site's normal: Compose draws a change on the next frame. A different shape is a wrong curve or a missing movement. It also draws both sides one above the other in `strips/`: look at each, whatever the figures.

- A canvas takes the first `hover` as an entrance, not a move: for what follows the pointer, hover twice.
- A view transition starts on a real frame, whatever the clock: begin to count one frame after the click, and don't trust its first picture.

Do the way back too: an exit rarely has the enter's spec. Tooltips, hovers and presses are animations.

## Weight and time

`load` films the opening of the scenario's variant: a canvas has no text nor element to wait for, so the content is there when the picture is within 2 % of the last one. Choose an address that comes to rest: an endless animation or a carousel has no last picture. The content's time includes its entrance animation. The pictures are kept in `shots/load`: look at them before believing a figure, and look for what comes, goes and comes back, which nothing else shows.

## What usually remains

Name each one that applies, with its figure, after checking that it is really that:

- the smoothing and the widths of letters (Skia, the browser);
- the half pixels of a dense screen;
- `text-box` missing in Firefox;
- the browser's own smooth scroll and wheel;
- a page change without the app's crossfade, which would delay each link;
- bugs of the original that the site does not copy.
