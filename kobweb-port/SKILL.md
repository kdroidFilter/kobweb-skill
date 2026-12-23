---
name: kobweb-port
description: Make a Kobweb website from a Compose app that has no web version. Use to turn an Android, desktop or iOS app (Compose Multiplatform or Jetpack Compose) into a website, or to give such an app a web edition that shares its view models.
---

# From a Compose app to a first website

The app runs on phones and computers; nothing of it has ever run in a browser. The result is its web edition: the same view models and data layer, compiled for the browser, drawn as real pages that look like the app, measured. The app itself keeps working and calls the code it now shares.

It differs from [`kobweb-migrate`](https://github.com/kdroidFilter/kobweb-skill), for apps already on the web, at both ends: the common code has to **learn the browser** first, and the **reference** has to be built, since no browser can show the original. The middle is the same, and this skill sends to its references: have both, `kobweb`, and `kobweb-perf`, side by side. `MIGRATE` below is the folder of `kobweb-migrate`.

The rule before all others: **the site draws, the app decides**. A rule, a format, a choice of file written twice is a step skipped.

## 1. What the site will be

Read [scope.md](references/scope.md). Read the app and write the list of `MIGRATE/SKILL.md` step 1 (the list only: there is no web build to serve), then sort every feature: **as is**, **another way** in a browser, **left out**. Try the server from a browser's origin now: a refusal there decides what the site can be.

Done when each feature of the inventory has its column and its reason, each host its CORS answer, and each secret of the app its place. What removes a main feature is the user's decision: ask before step 2.

## 2. The reference

Read [reference.md](references/reference.md). Draw the app without a window, driven over HTTP by the script that will drive the site, with recorded answers and a storage of its own. One reference per platform look: the computer's, the phone's.

Done when `compare.mjs shoot … --side before` gives a picture of every screen, in every theme, twice the same, and no request writes anywhere. Keep it in a copy of the original, made before any upgrade: another version of Compose draws other pixels.

## 3. The common code learns the browser

Read [browser-target.md](references/browser-target.md). Add the `js` target from the bottom up: models, data, view models. Move the view models and their texts out of the UI modules.

Done when: `compileKotlinJs` passes for each shared module, [`scripts/regexes.mjs`](scripts/regexes.mjs) refuses nothing, the app compiles for **all** its platforms, its tests pass, and nothing shared reaches `compose.ui`. Then start the real dependency graph in a blank page and load the first screen's state: compiling proves little. Commit.

## 4. The design, taken from the app

Read [design.md](references/design.md). Programs in the app's own build write its icons, colors, shapes, fonts and texts for the site: hundreds of values nobody copies by hand.

Done when the generated files hold every theme, every language and every icon of the inventory.

## 5. The site

Set up the module (`MIGRATE/references/setup.md`), then the shell both looks share, then the shared components, then one screen at a time (`MIGRATE/references/navigation.md`, `mapping.md`, `motion.md`; [reference.md](references/reference.md), "The loop"). An app's back stack becomes addresses: its deep links are a good start for them, and the events its view models send to their parent (`Output`, route classes) become links.

For each screen, before the next: `compare.mjs layout` until the texts are in place, the pictures side by side, **a click on every control** (`checks.mjs`, beside `compare.mjs`, is an example to fill), each in the browser's own terms (a link opens in a new tab, Escape closes, the keyboard reaches it).

Done when every screen and state of the "as is" and "another way" columns is drawn, used, and measured in every variant.

## 6. Compare, name, measure

`MIGRATE/SKILL.md` steps 6 to 8, against the reference. Also what only a first website has to prove:

- another language than the first one, one that is written from right to left if the app has it;
- a visitor without an account, and one who comes back;
- an address opened directly, for something nobody could know at build time;
- the real server, from the site's real address. [`scripts/try.mjs`](scripts/try.mjs) lets a person use the site on recorded answers until the server takes that address.

Done when each difference left has a name and a reason, the app's builds and tests pass again, and the report says how to run both, what is shared, what was left out, what the server must change, the figures, and what was not tested.
