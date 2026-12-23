#!/usr/bin/env node
// Converts Compose Multiplatform resources (composeResources) for a Kobweb site, without dependency (Node 22+).
//
//   resources.mjs --public DIR --kotlin DIR --package NAME [options] composeResources [composeResources…]
//
// Several folders are merged, the first one winning when two define the same name with different contents.
//   drawable*/x.xml     → an SVG. Named by --inline: Kotlin data drawn in the page, so that CSS colors it.
//                         The others: <public>/images/x.svg, and x-dark.svg for drawable-dark
//   drawable*/x.png…    → <public>/images/, as it is
//   font/x.ttf…         → <public>/fonts/, as it is
//   values*/*.xml       → <kotlin>/Strings.kt: object Strings, one property per string, one function per string with
//                         arguments or plural; the language is the browser's
// Options
//   --used DIR          only the drawables and strings named in the Kotlin files of DIR (repeatable)
//   --inline REGEX      the vectors to inline (default: names ending in _16, _24, _28, with or without _fill)
//   --default LANG      the language of values/ (default en)
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const { values: opt, positionals: roots } = parseArgs({
    allowPositionals: true,
    options: {
        public: { type: 'string' },
        kotlin: { type: 'string' },
        package: { type: 'string' },
        used: { type: 'string', multiple: true },
        inline: { type: 'string', default: '_(16|24|28)(_fill)?$' },
        default: { type: 'string', default: 'en' },
    },
});
if (!opt.public || !opt.kotlin || !opt.package || !roots.length) {
    console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 16).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(1);
}

const filesOf = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name));
let used = null;
if (opt.used) {
    used = new Set();
    for (const file of opt.used.flatMap(filesOf).filter((f) => f.endsWith('.kt'))) {
        for (const [, name] of readFileSync(file, 'utf8').matchAll(/\b(?:drawable|string|plurals|array)\.(\w+)/g)) used.add(name);
    }
}
const wanted = (name) => !used || used.has(name);

const entities = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
const decode = (text) => text.replace(/&(#x?[\da-f]+|\w+);/gi, (all, e) =>
    e[0] !== '#' ? entities[e] ?? all : String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))));
const escapeXml = (text) => String(text).replace(/[&<>"]/g, (c) => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot' }[c]};`);

/** A small XML reader: enough for Android's resource files. */
function parseXml(source) {
    const root = { name: '', attrs: {}, children: [] }, open = [root];
    for (const [, comment, cdata, close, name, attrs, single, text] of source.matchAll(
        /<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)\]\]>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|<\?[\s\S]*?\?>|([^<]+)/g)) {
        const parent = open.at(-1);
        if (comment !== undefined) continue;
        if (cdata !== undefined) parent.children.push(cdata);
        else if (close) open.pop();
        else if (name) {
            const node = { name, children: [], attrs: Object.fromEntries([...attrs.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, k, a, b]) => [k.replace(/^android:/, ''), decode(a ?? b)])) };
            parent.children.push(node);
            if (!single) open.push(node);
        } else if (text) parent.children.push(decode(text));
    }
    return root.children.find((c) => c.name);
}

/** #AARRGGBB, #RRGGBB, #ARGB, #RGB → [CSS color, opacity] */
function color(value) {
    const named = value.match(/^@android:color\/(\w+)$/);
    if (named) return [named[1], named[1] === 'transparent' ? 0 : 1];
    if (!/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)) throw new Error(`color not supported: ${value}`);
    let hex = value.slice(1);
    if (hex.length < 6) hex = [...hex].map((c) => c + c).join('');
    return hex.length === 8 ? [`#${hex.slice(2)}`, parseInt(hex.slice(0, 2), 16) / 255] : [`#${hex}`, 1];
}
const round = (n) => String(Math.round(n * 1000) / 1000);

/** An Android vector → { width, height, viewBox, body }. [id] prefixes the gradients' names. */
function vector(xml, id, tint) {
    const root = parseXml(xml), defs = [];
    let count = 0;
    const attribute = (name, value) => (value === undefined ? '' : ` ${name}="${escapeXml(value)}"`);
    const paint = (node, kind) => {
        const nested = node.children.find((c) => c.name === 'aapt:attr' && c.attrs.name === `android:${kind}Color`);
        const gradient = nested?.children.find((c) => c.name === 'gradient');
        const alpha = Number(node.attrs[`${kind}Alpha`] ?? 1);
        if (gradient) {
            const g = gradient.attrs, name = `${id}-${++count}`;
            const stops = gradient.children.filter((c) => c.name === 'item').map((c) => [c.attrs.offset, c.attrs.color]);
            if (!stops.length) for (const [offset, key] of [[0, 'startColor'], [0.5, 'centerColor'], [1, 'endColor']]) if (g[key]) stops.push([offset, g[key]]);
            const inside = stops.map(([offset, c]) => { const [rgb, a] = color(c); return `<stop offset="${offset}" stop-color="${rgb}"${a < 1 ? ` stop-opacity="${round(a)}"` : ''}/>`; }).join('');
            if (g.type === 'radial') defs.push(`<radialGradient id="${name}" gradientUnits="userSpaceOnUse" cx="${g.centerX}" cy="${g.centerY}" r="${g.gradientRadius}">${inside}</radialGradient>`);
            else if ((g.type ?? 'linear') === 'linear') defs.push(`<linearGradient id="${name}" gradientUnits="userSpaceOnUse" x1="${g.startX}" y1="${g.startY}" x2="${g.endX}" y2="${g.endY}">${inside}</linearGradient>`);
            else throw new Error(`gradient not supported: ${g.type}`);
            return `${attribute(kind, `url(#${name})`)}${alpha < 1 ? attribute(`${kind}-opacity`, round(alpha)) : ''}`;
        }
        const value = node.attrs[`${kind}Color`];
        if (value === undefined) return kind === 'fill' ? ' fill="none"' : '';
        const [rgb, a] = color(value);
        return `${attribute(kind, tint ? 'currentColor' : rgb)}${a * alpha < 1 ? attribute(`${kind}-opacity`, round(a * alpha)) : ''}`;
    };
    const draw = (nodes) => {
        let clip = null, out = '';
        for (const node of nodes) {
            const a = node.attrs;
            if (node.name === 'path') {
                out += `<path d="${a.pathData.replace(/\s+/g, ' ').trim()}"${paint(node, 'fill')}${paint(node, 'stroke')}${attribute('fill-rule', a.fillType === 'evenOdd' ? 'evenodd' : undefined)}`
                    + `${attribute('stroke-width', a.strokeWidth)}${attribute('stroke-linecap', a.strokeLineCap)}${attribute('stroke-linejoin', a.strokeLineJoin)}${attribute('stroke-miterlimit', a.strokeMiterLimit)}/>`;
            } else if (node.name === 'group') {
                const [px, py] = [Number(a.pivotX ?? 0), Number(a.pivotY ?? 0)];
                const transform = [
                    (a.translateX || a.translateY || px || py) && `translate(${Number(a.translateX ?? 0) + px} ${Number(a.translateY ?? 0) + py})`,
                    a.rotation && `rotate(${a.rotation})`,
                    (a.scaleX || a.scaleY) && `scale(${a.scaleX ?? 1} ${a.scaleY ?? 1})`,
                    (px || py) && `translate(${-px} ${-py})`,
                ].filter(Boolean).join(' ');
                out += `<g${transform ? ` transform="${transform}"` : ''}>${draw(node.children)}</g>`;
            } else if (node.name === 'clip-path') {
                // It clips what follows it in its group
                const name = `${id}-${++count}`;
                defs.push(`<clipPath id="${name}"><path d="${a.pathData.replace(/\s+/g, ' ').trim()}"/></clipPath>`);
                out += `${clip ? '</g>' : ''}<g clip-path="url(#${name})">`;
                clip = name;
            }
        }
        return out + (clip ? '</g>' : '');
    };
    const body = draw(root.children.filter((c) => c.name));
    const size = (value) => parseFloat(value);
    return {
        width: size(root.attrs.width), height: size(root.attrs.height),
        viewBox: `0 0 ${root.attrs.viewportWidth} ${root.attrs.viewportHeight}`,
        body: (defs.length ? `<defs>${defs.join('')}</defs>` : '') + body,
    };
}

const camel = (name) => name.replace(/[_-]+(\w)/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, '_$1');
const pascal = (name) => camel(name).replace(/^\w/, (c) => c.toUpperCase());
const literal = (text) => `"${text.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$').replace(/\n/g, '\\n').replace(/\t/g, '\\t')}"`;

const images = path.join(opt.public, 'images'), fonts = path.join(opt.public, 'fonts');
const inline = new RegExp(opt.inline), icons = new Map(), seen = new Map(), conflicts = [];
const languages = [opt.default], texts = new Map();
const save = (dir, name, content) => { mkdirSync(dir, { recursive: true }); writeFileSync(path.join(dir, name), content); };
let files = 0;

for (const root of roots) for (const folder of readdirSync(root)) {
    const dir = path.join(root, folder), [kind, ...qualifiers] = folder.split('-');
    if (kind === 'font') {
        for (const f of readdirSync(dir)) { mkdirSync(fonts, { recursive: true }); copyFileSync(path.join(dir, f), path.join(fonts, f)); }
    } else if (kind === 'drawable') {
        const suffix = qualifiers.length ? `-${qualifiers.join('-')}` : '';
        for (const f of readdirSync(dir)) {
            const { name, ext } = path.parse(f), content = readFileSync(path.join(dir, f));
            if (!wanted(name)) continue;
            const key = `${name}${suffix}${ext}`;
            if (seen.has(key)) { if (!seen.get(key).equals(content)) conflicts.push(key); continue; }
            seen.set(key, content);
            if (ext === '.xml') {
                const tinted = inline.test(name);
                let v;
                try { v = vector(content.toString(), name, tinted); } catch (e) { console.error(`${key}: ${e.message}`); continue; }
                if (tinted) icons.set(name, v);
                else { save(images, `${name}${suffix}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${v.width}" height="${v.height}" viewBox="${v.viewBox}">${v.body}</svg>\n`); files++; }
            } else { mkdirSync(images, { recursive: true }); copyFileSync(path.join(dir, f), path.join(images, key)); files++; }
        }
    } else if (kind === 'values') {
        const language = qualifiers[0] ?? opt.default;
        if (!languages.includes(language)) languages.push(language);
        for (const f of readdirSync(dir).filter((f) => f.endsWith('.xml'))) {
            for (const node of parseXml(readFileSync(path.join(dir, f), 'utf8')).children) {
                if (!node.name || !wanted(node.attrs.name)) continue;
                const read = (n) => n.children.map((c) => (typeof c === 'string' ? c : '')).join('')
                    .replace(/\\u([\da-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
                    .replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\(['"@?\\])/g, '$1');
                const items = node.children.filter((c) => c.name === 'item');
                const value = node.name === 'plurals' ? Object.fromEntries(items.map((c) => [c.attrs.quantity, read(c)]))
                    : node.name === 'string-array' ? items.map(read) : read(node);
                const entry = texts.get(node.attrs.name) ?? texts.set(node.attrs.name, { kind: node.name, by: {} }).get(node.attrs.name);
                if (language in entry.by) { if (JSON.stringify(entry.by[language]) !== JSON.stringify(value)) conflicts.push(`${node.attrs.name} (${language})`); } else entry.by[language] = value;
            }
        }
    }
}

const head = `// Generated from composeResources by resources.mjs\npackage ${opt.package}\n\n`;
if (icons.size) {
    save(opt.kotlin, 'Icons.kt', `${head}/** A vector drawn in the page: it takes the color of the text around it. */
class IconData(val width: Double, val height: Double, val viewBox: String, val body: String)

object Icons {
${[...icons].sort(([a], [b]) => a.localeCompare(b)).map(([name, v]) => `    val ${pascal(name)} = IconData(${v.width.toFixed(1)}, ${v.height.toFixed(1)}, ${literal(v.viewBox)}, ${literal(v.body)})`).join('\n')}
}
`);
}
if (texts.size) {
    const args = (list) => {
        const found = new Map();
        for (const text of list) for (const [, index, type] of text.matchAll(/%(?:(\d+)\$)?([sdf])/g)) found.set(Number(index ?? 1), { s: 'String', d: 'Int', f: 'Double' }[type]);
        return [...found].sort(([a], [b]) => a - b);
    };
    const filled = (text, names) => literal(text).replace(/%(?:(\d+)\\\$)?([sdf])/g, (_, i) => `\${${names(Number(i ?? 1))}}`).replace(/\$\{(\w+)\}(?!\w)/g, '$$$1');
    const members = [...texts].sort(([a], [b]) => a.localeCompare(b)).map(([name, { kind, by }]) => {
        const perLanguage = languages.map((l) => by[l] ?? by[opt.default] ?? Object.values(by)[0]);
        const pick = (values) => values.every((v) => v === values[0]) ? values[0] : `pick(${values.join(', ')})`;
        if (kind === 'string-array') return `    val ${camel(name)}: List<String> get() = ${pick(perLanguage.map((l) => `listOf(${l.map(literal).join(', ')})`))}`;
        if (kind === 'plurals') {
            const extra = args(perLanguage.flatMap((p) => Object.values(p))).filter(([i]) => i > 1);
            const names = (i) => (i === 1 ? 'count' : `arg${i}`);
            const forms = perLanguage.map((p) => `plural(count, ${Object.entries(p).map(([q, t]) => `${q} = ${filled(t, names)}`).join(', ')})`);
            return `    fun ${camel(name)}(${['count: Int', ...extra.map(([i, t]) => `arg${i}: ${t}`)].join(', ')}): String =\n        ${pick(forms)}`;
        }
        const list = args(perLanguage);
        if (!list.length) return `    val ${camel(name)}: String get() = ${pick(perLanguage.map(literal))}`;
        const names = (i) => (list.length === 1 ? 'value' : `arg${i}`);
        return `    fun ${camel(name)}(${list.map(([i, t]) => `${names(i)}: ${t}`).join(', ')}): String = ${pick(perLanguage.map((t) => filled(t, names)))}`;
    });
    const plurals = [...texts.values()].some((t) => t.kind === 'plurals');
    save(opt.kotlin, 'Strings.kt', `${head}import kotlinx.browser.window
${plurals ? `
/** The browser's Intl, of which Kotlin has no declaration. */
private external object Intl {
    class PluralRules(language: String) {
        fun select(count: Int): String
    }
}
` : ''}
/** The app's texts, in the browser's language when there is a translation. */
object Strings {
    private val languages = listOf(${languages.map(literal).join(', ')})
    val language: String = window.navigator.languages.map { it.substringBefore('-') }.firstOrNull { it in languages } ?: languages.first()
    private val index = languages.indexOf(language)

    private fun <T> pick(vararg values: T): T = values[index]
${plurals ? `
    private val rules = Intl.PluralRules(language)

    private fun plural(
        count: Int,
        zero: String? = null,
        one: String? = null,
        two: String? = null,
        few: String? = null,
        many: String? = null,
        other: String,
    ): String = when (rules.select(count)) {
        "zero" -> zero
        "one" -> one
        "two" -> two
        "few" -> few
        "many" -> many
        else -> other
    } ?: other
` : ''}
${members.join('\n')}
}
`);
}
console.log(`${files} images, ${icons.size} inlined icons, ${texts.size} texts in ${languages.join(', ')}`);
if (conflicts.length) console.log(`Same name, other content (the first folder's is kept): ${conflicts.join(', ')}`);
