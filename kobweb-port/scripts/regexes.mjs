// regexes.mjs DIR… : every Regex literal of the code shared with the browser, built as Kotlin/JS builds it (flags gu).
// Kotlin compiles them all; the ones the browser refuses throw when first used. A template with quotes inside can be a false alarm.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const LITERAL = /(?:Regex\(\s*(?:pattern\s*=\s*)?)(?:"""([\s\S]*?)"""|"((?:[^"\\\n]|\\.)*)")|(?:"""([\s\S]*?)"""|"((?:[^"\\\n]|\\.)*)")\s*\.toRegex\(/g;
// The source sets a browser never runs
const ELSEWHERE = /^(jvm|android|desktop|ios|apple|native|macos|linux|mingw|local|\w*Test$)/i;
let count = 0;
let refused = 0;

function check(file) {
    const source = readFileSync(file, 'utf8');
    for (const match of source.matchAll(LITERAL)) {
        const raw = match[1] ?? match[3];
        const pattern = raw ?? (match[2] ?? match[4]).replace(/\\u([0-9a-fA-F]{4})|\\(.)/g, (_, code, char) =>
            code ? String.fromCharCode(parseInt(code, 16)) : ({ n: '\n', t: '\t', r: '\r', b: '\b' })[char] ?? char);
        count++;
        try {
            new RegExp(pattern.replace(/\$\{[^}]*\}|\$[A-Za-z_]\w*/g, 'x'), 'gu');
        } catch (error) {
            refused++;
            console.log(`${file}:${source.slice(0, match.index).split('\n').length}  ${error.message}`);
        }
    }
}

function walk(folder) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
        const file = path.join(folder, entry.name);
        if (entry.isDirectory()) {
            if (['build', 'node_modules', '.git', '.gradle'].includes(entry.name)) continue;
            if (path.basename(folder) === 'src' && ELSEWHERE.test(entry.name)) continue;
            walk(file);
        } else if (entry.name.endsWith('.kt')) check(file);
    }
}

for (const folder of process.argv.slice(2)) walk(folder);
console.log(`${count} regular expressions, ${refused} refused`);
