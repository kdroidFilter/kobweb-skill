# Blocking and trembling: the page's thread

A task over 50 ms delays the answer to a click. Measure at normal speed and at CPU ÷ 4, summing what exceeds 50 ms ("blocked"). Profile an **unminified** production script: names make the profile readable.

## Find it

In the order it usually pays:

1. **An algorithm**: one function owns the profile. A date library that walks every year, a table parsed whole for one entry, large objects hashed again at each read.
2. **Drawn for nothing**: count what is drawn again on a click. One new object or lambda given to a context at each render redraws everything that reads it.
3. **Too much at once**: a whole document, a whole list, every style registered at start.
4. **Forced layout**: a size read after a write, in a loop. Read everything, then write everything.
5. **Many small things**: exceptions thrown by the thousand, each building its stack.

## Fix it

- **Cut long work into tasks.** A loop yields every 8 ms or so, through `scheduler.yield()` or a timer: microtasks stay in the same task. Pure computation can go to a worker, when copying its data costs less.
- **Draw a few items per frame**, those in sight first, then the rest. Adapt the number to the device: halve it when frames come late (over 34 ms), raise it when on time. What isn't drawn yet keeps its place with an estimated height, then with its real one, kept for the next visit: coming back to a long list is then immediate, and lands where it was left.
- **A scroll restored too early is lost**: a page that waits a frame for its state is still too short, and the browser clamps it to the top. Set it again from a `ResizeObserver` on the body, until it is reached or the visitor scrolls.
- **Heavy parts of a page on frames of their own**: the frame of the page, then its content, then each side panel.
- **Long lists grow as they scroll**, or are virtual.
- **Let what is out of sight rest**: `content-visibility: auto` once laid out, with its true height kept (`contain-intrinsic-block-size: auto …`), so opening a dialog lays out one screen. Set before the first layout, it can make the scroll jump.
- **The screen that leaves**: freeze what it doesn't show (fixed height, `content-visibility: hidden`) before animating it.
- **Startup**: the script's parts, then the app's start, in separate tasks.

## Trembling, transitions

- Set the target of a jump **before** asking its content, and place it in the frame it is inserted (a `MutationObserver` runs before paint). Keep room below it: with too little content under it, the scroll is clamped, then corrected in sight.
- Scroll in whole pixels: a fractional scroll or `translate` on the scroller makes letters tremble.
- Start an animation once the new screen is drawn, or a slow engine has finished it before its first frame. On heavy pages, advance it frame by frame with a bounded step, so that it waits rather than skips.
- Show a spinner after about 250 ms, not at once.
- Judge by film: compare each frame with the one before. In a smooth fade the largest change stays near the average; a jump is twice that.
- In a hidden tab `requestAnimationFrame` stops: measure and test in a visible page.

## Often without gain

| Idea | Why |
|---|---|
| Webpack's `splitChunks` against long compile tasks | module functions still compile on the thread |
| Rolldown's `maxSize` | can make circular parts: check the output |
| Fewer gradients, masks or preloads | seldom the cause: remove them in the browser and measure first |
| Two screens alive to split one short transition | a risk of bugs for a few real milliseconds |

Chrome stores a script's compiled code early in its life, once per version: a long task on the second visit that never comes back is that. Splitting the script shortens it.
