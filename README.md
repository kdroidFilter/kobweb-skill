# Kobweb and web performance skills

An agent skill for writing idiomatic [Kobweb](https://github.com/varabyte/kobweb): typed styles instead of raw CSS, widgets, pages and layouts, build and export, server, and the traps. Checked against Kobweb 0.26.

A second skill, `web-perf`, makes a Kobweb site fast: how to measure it, what the export, Silk, the script and Compose HTML cost, what usually gains, what seldom does. Its method holds for any other web app. Its tool, `web-perf/scripts/measure.mjs`, needs Node 22+ and Chrome only.

Install them for Claude Code:

```bash
cp -R kobweb web-perf ~/.claude/skills/
```

## The CSS converter

`kobweb/scripts/css2kobweb.cjs` is [css2kobweb](https://github.com/opletter/css2kobweb) by opletter (MIT) compiled for Node, with a command line (`css2kobweb-cli/`) that lists what the conversion loses. To rebuild it:

1. Copy css2kobweb's `parsing/src/commonMain` to `css2kobweb-cli/src/commonMain`.
2. In `css2kobweb-cli`, run `gradle jsProductionExecutableCompileSync`.
3. Copy `build/compileSync/js/main/productionExecutable/kotlin/css2kobweb.js` to `kobweb/scripts/css2kobweb.cjs`.

## License

[MIT](LICENSE). `kobweb/scripts/css2kobweb.cjs` is also under MIT, Copyright (c) 2023 opLetter ([license](kobweb/scripts/css2kobweb.LICENSE)); it includes the Kotlin standard library (Apache 2.0).
