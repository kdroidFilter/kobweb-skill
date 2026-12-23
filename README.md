# Kobweb skills

Two skills that teach AI coding agents, such as Claude Code, to work with [Kobweb](https://github.com/varabyte/kobweb). Checked against Kobweb 0.26. Unofficial.

| Skill | What it is for |
|---|---|
| [`kobweb`](kobweb/SKILL.md) | Writing idiomatic Kobweb: typed styles instead of raw CSS, widgets, pages and layouts, build and export, API routes, and the common traps |
| [`kobweb-perf`](kobweb-perf/SKILL.md) | Making a Kobweb site faster: measure it, find what is slow (export, Silk, script, Compose HTML, requests, server), fix it, measure again |

## Install

Paste this to your agent, and it installs them itself:

```
Install the Kobweb skills from https://github.com/kdroidFilter/kobweb-skill: clone the repository in a temporary folder, copy its `kobweb` and `kobweb-perf` folders to your skills folder (`~/.claude/skills/` for Claude Code), replacing any older version of these two only, then check that both SKILL.md files are there and tell me how to use them.
```

Or by hand, for Claude Code:

```bash
git clone https://github.com/kdroidFilter/kobweb-skill.git
mkdir -p ~/.claude/skills
cp -R kobweb-skill/kobweb kobweb-skill/kobweb-perf ~/.claude/skills/
```

To have them in one project only, copy them to its `.claude/skills/` folder instead.

## Use

Claude picks the right skill by itself. You can also call one:

```
/kobweb review the styles of this page
/kobweb-perf the home page is slow on a phone
```

## Tools

Both run on Node and need nothing else to install; the skills use them, and so can you.

**Convert CSS to Kobweb code**, as a first draft to finish by hand:

```bash
node kobweb/scripts/css2kobweb.cjs styles.css
```

**Measure when a page's content is on screen**, on a simulated phone (Node 22+ and Chrome):

```bash
node kobweb-perf/scripts/measure.mjs load --mobile --text "words of the page" site=https://example.com
```

## Rebuild the CSS converter

`css2kobweb.cjs` is [css2kobweb](https://github.com/opletter/css2kobweb) by opletter, compiled for Node with the command line of `css2kobweb-cli/`, which lists what the conversion loses.

1. Copy css2kobweb's `parsing/src/commonMain` to `css2kobweb-cli/src/commonMain`.
2. In `css2kobweb-cli`, run `gradle jsProductionExecutableCompileSync`.
3. Copy `css2kobweb-cli/build/compileSync/js/main/productionExecutable/kotlin/css2kobweb.js` to `kobweb/scripts/css2kobweb.cjs`, keeping the comment at the top of the file.

## License

[MIT](LICENSE). `css2kobweb.cjs` is under MIT too, Copyright (c) 2023 opLetter ([license](kobweb/scripts/css2kobweb.LICENSE)), and includes the Kotlin standard library (Apache 2.0).
