# Kobweb skills

Five skills that teach AI coding agents, such as Claude Code, to work with [Kobweb](https://github.com/varabyte/kobweb). Checked against Kobweb 0.26. Unofficial.

| Skill | What it is for |
|---|---|
| [`kobweb`](kobweb/SKILL.md) | Writing idiomatic Kobweb: typed styles instead of raw CSS, widgets, pages and layouts, build and export, API routes, and the common traps |
| [`kobweb-perf`](kobweb-perf/SKILL.md) | Making a Kobweb site faster: measure it, find what is slow (export, Silk, script, Compose HTML, requests, server), fix it, measure again |
| [`kobweb-migrate`](kobweb-migrate/SKILL.md) | Turning a Compose web app (Compose Multiplatform on a canvas, or Compose HTML) into a Kobweb website: the logic and view models shared, each screen a real page, the look and the animations compared frame by frame with the original |
| [`kobweb-port`](kobweb-port/SKILL.md) | Making a first website of a Compose app that has none (Android, desktop, iOS): what a browser can do of it, the view models and data compiled for the browser, the design exported by the app itself, each screen compared with the app drawn off screen |
| [`kobweb-pwa`](kobweb-pwa/SKILL.md) | Making a Kobweb site an installable app that works offline: manifest, service worker, a cache by the hash of each file, and the proof that every update reaches the visitors |

## Examples

Two real apps turned into Kobweb websites with these skills, by Claude Opus 5.6. Unofficial demos; the code is on the `kobweb` branch of each fork.

| App | Skills | Original | Kobweb website | Code |
|---|---|---|---|---|
| KotlinConf, by JetBrains | `kobweb-migrate` + `kobweb-perf` + `kobweb-pwa` | [Compose web app, on a canvas](https://jetbrains.github.io/kotlinconf-app/) | [Open](https://kdroidfilter.github.io/kotlinconf-app/) | [Fork](https://github.com/kdroidFilter/kotlinconf-app/tree/kobweb) |
| Komi Store | `kobweb-port` + `kobweb-perf` + `kobweb-pwa` | [Android and desktop app](https://github.com/komi-store/komi-store) | [Open](https://kdroidfilter.github.io/komi-store/) | [Fork](https://github.com/kdroidFilter/komi-store/tree/kobweb) |

## Install

Paste this to your agent, and it installs them itself:

```
Install the Kobweb skills from https://github.com/kdroidFilter/kobweb-skill: clone the repository in a temporary folder, copy its `kobweb`, `kobweb-perf`, `kobweb-migrate`, `kobweb-port` and `kobweb-pwa` folders to your skills folder (`~/.claude/skills/` for Claude Code), replacing any older version of these five only, then check that the five SKILL.md files are there and tell me how to use them.
```

Or by hand, for Claude Code:

```bash
git clone https://github.com/kdroidFilter/kobweb-skill.git
mkdir -p ~/.claude/skills
cp -R kobweb-skill/kobweb kobweb-skill/kobweb-perf kobweb-skill/kobweb-migrate kobweb-skill/kobweb-port kobweb-skill/kobweb-pwa ~/.claude/skills/
```

To have them in one project only, copy them to its `.claude/skills/` folder instead.

## Use

Claude picks the right skill by itself. You can also call one:

```
/kobweb review the styles of this page
/kobweb-perf the home page is slow on a phone
/kobweb-migrate make a website of this Compose web app
/kobweb-port give this Android app a website
/kobweb-pwa make this site installable and usable offline
```

## Tools

They run on Node and need nothing else to install; the skills use them, and so can you.

**Convert CSS to Kobweb code**, as a first draft to finish by hand:

```bash
node kobweb/scripts/css2kobweb.cjs styles.css
```

**Measure when a page's content is on screen**, on a simulated phone (Node 22+ and Chrome):

```bash
node kobweb-perf/scripts/measure.mjs load --mobile --text "words of the page" site=https://example.com
```

**Show each page's loaded content while the app starts** (Node 22+ and Chrome; copy it with its config into the site's module, run it after the export):

```bash
node site/prerender.mjs
```

**Compare two versions of an app**, canvas or not, screen by screen and animation by animation (Node 22+ and Chrome; its head describes the scenario):

```bash
node kobweb-migrate/scripts/compare.mjs shoot scenario.mjs --side before --url http://localhost:8301
node kobweb-migrate/scripts/compare.mjs shoot scenario.mjs --side after --url http://localhost:8302
node kobweb-migrate/scripts/compare.mjs diff shots/before shots/after
node kobweb-migrate/scripts/compare.mjs motion shots/before shots/after
```

**Draw a Compose app without a window**, driven over HTTP by the same scenario, on the JVM: [`ReferenceServer.kt`](kobweb-port/scripts/reference/ReferenceServer.kt) in the app's test sources, then:

```bash
node kobweb-migrate/scripts/compare.mjs shoot scenario.mjs --side before --url compose://localhost:8501
```

**Find the regular expressions that a browser refuses** in the code shared with it:

```bash
node kobweb-port/scripts/regexes.mjs core/data
```

**Prove that a site with a service worker updates itself**, new versions published while it is open, one of them broken (Node 22+ and Chrome):

```bash
node kobweb-pwa/scripts/pwa-test.mjs site/.kobweb/site about
```

**Convert a `composeResources` folder**: vectors to SVG or Kotlin, strings and plurals to Kotlin:

```bash
node kobweb-migrate/scripts/resources.mjs
```

## Rebuild the CSS converter

`css2kobweb.cjs` is [css2kobweb](https://github.com/opletter/css2kobweb) by opletter, compiled for Node with the command line of `css2kobweb-cli/`, which lists what the conversion loses.

1. Copy css2kobweb's `parsing/src/commonMain` to `css2kobweb-cli/src/commonMain`.
2. In `css2kobweb-cli`, run `gradle jsProductionExecutableCompileSync`.
3. Copy `css2kobweb-cli/build/compileSync/js/main/productionExecutable/kotlin/css2kobweb.js` to `kobweb/scripts/css2kobweb.cjs`, keeping the comment at the top of the file.

## License

[MIT](LICENSE). `css2kobweb.cjs` is under MIT too, Copyright (c) 2023 opLetter ([license](kobweb/scripts/css2kobweb.LICENSE)), and includes the Kotlin standard library (Apache 2.0).
