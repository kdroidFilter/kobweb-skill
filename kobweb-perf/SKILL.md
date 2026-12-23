---
name: kobweb-perf
description: Make a Kobweb site fast, by measure (export, Silk, script, Compose HTML, requests, server). Use when a Kobweb site loads slowly, freezes, stutters or trembles, when its bundle, cache, requests or API are to be optimized, when its speed is to be compared or benchmarked, or when judging how much load its server takes.
---

# Kobweb performance, by measure

The rule under all the others: **a gain exists once measured, before and after, on what the user waits for**. Until then it is an estimate, and is called one. Many promising ideas gain nothing, and many measurements are wrong. The figures given here are orders of magnitude, to rank the ideas: measure your own.

## 1. Name the slowness

| What the user sees | What it is | Read |
|---|---|---|
| Waits for content: first visit, new page, search | **waiting**: distance, requests in a row, weight, start of the script | [loading.md](references/loading.md) |
| Clicks don't answer, animations skip | **blocking**: tasks over 50 ms on the page's thread | [main-thread.md](references/main-thread.md) |
| Text or layout moves after it shows | **trembling**: placed too early, layout changed after paint | [main-thread.md](references/main-thread.md) |
| The API answers late even next to it, or under load | **the server** | [server.md](references/server.md) |

They don't stand in for one another: a lighter download that came in parallel shows nothing sooner, and shorter tasks don't bring the content. Work on the one the user complains about.

**Read [kobweb.md](references/kobweb.md) first**, whatever the row: what the export shows, what Silk costs at start, the script, Compose HTML. To write the code itself, the `kobweb` skill.

## 2. Measure before touching

[`scripts/measure.mjs`](scripts/measure.mjs) (Node 22+, Chrome, nothing to install; its head lists the options):

```bash
PERF=<this skill's folder>/scripts/measure.mjs
# when the content is really on screen, first and second visit, variants alternated
node "$PERF" load --text "words of the content" --runs 5 now=https://site/page new=http://localhost:8080/page
# the same as a phone; what the first visit asks, in time
node "$PERF" load --mobile --requests --text "…" now=https://site/page
# try a <link> on the live site, without deploying
node "$PERF" load --text "…" now=URL new=URL --head new='<link rel="preconnect" href="https://api…" crossorigin>'
# blocked time of each step of a scenario, on a slow device, with the functions responsible
node "$PERF" steps --cpu 4 --profile scenario.mjs http://localhost:8080
```

What makes a measurement count:

- **The production build**: the static export behind a server that compresses, as the host does. A development script is several times larger and holds code the release drops.
- **The end the user waits for**: the content seen on screen. A request twice as fast can change nothing there, when something else is waited for.
- **Real mouse events that must hit.** A script's click that misses reads as 0 ms. A step that finds nothing fails; a surprising 0 is checked with a screenshot.
- **Variants alternated, on a quiet machine**, 5 samples or more, median and spread. A build or an emulator running adds peaks. A difference smaller than the spread is no result: repeat it.
- **Like with like.** Never your compute time against another site's total time. Compare whole pages in a browser, on both sides.
- **All the main paths, after each change.** Speeding one up can slow another: moving a file to another origin removes the early connection it opened for the next request.
- **Every engine that matters.** A transition smooth in Chrome can be cut in Safari. Name what was not tested: Safari, a real phone.
- **The cause, by experiment.** Remove the suspect, or measure without it (a blank page, the previous version), before naming it. "It's the browser" and "it's the recording" are the usual wrong ones.

Done when the slow path has a figure for each case to improve (computer and phone, first and second visit), repeated twice within the spread.

## 3. Change one thing, largest share first

Split the figure into its parts (`--requests`, `--profile`) and take the largest. For a regression, measure the last versions in turn: it sits exactly at one of them.

The usual gains, in the order worth trying:

| Change | When | Order of magnitude |
|---|---|---|
| The content in the exported page, and in its first composition | a first visit shows a spinner or a blank | 0.2 s instead of 1 s on a phone |
| The loaded page kept as HTML and shown while the app starts ([`prerender.mjs`](scripts/prerender.mjs), see [kobweb.md](references/kobweb.md)) | that content comes from an API, and the start is long | 1 s instead of 4 on a phone |
| Fix the slow algorithm the profile names | one function owns the profile | 10 times and more |
| Ask together what is asked in a row | the API is far | a round trip each |
| Draw only what changes, a few items per frame | long lists, rich text | from seconds to nothing blocked |
| Keep the database's connections and statements | many small queries | server time divided by several |
| Ask on hover | links to content not loaded yet, with a mouse | 0.2-0.5 s per click |
| Serve shared static data from the CDN | it comes from a far API | the distance, on a fast network |
| Open the API's connection with the page (`preconnect`) | its first request comes late | 2-3 round trips, once |
| `silk-foundation` instead of `kobweb-silk` | none of Silk's widgets is used | up to 45 KB, and a third of an empty page's start |
| Split the script, one tag per part | one large bundle | longest startup task halved |

Before proposing an idea, read "Often without gain" at the end of its reference.

## 4. Verify and report

- Measure the same way after, then again **once deployed**: a deployment can succeed without the change.
- Undo what gained nothing, unless it is worth keeping for itself, and say so.
- Report before and after, with the conditions (device, network, samples, what wasn't tested) and what remains. When a figure given earlier was wrong, correct it openly.
- Write down in the project what was tried without gain, or it will be tried again.

Stop when nothing blocks at normal speed and what is left costs more in risk than it returns: 80 ms at CPU ÷ 4 are about 20 on a computer.
