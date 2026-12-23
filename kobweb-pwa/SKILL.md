---
name: kobweb-pwa
description: Make a Kobweb site an installable app (PWA) that works offline and never keeps an old version. Use to add a manifest, a service worker, an offline mode or a cache to a Kobweb site, or when visitors of one still get the previous version after a deployment.
---

# A Kobweb site as an installable app

The rule under all the others: **a file is cached under the hash of its content**. Kobweb's script keeps its name (`/<name>.js`) from one export to the next, so a cache by address serves yesterday's script with today's page. Here each version of the worker carries the hash of every file, takes nothing else from its cache, and is installed whole or not at all.

[`scripts/pwa.mjs`](scripts/pwa.mjs) writes that worker after the export; [`scripts/pwa-test.mjs`](scripts/pwa-test.mjs) proves that updates arrive. Both need Node 22+ only, and Chrome for the test. The site must be a static export, over https (or localhost).

## 1. What is there

Look for a manifest, a service worker (`grep -rn "serviceWorker" --include=*.kt --include=*.js --include=*.kts`), and what the existing worker does besides caching: notifications, messages.

- `pwa.mjs` keeps the code of a worker it finds at `/service-worker.js`, after its own. Take the old **cache** out of it (its `fetch`, `install` and `activate` handlers), leave the rest.
- A worker already online under another address stays in charge of its visitors: keep that address (rename in `pwa.mjs`), or publish there a worker that unregisters itself.

Done when each thing the old worker did is kept, replaced, or named as dropped.

## 2. The manifest

`src/jsMain/resources/public/manifest.webmanifest`, or the manifest the site already has, completed: one file, one `<link>`. All its addresses relative (`"start_url": "./"`, `"scope": "./"`, `"src": "icon-192.png"`): it then works at the root and under a base path. `name`, `short_name`, `display: standalone`, `background_color` and `theme_color` of the site, icons of 192 and 512 px, and a third with `"purpose": "maskable"`: opaque to its edges, the drawing inside the middle 80 %. The 192 px one is opaque too, as iOS fills holes with black. Without an image tool, draw the three on a canvas in headless Chrome.

```kotlin
kobweb.app.index.head.add {
    link(rel = "manifest", href = basePath.prependTo("/manifest.webmanifest"))
    link(rel = "apple-touch-icon", href = basePath.prependTo("/icon-192.png"))
}
```

Look at the three icons.

## 3. The worker

Copy `pwa.mjs` and [`pwa.config.mjs`](scripts/pwa.config.mjs) into the site's module and fill the config. Every page, script and style is kept from the first visit; the visitor pays for the rest of `core`, so add the main fonts and the small pictures that every page of a kind draws, those the home doesn't show included. Big pictures are kept once seen. Then, after each export and as the **last** step (what changes a file afterwards breaks its hash):

```bash
node site/pwa.mjs
```

After a change of the config, run it again on the same export. Put it in the script or workflow that publishes.

What the visitor gets:

| When | What happens |
|---|---|
| Any page, second visit | From the cache at once, without the network |
| New version, page just opened | Downloaded beside the old one, checked, shown by a reload within a second or two |
| New version, page in use | Nothing moves; the next link they follow loads it |
| Site left open | Checked each hour and each time it comes back in front |
| Publication half done, file missing | Not installed: the last good version stays, the browser tries again |
| An address without its own file, as a dynamic route | `404.html`, as the host does |

Data has its own cache, network first. Never list there an API that answers per account: requests with an `Authorization` header are left alone, cookies aren't seen.

A page asks for its data through the app's own code: offline, what the app does without an answer still shows. Look at it in step 4.

## 4. Prove the update

```bash
node <this skill's folder>/scripts/pwa-test.mjs site/.kobweb/site about
```

`about`: a page the home links to. A third argument gives the `localStorage` of a known visitor as JSON, when a new one is sent elsewhere (`'{"onboardingComplete":"true"}'`). It publishes three new versions while the site is open, one of them broken, with ten minutes of browser cache on every file, then cuts the network.

Done when no line says `FAILED`, twice in a row. A failure is a visitor stuck on an old version: find its cause before publishing.

`ok` speaks of the script and the text, not of pictures. So also, offline after a single visit of the home, open one page of each kind, never visited, and look at it: broken pictures, fonts, lists left empty.

## 5. Publish and check

```bash
node site/pwa.mjs check https://example.com/
```

It compares every file the host really serves with its hash; try it first on a static server of your own. One that says `blocks the update` means that **no visitor will ever get this version**; the others are only missing offline. A host that rewrites pages (minifier, injected analytics, "optimized" pictures) must stop doing it, and a CDN may only need a minute.

Then in a browser, on the real address: no installability error (`Page.getInstallabilityErrors` over CDP, or DevTools › Application), and the pages offline. Say what wasn't tested: Safari, a real phone.

## Traps

- **`register()` checks nothing** when the worker is known: the browser looks for a new one when it likes, minutes later at times. `pwa.mjs` calls `registration.update()` at each opening; keep that line.
- **Caches belong to the origin**, shared by every site of `<user>.github.io`: they are named after the site's address, and only its own are cleaned.
- **Pictures of other hosts** asked without CORS are opaque: each can count for megabytes of the quota. They are asked with CORS, and left out of the cache when the host refuses it.
- **`kobweb run` has no worker**: the export only. On the port of a tested export, a worker stays behind and serves the old site: test on another port, or in a private window.
- **To remove it all** one day, publish at the same address a worker that deletes its caches and unregisters: deleting the file leaves it with some visitors.
