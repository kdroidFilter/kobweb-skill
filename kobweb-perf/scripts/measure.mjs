#!/usr/bin/env node
// Measures a site in Chrome, without dependency (Node 22+).
//
//   measure.mjs load  [options] name=URL [name=URL…]    when a text is on screen, first and second visit
//   measure.mjs steps [options] scenario.mjs URL        the blocked time of each step of a scenario
//
// Options
//   --text "…"          load: the text to wait for (a few words of the content itself). Without it, the LCP
//   --runs N            load: samples per variant, alternated in a random order (default 5)
//   --head name='<…>'   load: HTML added to the head of that variant only, to try a <link> without deploying
//   --requests          load: the requests of the first sample, in time
//   --mobile            a phone's screen, CPU slowed 4 times, a 4G network
//   --cpu N             CPU slowed N times
//   --profile           steps: the functions that take the most time in each step (serve an unminified script)
//
// A scenario: export default async ({ step, goto, click, wheel, evaluate, sleep }) => {
//   await step('open', () => goto('/book/1'))
//   await step('comments', () => click('button[aria-label=Comments]'))   // real mouse events; throws when it misses
// }
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { values: opt, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        text: { type: 'string' },
        runs: { type: 'string', default: '5' },
        head: { type: 'string', multiple: true, default: [] },
        requests: { type: 'boolean', default: false },
        mobile: { type: 'boolean', default: false },
        cpu: { type: 'string' },
        profile: { type: 'boolean', default: false },
    },
});
const [mode, ...targets] = positionals;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const cpu = Number(opt.cpu ?? (opt.mobile ? 4 : 1));

const CHROME =
    process.env.CHROME_PATH ??
    [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ].find(existsSync);

// Runs in the page: the long tasks, the LCP, and the first frame where the text is really seen
const probe = (text) => `(() => {
    if (window !== top) return;
    const m = window.__measure = { long: [], lcp: 0, seen: 0 };
    new PerformanceObserver((l) => l.getEntries().forEach((e) => m.long.push([e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (m.lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true });
    const flat = (s) => (s || '').normalize('NFD').replace(/[^\\p{L}\\p{N}]/gu, '').toLowerCase();
    const wanted = flat(${JSON.stringify(text ?? '')});
    if (!wanted) return;
    const skipped = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'INPUT', 'TEXTAREA', 'TITLE']);
    const innermost = (e, found) => {
        if (skipped.has(e.tagName) || !flat(e.textContent).includes(wanted)) return false;
        if (![...e.children].filter((c) => innermost(c, found)).length) found.push(e);
        return true;
    };
    const seen = (e) => {
        const r = e.getBoundingClientRect(), y0 = Math.max(r.top, 0), y1 = Math.min(r.bottom, innerHeight);
        if (!r.width || y1 - y0 < 4) return false;
        for (let x = e; x; x = x.parentElement) if (getComputedStyle(x).opacity < 0.5) return false;
        return [0.5, 0.1, 0.9].some((f) => {
            const hit = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width * f)), (y0 + y1) / 2);
            return hit && (e.contains(hit) || hit.contains(e) && hit !== document.body && hit !== document.documentElement);
        });
    };
    const look = () => {
        const found = [];
        if (document.body) innermost(document.body, found);
        if (found.some(seen)) requestAnimationFrame(() => (m.seen = performance.now()));
        else setTimeout(look, 30);
    };
    look();
})()`;

/** A Chrome of its own, with an empty profile: nothing is left from another sample. */
async function withPage(run) {
    if (!CHROME) throw new Error('Chrome not found: set CHROME_PATH');
    const dir = mkdtempSync(path.join(os.tmpdir(), 'measure-'));
    const chrome = spawn(
        CHROME,
        ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run',
            '--disable-background-networking', '--disable-component-update', '--window-size=1440,900', 'about:blank'],
        { stdio: ['ignore', 'ignore', 'pipe'] },
    );
    try {
        const port = await new Promise((resolve, reject) => {
            let log = '';
            chrome.stderr.on('data', (data) => {
                log += data;
                const found = log.match(/DevTools listening on ws:\/\/[^:]+:(\d+)/);
                if (found) resolve(found[1]);
            });
            setTimeout(() => reject(new Error('Chrome did not start')), 20000).unref();
        });
        const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
        const socket = new WebSocket(tab.webSocketDebuggerUrl);
        await new Promise((resolve) => (socket.onopen = resolve));
        let last = 0;
        const waiting = new Map(), listeners = [];
        socket.onmessage = ({ data }) => {
            const message = JSON.parse(data);
            if (message.id) {
                const { resolve, reject } = waiting.get(message.id);
                waiting.delete(message.id);
                message.error ? reject(new Error(message.error.message)) : resolve(message.result);
            } else listeners.forEach((listener) => listener(message.method, message.params));
        };
        const send = (method, params = {}) =>
            new Promise((resolve, reject) => {
                waiting.set(++last, { resolve, reject });
                socket.send(JSON.stringify({ id: last, method, params }));
            });
        const evaluate = async (expression) => {
            const answer = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
            if (answer.exceptionDetails) throw new Error(answer.exceptionDetails.exception?.description ?? 'page error');
            return answer.result.value;
        };
        for (const domain of ['Page', 'Runtime', 'Network']) await send(`${domain}.enable`);
        if (opt.mobile) {
            await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
            await send('Emulation.setTouchEmulationEnabled', { enabled: true });
            // A site may choose its content by the system
            await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Mobile Safari/537.36' });
            // Lighthouse's own 4G, applied by DevTools
            await send('Network.emulateNetworkConditions', { offline: false, latency: 165, downloadThroughput: 1012500, uploadThroughput: 168750 });
        }
        if (cpu > 1) await send('Emulation.setCPUThrottlingRate', { rate: cpu });
        await send('Page.addScriptToEvaluateOnNewDocument', { source: probe(opt.text) });
        const result = await run({ send, evaluate, on: (listener) => listeners.push(listener) });
        socket.close();
        return result;
    } finally {
        const closed = new Promise((resolve) => chrome.once('exit', resolve));
        chrome.kill();
        await closed;
        rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
}

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const spread = (list) => `${Math.round(median(list))} (${Math.round(Math.min(...list))}-${Math.round(Math.max(...list))})`;
const blocked = (long) => long.reduce((sum, [, duration]) => sum + Math.max(0, duration - 50), 0);

async function visits(name, url, extra, details) {
    return withPage(async ({ send, evaluate, on }) => {
        let requests = new Map(), start;
        on((method, p) => {
            const request = requests.get(p.requestId);
            if (method === 'Network.requestWillBeSent') {
                start ??= p.timestamp;
                requests.set(p.requestId, { url: p.request.url, method: p.request.method, start: p.timestamp - start, size: 0 });
            } else if (method === 'Network.responseReceived' && request) {
                request.first = p.timestamp - start;
                request.newConnection = !p.response.connectionReused && p.response.timing?.connectEnd > 0;
                if (p.type === 'Document') request.status = p.response.status;
            } else if (method === 'Network.loadingFinished' && request) {
                request.size = p.encodedDataLength;
                request.end = p.timestamp - start;
            } else if (method === 'Fetch.requestPaused') addToHead(p).catch((e) => console.error(name, e.message));
        });
        async function addToHead({ requestId, responseHeaders, responseStatusCode }) {
            const { body, base64Encoded } = await send('Fetch.getResponseBody', { requestId });
            const html = Buffer.from(body, base64Encoded ? 'base64' : 'utf8').toString();
            const changed = html.replace(/<head[^>]*>/i, (head) => head + extra);
            if (changed === html) console.error(`${name}: no <head>, nothing added`);
            await send('Fetch.fulfillRequest', {
                requestId, responseCode: responseStatusCode ?? 200, body: Buffer.from(changed).toString('base64'),
                responseHeaders: (responseHeaders ?? []).filter((h) => !/^content-(encoding|length)$/i.test(h.name)),
            });
        }
        if (extra) await send('Fetch.enable', { patterns: [{ resourceType: 'Document', requestStage: 'Response' }] });

        const results = {};
        for (const visit of ['first', 'second']) {
            requests = new Map();
            start = undefined;
            const failure = (await send('Page.navigate', { url })).errorText;
            if (failure) throw new Error(`${name}: ${failure}`);
            const deadline = Date.now() + 40000;
            let page;
            do {
                await sleep(200);
                page = await evaluate('location.href !== "about:blank" && document.readyState === "complete" ? window.__measure : null').catch(() => null);
            } while (!(opt.text ? page?.seen : page?.lcp) && Date.now() < deadline);
            // What the page still loads counts in its weight
            await sleep(1500);
            page = await evaluate('window.__measure');
            const shown = opt.text ? page.seen : page.lcp;
            if (!shown) throw new Error(`${name}: ${opt.text ? 'text never seen' : 'no LCP'} (${await evaluate('location.href + " " + document.title')})`);
            const all = [...requests.values()];
            results[visit] = {
                shown, blocked: blocked(page.long), longest: Math.max(0, ...page.long.map(([, d]) => d)),
                size: all.reduce((sum, r) => sum + r.size, 0) / 1024, count: all.length,
            };
            if (details) {
                console.log(`\n${name}, ${visit} visit, shown at ${Math.round(shown)} ms`);
                for (const r of all) {
                    const at = (s) => (s === undefined ? '-' : Math.round(s * 1000)).toString().padStart(6);
                    console.log(`${at(r.start)}${at(r.first)}${at(r.end)} ms ${(r.size / 1024).toFixed(0).padStart(6)} KB ${r.newConnection ? 'new connection ' : ''}${r.method} ${r.url.slice(0, 110)}`);
                }
            }
            await send('Page.navigate', { url: 'about:blank' });
            await sleep(300);
        }
        return results;
    });
}

async function load() {
    const heads = Object.fromEntries(opt.head.map((h) => [h.slice(0, h.indexOf('=')), h.slice(h.indexOf('=') + 1)]));
    const variants = targets.map((t) => ({ name: t.slice(0, t.indexOf('=')), url: t.slice(t.indexOf('=') + 1) }));
    if (!variants.length || variants.some((v) => !v.name || !/^https?:/.test(v.url))) throw new Error('expected name=URL');
    for (const name in heads) if (!variants.some((v) => v.name === name)) throw new Error(`--head: no variant named ${name}`);
    const samples = Object.fromEntries(variants.map((v) => [v.name, []]));
    let failures = 0;
    for (let run = 0; run < Number(opt.runs); run++) {
        // Alternated: the network or the machine slowing down touches every variant alike
        for (const v of [...variants].sort(() => Math.random() - 0.5)) {
            try {
                samples[v.name].push(await visits(v.name, v.url, heads[v.name], opt.requests && run === 0));
            } catch (e) {
                failures++;
                console.error(`FAILED ${e.message}`);
            }
        }
    }
    console.log(`\n${opt.text ? 'text seen' : 'LCP'}, median (min-max) of ${opt.runs}, ${opt.mobile ? 'phone, 4G' : 'computer'}, CPU / ${cpu}; load average ${os.loadavg()[0].toFixed(1)} on ${os.cpus().length} cores`);
    for (const visit of ['first', 'second']) {
        for (const [name, list] of Object.entries(samples)) {
            if (!list.length) continue;
            const of = (key) => list.map((s) => s[visit][key]);
            console.log(`${visit.padEnd(7)}${name.padEnd(16)} ${spread(of('shown')).padEnd(20)} ms  ${Math.round(median(of('size')))} KB in ${median(of('count'))} requests  blocked ${spread(of('blocked'))} ms, longest task ${spread(of('longest'))} ms`);
        }
    }
    if (failures) process.exitCode = 1;
}

async function steps() {
    const [file, origin] = targets;
    if (!file || !origin) throw new Error('expected scenario.mjs URL');
    const scenario = (await import(pathToFileURL(path.resolve(file)))).default;
    await withPage(async ({ send, evaluate, on }) => {
        const errors = new Set();
        on((method, p) => method === 'Runtime.exceptionThrown' && errors.add(p.exceptionDetails.exception?.description?.split('\n')[0] ?? p.exceptionDetails.text));
        if (opt.profile) {
            await send('Profiler.enable');
            await send('Profiler.setSamplingInterval', { interval: 500 });
        }
        /** The middle of an element, which must be the one under the mouse there. */
        const place = async (selector) => {
            const find = typeof selector === 'function' ? `(${selector})()` : `document.querySelector(${JSON.stringify(selector)})`;
            const at = await evaluate(`(async () => {
                const e = ${find};
                if (!e) return 'not found';
                e.scrollIntoView({ block: 'nearest' });
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
                const hit = document.elementFromPoint(x, y);
                return hit && (e.contains(hit) || hit.contains(e)) ? [x, y] : 'covered by ' + (hit ? hit.outerHTML.slice(0, 80) : 'nothing, out of the window');
            })()`);
            if (typeof at === 'string') throw new Error(`${selector}: ${at}`);
            return at;
        };
        const mouse = (type, [x, y], more = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...more });
        const tools = {
            evaluate, sleep,
            goto: async (url) => {
                await send('Page.navigate', { url: new URL(url, origin).href });
                await sleep(300);
                while ((await evaluate('document.readyState').catch(() => '')) !== 'complete') await sleep(100);
            },
            click: async (selector) => {
                const at = await place(selector);
                await mouse('mouseMoved', at);
                await mouse('mousePressed', at, { button: 'left', clickCount: 1 });
                await mouse('mouseReleased', at, { button: 'left', clickCount: 1 });
            },
            wheel: async (selector, deltaY, turns = 30) => {
                const at = await place(selector);
                for (let i = 0; i < turns; i++) {
                    await mouse('mouseWheel', at, { deltaX: 0, deltaY });
                    await sleep(24);
                }
            },
        };
        let total = 0;
        tools.step = async (name, action, settle = 2000) => {
            const document = await evaluate('performance.timeOrigin');
            const from = await evaluate('performance.now()');
            if (opt.profile) await send('Profiler.start');
            try {
                await action();
            } catch (e) {
                throw new Error(`step "${name}": ${e.message}`);
            }
            await sleep(settle);
            const page = await evaluate('({ origin: performance.timeOrigin, long: window.__measure.long, nodes: document.querySelectorAll("*").length })');
            const long = page.origin === document ? page.long.filter(([at]) => at >= from - 5) : page.long;
            total += blocked(long);
            console.log(`${name.padEnd(26)} longest ${Math.round(Math.max(0, ...long.map(([, d]) => d))).toString().padStart(5)} ms   blocked ${Math.round(blocked(long)).toString().padStart(5)} ms   ${long.length} long tasks   ${page.nodes} elements`);
            if (opt.profile) printProfile((await send('Profiler.stop')).profile);
        };
        console.log(`CPU / ${cpu}${opt.mobile ? ', phone, 4G' : ''}; load average ${os.loadavg()[0].toFixed(1)} on ${os.cpus().length} cores`);
        await scenario(tools);
        console.log(`total blocked ${Math.round(total)} ms`);
        if (errors.size) console.log('page errors:', [...errors].slice(0, 5).join('\n  '));
    });
}

function printProfile(profile) {
    const nodes = new Map(profile.nodes.map((n) => [n.id, n])), self = new Map();
    profile.samples.forEach((id, i) => {
        const { functionName, url, lineNumber } = nodes.get(id).callFrame;
        if (/^\((idle|program|root)\)$/.test(functionName)) return;
        const key = `${functionName || '(anonymous)'} ${url.split('/').pop()}${url ? `:${lineNumber + 1}` : ''}`;
        self.set(key, (self.get(key) ?? 0) + profile.timeDeltas[i] / 1000);
    });
    [...self].sort((a, b) => b[1] - a[1]).slice(0, 10).forEach(([key, ms]) => console.log(`     ${ms.toFixed(1).padStart(7)} ms ${key}`));
}

if (mode === 'load') await load();
else if (mode === 'steps') await steps();
else {
    console.error('usage: measure.mjs load|steps … (see the head of this file)');
    process.exitCode = 2;
}
