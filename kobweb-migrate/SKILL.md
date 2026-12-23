---
name: kobweb-migrate
description: Migrate a Compose web app to a Kobweb website. Use to turn a Compose Multiplatform for Web app (wasmJs or js, drawn on a canvas) or a Compose HTML app without Kobweb into Kobweb pages, or to add a Kobweb site to a Compose Multiplatform project.
---

# From Compose web to Kobweb

The result is a website, not a picture of the app: an address per screen, real links, the browser's Back, text to select, native fields, and the same look, measured. The original app keeps working beside it all along: it is the **reference** for every size, color and movement.

The rule before all others: **extract first, draw second**. Everything that draws nothing, view models included, moves to common code that both apps use. The site only draws it. Code written twice is a step skipped.

The `kobweb` skill says how to write the site's code; read it before step 3. `kobweb-perf` says how to measure its speed. If they are missing: https://github.com/kdroidFilter/kobweb-skill.

**An app already written with Compose HTML** (`Div`, `Span`, `StyleSheet`): follow [compose-html.md](references/compose-html.md) instead of steps 2 to 6, then come back for step 7.

## 1. Inventory

Work on a branch or a copy. Compile every target of the original first, to know which ones compiled before you. Then build it for production and serve it as it is; keep that build: it is the reference to the end. When its sources hold a layout that the web app never shows (the phone's, often), serve a second build that shows it: it is the reference of the site's narrow windows.

Then write the list, from the sources:

- every **screen**, with its parameters and how it is reached;
- every **state** of each: loading, empty, error, open menu, dialog, selection, long text;
- every **animation** and **gesture**, with its spec;
- the window sizes and what changes at each, the themes, the languages, and which design system draws it: Material 2, Material 3, the app's own;
- what is stored, asked of the network or of the platform;
- every library: does it draw? does it have a `js` target?

Done when each `@Composable` that is a screen, each `NavHost`/`NavDisplay` entry, each `animate*`, `AnimatedVisibility`, `AnimatedContent`, `pointerInput` and `Canvas` of the sources is in the list.

## 2. Extract the common code

Read [shared-code.md](references/shared-code.md). Two modules come out of the app's: one without UI (models, repositories, view models, routes, formats, rules of display, geometry), one with the Compose UI. The site will depend on the first only.

Done when: the module without UI has a `js` target and compiles for all the others; neither it nor its dependencies reach `compose.ui`, `compose.foundation` or `components-resources`; the original app builds, passes its tests and looks the same; and no rule is left in the UI module that the site would have to write again. Commit.

## 3. Set up the site

Read [setup.md](references/setup.md): Gradle, resources, colors, text styles, theme before the first paint. Text styles come first: one pixel wrong in them is wrong everywhere.

Done when a page shows each text style in light and dark, and its measured heights equal the reference's. With one or two screens, those screens are that page.

## 4. Pages and navigation

Read [navigation.md](references/navigation.md). Give every screen its address, write the layout they share, and put in each page its view model and its raw state, before any styling.

Done when, for each screen of the inventory: its address opens it directly, a link leads to it, Back returns to where the previous one was scrolled, the keyboard goes on from the new page, and its title is the document's.

## 5. Screens

Read [mapping.md](references/mapping.md) first, then port one screen at a time, starting with the shared components. Read the source of each composable, down to its modifiers' order: a value guessed from a picture is a value to redo.

For each screen, before the next: compare it with the reference (step 7's script, that state alone), use it with real clicks and with the keyboard alone, check the console.

Done when every screen and state of the inventory is drawn and used.

## 6. Movements

Read [motion.md](references/motion.md). Port each animation of the inventory with its spec, the tooltips, hovers and presses too.

Done when each one has been compared frame by frame.

## 7. Compare, and name what is left

Read [compare.md](references/compare.md). [`scripts/compare.mjs`](scripts/compare.mjs) (Node 22+, Chrome, nothing to install) drives both apps through one scenario, with the same clock and the same network answers, and measures pictures and animations. [`scripts/checks.mjs`](scripts/checks.mjs) is a second scenario to fill, for what pictures don't show: names, Tab, dialogs, Back, the API down.

Run every state in every variant: wide and narrow, light and dark. Then every animation.

Done when each remaining difference has a name and a reason (a rounding of the engine, a choice of the web, a bug of the original), no console error is the site's own, and every feature of the inventory works. "Close enough" is not a reason.

## 8. Measure and report

Export the site, serve both production builds with [`scripts/serve.mjs`](scripts/serve.mjs), and open directly one address of each kind. Then `compare.mjs load` gives the bytes and the time until the content is on screen, canvas included, first and second visit, computer and phone (`--slow`). Build nothing meanwhile. Where the site is slower than the original, find why with `kobweb-perf`: usually a long list that Compose drew lazily and the page composes whole. Then look at the pictures' bytes: files several times larger than they are drawn often outweigh all the rest.

Report: how to run both, what is shared, the figures, the differences left with their reasons, what was not tested (another browser, a real phone).
