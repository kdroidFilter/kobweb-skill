#!/usr/bin/env node
// Compares two versions of an app, screen by screen, in Chrome, without dependency (Node 22+).
//
//   compare.mjs shoot scenario.mjs --side before|after --url URL [options]    screenshots of every state
//   compare.mjs diff DIR/before DIR/after                                     measures each pair, draws the differences
//   compare.mjs motion DIR/before DIR/after                                   compares the animations, frame by frame, and
//                                                                             draws them one above the other in DIR/strips
//   compare.mjs layout DIR/before DIR/after                                   the texts that moved or changed size, from the
//                                                                             states that called layout('name')
//   compare.mjs load scenario.mjs before=URL after=URL [options]              weight and time to content, canvas or not
//
// --url compose://localhost:PORT drives a desktop app drawn off screen by ReferenceServer.kt instead of Chrome: same
// actions but `evaluate`, `send` and the CSS selectors; the variant's `opening` goes to the app, with its size and `dark`; `open(address, { opening })` adds to it.
// In Chrome, `open(address, { script })` runs a script before the page's: `Math.random = () => 0`, a `fetch` that never answers
//
// Options of shoot
//   --out DIR           where the images go, in DIR/<side>/<variant>/ (default ./shots)
//   --variant a,b       the scenario's variants to run (default: all)
//   --only REGEX        takes only the screenshots whose name matches (the scenario still runs whole)
//   --states a,b        runs only these states of the scenario
//   --replay DIR        answers the hosts listed in scenario.replay from DIR: what is not there yet is asked once
//                       and kept. Every other method than GET is answered without leaving the machine
//   --scale N           device pixels per CSS pixel (default 1)
//
// Options of load (--variant and --replay as above)
//   --runs N            samples per side, alternated (default 5)
//   --slow              a phone's CPU (4 times slower) and a 4G network
//
// Options of diff
//   --only REGEX        compares only these images
//   --regions N         the moved regions listed per image (default 4)
//
// A scenario:
// export default {
//   replay: ['api.example.com'],
//   answer: ({ method, url }) => method === 'POST' ? { status: 200, body: '' } : undefined,   // optional
//   variants: { desktop: { width: 1280, height: 800, dark: false, storage: { theme: 'LIGHT' } }, phone: { … } },
//             // `userAgent` and `platform` (navigator's) when the app shows something else on a phone
//             // a variant of another build: urls: { before: 'http://localhost:8304' }
//   states: {
//     // Each state opens its own page. `side` is 'before' or 'after': the two apps may need other gestures.
//     home: async ({ side, open, shot, click, type, key, hover, wheel, drag, sleep, evaluate, clock, variant }) => {
//       await open(side === 'before' ? '/#home' : '/', { until: 'a text of the page' })
//       await shot('home')
//     },
//   },
// }
// click and hover take [x, y] or a text or a CSS selector starting with `css:`; a text is looked for in the
// accessibility tree, so it also works on a canvas that exposes one (Compose Multiplatform does).
// clock.freeze() stops the page's time (requestAnimationFrame, timers, CSS animations); clock.advance(ms) moves it:
// the same instant of an animation on both sides.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { values: opt, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        side: { type: 'string', default: 'before' },
        url: { type: 'string' },
        out: { type: 'string', default: 'shots' },
        variant: { type: 'string' },
        states: { type: 'string' },
        only: { type: 'string', default: '' },
        replay: { type: 'string' },
        scale: { type: 'string', default: '1' },
        regions: { type: 'string', default: '4' },
        runs: { type: 'string', default: '5' },
        slow: { type: 'boolean', default: false },
    },
});
const [mode, ...args] = positionals;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const CHROME =
    process.env.CHROME_PATH ??
    [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    ].find(existsSync);

/** A Chrome of its own, with an empty profile. */
async function withPage(run) {
    if (!CHROME) throw new Error('Chrome not found: set CHROME_PATH');
    const dir = mkdtempSync(path.join(os.tmpdir(), 'compare-'));
    const chrome = spawn(
        CHROME,
        ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars',
            '--disable-background-networking', '--disable-component-update', '--enable-unsafe-swiftshader',
            '--force-color-profile=srgb', 'about:blank'],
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
                if (!waiting.has(message.id)) return;
                const { resolve, reject } = waiting.get(message.id);
                waiting.delete(message.id);
                message.error ? reject(new Error(message.error.message)) : resolve(message.result);
            } else listeners.forEach((listener) => listener(message.method, message.params));
        };
        const send = (method, params = {}) =>
            new Promise((resolve, reject) => {
                const id = ++last;
                waiting.set(id, { resolve, reject });
                // A page that blocks its thread answers nothing
                setTimeout(() => waiting.delete(id) && reject(new Error(`${method}: no answer in 20 s, the page is blocked`)), 20000).unref();
                socket.send(JSON.stringify({ id, method, params }));
            });
        const evaluate = async (expression) => {
            const answer = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
            if (answer.exceptionDetails) throw new Error(answer.exceptionDetails.exception?.description ?? 'page error');
            return answer.result.value;
        };
        for (const domain of ['Page', 'Runtime', 'Network', 'Accessibility', 'DOM']) await send(`${domain}.enable`);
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

// Runs in the page before its own scripts: a clock that can be stopped and moved
const CLOCK = `(() => {
    if (window !== top) return;
    const real = { now: performance.now.bind(performance), date: Date.now, raf: requestAnimationFrame.bind(window),
        caf: cancelAnimationFrame.bind(window), set: setTimeout.bind(window), clear: clearTimeout.bind(window) };
    let frozenAt = null, lag = 0, last = 1e9;
    const frames = new Map(), timers = new Map();
    const now = () => frozenAt ?? real.now() - lag;
    performance.now = now;
    Date.now = () => Math.round(performance.timeOrigin + now());
    window.requestAnimationFrame = (f) => {
        const id = ++last;
        frames.set(id, f);
        if (frozenAt === null) real.raf(() => { if (frozenAt === null && frames.delete(id)) f(now()); });
        return id;
    };
    window.cancelAnimationFrame = (id) => frames.delete(id);
    const arm = (id) => { const t = timers.get(id); t.real = real.set(() => { if (frozenAt === null && timers.delete(id)) t.f(...t.args); }, Math.max(0, t.at - now())); };
    window.setTimeout = (f, ms = 0, ...args) => {
        if (typeof f !== 'function') return real.set(f, ms);
        const id = ++last;
        timers.set(id, { f, args, at: now() + Number(ms || 0) });
        if (frozenAt === null) arm(id);
        return id;
    };
    window.clearTimeout = (id) => { if (timers.has(id)) { real.clear(timers.get(id).real); timers.delete(id); } else real.clear(id); };
    const css = () => document.getAnimations().filter((a) => a.playState !== 'finished');
    const held = new WeakSet();
    // An animation born while the time is stopped starts at its beginning
    const hold = () => { for (const a of css()) if (!held.has(a)) { held.add(a); a.pause(); a.currentTime = 0; } };
    const drained = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
    window.__clock = {
        freeze() { frozenAt = now(); for (const a of css()) { held.add(a); a.pause(); } },
        async advance(ms) {
            for (let left = ms; left > 0; left -= 16) {
                const step = Math.min(16, left);
                hold();
                frozenAt += step;
                for (const a of css()) {
                    const end = a.effect.getComputedTiming().endTime, next = (a.currentTime ?? 0) + step;
                    if (next >= end) a.finish(); else a.currentTime = next;
                }
                for (const [id, t] of [...timers].sort((x, y) => x[1].at - y[1].at)) if (t.at <= frozenAt && timers.delete(id)) t.f(...t.args);
                await drained();
                const due = [...frames]; frames.clear();
                for (const [, f] of due) f(frozenAt);
                await drained();
                hold();
            }
        },
        release() {
            lag = real.now() - frozenAt; frozenAt = null;
            for (const a of document.getAnimations()) if (a.playState === 'paused') a.play();
            for (const id of timers.keys()) arm(id);
            const due = [...frames]; frames.clear();
            for (const [, f] of due) window.requestAnimationFrame(f);
        },
    };
})()`;

async function shoot() {
    const scenario = (await import(pathToFileURL(path.resolve(args[0])))).default;
    const names = opt.variant?.split(',') ?? Object.keys(scenario.variants);
    const only = new RegExp(opt.only);
    const states = opt.states?.split(',') ?? Object.keys(scenario.states);
    let failed = 0;
    for (const name of names) {
        const variant = { width: 1280, height: 800, storage: {}, lang: 'en-US', ...scenario.variants[name] };
        const dir = path.join(opt.out, opt.side, name);
        mkdirSync(dir, { recursive: true });
        const base = variant.urls?.[opt.side] ?? opt.url;
        const native = base.startsWith('compose:');
        await (native ? (run) => run() : withPage)(async (chrome) => {
            const page = native ? prepareNative(base, variant) : await prepare(chrome, variant, scenario);
            for (const state of states) {
                page.errors.length = 0;
                try {
                    await scenario.states[state]({
                        ...page.actions, side: opt.side, variant: name, state, scale: Number(opt.scale), ...variant,
                        shot: async (image) => {
                            if (!only.test(image)) return;
                            writeFileSync(path.join(dir, `${image}.png`), await page.picture());
                        },
                        texts: page.texts,
                        /** Scrolls until the text is at `top`: the two sides never scroll by the same amount for the same wheel. */
                        bring: async (text, top = 120) => {
                            let gain = 1, last;
                            for (let i = 0; i < 25; i++) {
                                const found = (await page.texts()).find((t) => t.text.toLowerCase() === text.toLowerCase());
                                const off = found ? found.y - top : 500;
                                if (Math.abs(off) < 1) return;
                                if (found && last && last.off !== off) gain = Math.min(20, Math.max(0.1, last.asked / (last.off - off)));
                                last = found && { off, asked: off * gain };
                                await page.actions.wheel(off * gain);
                                await page.actions.sleep(400);
                            }
                            throw new Error(`"${text}" never came to ${top}`);
                        },
                        /** Where each text is, for the mode `layout`. */
                        layout: async (image) => {
                            if (!only.test(image)) return;
                            mkdirSync(path.join(dir, 'layout'), { recursive: true });
                            writeFileSync(path.join(dir, 'layout', `${image}.json`), JSON.stringify(await page.texts()));
                        },
                        /** The same instants of an animation on both sides: a picture of the region every `step` ms of stopped time. */
                        frames: async (animation, { count = 24, step = 16, clip, start } = {}) => {
                            if (!only.test(animation)) return;
                            const folder = path.join(dir, 'frames', animation);
                            mkdirSync(folder, { recursive: true });
                            const [x, y, width, height] = clip ?? [0, 0, variant.width, variant.height];
                            // The first picture is the rest, the others follow what `start` does
                            for (let i = 0; i <= count; i++) {
                                if (i === 1) await start?.();
                                if (i) await page.advance(step);
                                writeFileSync(path.join(folder, `${String(i * step).padStart(5, '0')}.png`), await page.picture({ x, y, width, height }));
                            }
                        },
                    });
                    console.log(`${opt.side} ${name} ${state}: ok${page.errors.length ? `, console: ${[...new Set(page.errors)].join(' | ').slice(0, 600)}` : ''}`);
                } catch (error) {
                    failed++;
                    console.log(`${opt.side} ${name} ${state}: FAILED ${error.message.slice(0, 400)}`);
                    // An app that did not open has no picture: the next states still run
                    await page.picture().then((image) => writeFileSync(path.join(dir, `FAILED-${state}.png`), image), () => {});
                }
            }
        });
    }
    // Chrome's helpers can keep the pipes open
    process.exit(failed ? 1 : 0);
}

async function prepare(chrome, variant, scenario) {
    const { send, evaluate, on } = chrome;
    const errors = [];
    const phone = variant.width < 600;
    const base = variant.urls?.[opt.side] ?? opt.url;
    await send('Emulation.setDeviceMetricsOverride', {
        width: variant.width, height: variant.height, deviceScaleFactor: Number(opt.scale), mobile: false,
    });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: variant.dark ? 'dark' : 'light' }] });
    await send('Emulation.setLocaleOverride', { locale: variant.lang }).catch(() => {});
    await send('Page.addScriptToEvaluateOnNewDocument', {
        source: `${CLOCK};Object.defineProperty(navigator, 'language', { get: () => ${JSON.stringify(variant.lang)} });
            Object.defineProperty(navigator, 'languages', { get: () => [${JSON.stringify(variant.lang)}] });`,
    });
    if (variant.userAgent) await send('Emulation.setUserAgentOverride', { userAgent: variant.userAgent, platform: variant.platform, userAgentMetadata: variant.userAgentMetadata });
    if (opt.replay) {
        mkdirSync(opt.replay, { recursive: true });
        await send('Fetch.enable', { patterns: scenario.replay.map((host) => ({ urlPattern: `*://${host}/*` })) });
    }
    const pending = new Set();
    let lastRequest = 0;
    on((method, p) => {
        if (method === 'Network.requestWillBeSent' && !p.request.url.startsWith('data:')) { pending.add(p.requestId); lastRequest = Date.now(); }
        if (method === 'Network.loadingFinished' || method === 'Network.loadingFailed') { pending.delete(p.requestId); lastRequest = Date.now(); }
        if (method === 'Page.frameNavigated' && !p.frame.parentId) pending.clear();
        if (method === 'Runtime.exceptionThrown') errors.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text);
        if (method === 'Runtime.consoleAPICalled' && p.type === 'error') errors.push(p.args.map((a) => a.value ?? a.description).join(' '));
        if (method === 'Network.responseReceived' && p.response.status >= 400) errors.push(`${p.response.status} ${p.response.url}`);
        if (method === 'Fetch.requestPaused') answer(p).catch((e) => errors.push(`replay: ${e.message}`));
    });
    async function answer({ requestId, request }) {
        const cors = [
            { name: 'access-control-allow-origin', value: '*' },
            { name: 'access-control-allow-headers', value: '*, authorization, cache-control, content-type' },
            { name: 'access-control-allow-methods', value: '*' },
        ];
        const reply = (status, body = '', type = 'text/plain') =>
            send('Fetch.fulfillRequest', {
                requestId, responseCode: status, body: Buffer.from(body).toString('base64'),
                responseHeaders: [...cors, { name: 'content-type', value: type }],
            });
        if (request.method === 'OPTIONS') return reply(200);
        const own = scenario.answer?.({ method: request.method, url: request.url, body: request.postData });
        if (own) return reply(own.status ?? 200, own.body ?? '', own.type);
        if (request.method !== 'GET') return reply(200);
        const file = path.join(opt.replay, createHash('sha1').update(request.url).digest('hex'));
        if (!existsSync(`${file}.json`)) {
            const response = await fetch(request.url);
            const body = Buffer.from(await response.arrayBuffer());
            writeFileSync(file, body);
            writeFileSync(`${file}.json`, JSON.stringify({ url: request.url, status: response.status, type: response.headers.get('content-type') }));
        }
        const { status, type } = JSON.parse(readFileSync(`${file}.json`, 'utf8'));
        return reply(status, readFileSync(file), type ?? undefined);
    }

    const mouse = (type, x, y, more = {}) => send('Input.dispatchMouseEvent', { type, x, y, ...more });
    /** The middle of the element: [x, y], a CSS selector (css:…), or a text of the accessibility tree. */
    const find = async (target, { role, nth = 0, timeout = 8000 } = {}) => {
        if (Array.isArray(target)) return target;
        const deadline = Date.now() + timeout;
        for (;;) {
            const points = target.startsWith('css:') ? await bySelector(target.slice(4)) : await byText(target, role);
            if (points.length > nth) return points[nth];
            if (Date.now() > deadline) throw new Error(`nothing to point at: ${target}`);
            await sleep(100);
        }
    };
    const bySelector = (selector) => evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.getBoundingClientRect())
        .filter((r) => r.width && r.bottom > 0 && r.top < innerHeight).map((r) => [r.x + r.width / 2, r.y + r.height / 2])`);
    async function byText(text, role) {
        const { nodes } = await send('Accessibility.getFullAXTree');
        const points = [];
        for (const node of nodes) {
            if (node.ignored || !node.backendDOMNodeId || (role && node.role?.value !== role)) continue;
            if ((node.name?.value ?? '').trim() !== text) continue;
            const quad = await send('DOM.getBoxModel', { backendNodeId: node.backendDOMNodeId }).catch(() => null);
            if (!quad?.model.width) continue;
            const [x0, y0, , , x1, y1] = quad.model.border;
            const y = (y0 + y1) / 2;
            if (y > 0 && y < variant.height) points.push([(x0 + x1) / 2, y]);
        }
        return points;
    }
    const waitFor = async (text, timeout = 15000) => {
        const deadline = Date.now() + timeout;
        for (;;) {
            const { nodes } = await send('Accessibility.getFullAXTree').catch(() => ({ nodes: [] }));
            if (nodes.some((n) => !n.ignored && (n.name?.value ?? '').includes(text))) return;
            if (Date.now() > deadline) throw new Error(`never shown: ${text}`);
            await sleep(100);
        }
    };
    /** Until nothing was asked of the network for a moment. */
    const settled = async (ms = 500, most = 8000) => {
        const end = Date.now() + most;
        while (Date.now() < end && (pending.size || Date.now() - lastRequest < ms)) await sleep(50);
        await sleep(ms);
    };
    const actions = {
        evaluate, sleep, send, find,
        waitFor, settled,
        /** Opens a page with an empty storage but the variant's, until a text is there and the requests are over. */
        async open(address, { storage = {}, until, wait = 500, script = '' } = {}) {
            const target = new URL(address, base).href;
            await send('Page.navigate', { url: 'about:blank' });
            await send('Storage.clearDataForOrigin', { origin: new URL(base).origin, storageTypes: 'local_storage,indexeddb' });
            const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', {
                source: `${script};if (location.origin !== 'null') Object.entries(${JSON.stringify({ ...variant.storage, ...storage })}).forEach(([k, v]) => localStorage.setItem(k, v))`,
            });
            await send('Page.navigate', { url: target });
            if (until) await waitFor(until);
            await settled(wait);
            await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
            await mouse('mouseMoved', variant.width - 1, variant.height / 2);
        },
        async click(target, options) {
            const [x, y] = await find(target, options);
            await mouse('mouseMoved', x, y);
            await mouse('mousePressed', x, y, { button: 'left', clickCount: 1 });
            await mouse('mouseReleased', x, y, { button: 'left', clickCount: 1 });
        },
        async hover(target, options) {
            const [x, y] = await find(target, options);
            await mouse('mouseMoved', x, y);
        },
        async drag([x0, y0], [x1, y1]) {
            await mouse('mouseMoved', x0, y0);
            await mouse('mousePressed', x0, y0, { button: 'left', clickCount: 1 });
            for (let i = 1; i <= 8; i++) await mouse('mouseMoved', x0 + ((x1 - x0) * i) / 8, y0 + ((y1 - y0) * i) / 8, { button: 'left', buttons: 1 });
            await mouse('mouseReleased', x1, y1, { button: 'left', clickCount: 1 });
        },
        wheel: (deltaY, [x, y] = [variant.width / 2, variant.height / 2]) => mouse('mouseWheel', x, y, { deltaX: 0, deltaY }),
        /** Takes the pointer off everything. */
        away: () => mouse('mouseMoved', variant.width - 1, variant.height / 2),
        type: (text) => send('Input.insertText', { text }),
        async key(key, { code = key, keyCode, modifiers = 0 } = {}) {
            const codes = { Tab: 9, Enter: 13, Escape: 27, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Backspace: 8, ' ': 32 };
            const event = { key, code, modifiers, windowsVirtualKeyCode: keyCode ?? codes[key] ?? 0, ...(key === 'Enter' ? { text: '\r' } : key === ' ' ? { text: ' ' } : {}) };
            await send('Input.dispatchKeyEvent', { type: 'keyDown', ...event });
            await send('Input.dispatchKeyEvent', { type: 'keyUp', ...event, text: undefined });
        },
        clock: {
            freeze: () => evaluate('__clock.freeze()'),
            advance: async (ms) => { await evaluate(`__clock.advance(${ms})`); await sleep(120); },
            release: () => evaluate('__clock.release()'),
        },
        phone,
    };
    const picture = async (region) => {
        // The region is asked in the coordinates of the document
        const [left, top] = region ? await evaluate('[scrollX, scrollY]') : [];
        const clip = region && { ...region, x: region.x + left, y: region.y + top, scale: 1 };
        const { data } = await send('Page.captureScreenshot', { format: 'png', clip });
        return Buffer.from(data, 'base64');
    };
    // Two real frames after the step: what was drawn reaches the screen
    const advance = async (ms) => { await evaluate(`__clock.advance(${ms})`); await sleep(34); };
    // The box of a text is its lines, each as high as its line height, cut by its element: not the element, which can be wider
    const texts = () => evaluate(`[...document.querySelectorAll('body *:not(script, style)')].flatMap((e) => {
        const nodes = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim());
        if (!nodes.length || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return [];
        const style = getComputedStyle(e), box = e.getBoundingClientRect(), range = document.createRange();
        const lines = nodes.flatMap((n) => (range.selectNodeContents(n), [...range.getClientRects()])).filter((r) => r.width && r.height);
        if (!lines.length) return [];
        const around = (parseFloat(style.lineHeight) || lines[0].height) - lines[0].height;
        let [left, top] = ['left', 'top'].map((k) => Math.min(...lines.map((r) => r[k]))), [right, bottom] = ['right', 'bottom'].map((k) => Math.max(...lines.map((r) => r[k])));
        top -= around / 2, bottom += around / 2;
        if (style.display !== 'inline') left = Math.max(left, box.left), top = Math.max(top, box.top), right = Math.min(right, box.right), bottom = Math.min(bottom, box.bottom);
        if (right - left < 2 || bottom - top < 2) return [];
        return [{ text: nodes.map((n) => n.data).join('').trim(), x: left, y: top, width: right - left, height: bottom - top }];
    })`);
    return { errors, actions, picture, advance, texts };
}

/** The same actions on an app drawn off screen by ReferenceServer.kt. */
function prepareNative(base, variant) {
    const post = async (route, body = {}) => {
        const response = await fetch(`${base.replace('compose:', 'http:')}/${route}`, { method: 'POST', body: JSON.stringify(body) });
        const answer = Buffer.from(await response.arrayBuffer());
        if (!response.ok) throw new Error(`${route}: ${answer.toString().slice(0, 300)}`);
        return answer;
    };
    const phone = variant.width < 600;
    const tree = async () => JSON.parse((await post('tree')).toString());
    const inside = (n) => n.width && n.height && n.y + n.height / 2 > 0 && n.y + n.height / 2 < variant.height && n.x + n.width / 2 > 0 && n.x + n.width / 2 < variant.width;
    const find = async (target, { nth = 0, timeout = 8000 } = {}) => {
        if (Array.isArray(target)) return target;
        if (target.startsWith('css:')) throw new Error(`no selector in a native app: ${target}`);
        const deadline = Date.now() + timeout;
        for (;;) {
            const found = (await tree()).filter((n) => inside(n) && n.texts.some((t) => t.trim() === target));
            if (found.length > nth) return [found[nth].x + found[nth].width / 2, found[nth].y + found[nth].height / 2];
            if (Date.now() > deadline) throw new Error(`nothing to point at: ${target}`);
            await sleep(100);
        }
    };
    const waitFor = async (text, timeout = 15000) => {
        const deadline = Date.now() + timeout;
        while (!(await tree()).some((n) => n.texts.some((t) => t.includes(text)))) {
            if (Date.now() > deadline) throw new Error(`never shown: ${text}`);
            await sleep(100);
        }
    };
    const pointer = (type, [x, y], more = {}) => post('pointer', { type, x, y, ...more });
    const away = () => pointer('move', [variant.width - 1, variant.height / 2]);
    const none = (name) => () => { throw new Error(`${name}: not in a native app`); };
    const actions = {
        find, waitFor, sleep, away, phone, evaluate: none('evaluate'), send: none('send'),
        /** The app says nothing of its requests: a moment is all there is. */
        settled: (ms = 500) => sleep(ms * 2),
        async open(address, { until, wait = 500, opening } = {}) {
            await post('open', { width: variant.width, height: variant.height, scale: Number(opt.scale), dark: !!variant.dark, touch: phone, address, ...variant.opening, ...opening });
            if (until) await waitFor(until);
            await sleep(wait * 2);
            await away();
        },
        async click(target, options) {
            const point = await find(target, options);
            for (const type of ['move', 'down', 'up']) await pointer(type, point);
        },
        hover: async (target, options) => pointer('move', await find(target, options)),
        async drag(from, to) {
            await pointer('move', from);
            await pointer('down', from);
            for (let i = 1; i <= 8; i++) await pointer('move', from.map((v, k) => v + ((to[k] - v) * i) / 8));
            await pointer('up', to);
        },
        wheel: (deltaY, at = [variant.width / 2, variant.height / 2]) => pointer('scroll', at, { deltaY }),
        type: (text) => post('type', { text }),
        key: (key) => post('key', { key }),
        clock: { freeze: () => post('freeze'), advance: (ms) => post('advance', { ms }), release: () => post('release') },
    };
    const texts = async () => (await tree()).flatMap(({ texts: [text], x, y, width, height }) => (width && height ? [{ text: text.trim(), x, y, width, height }] : []));
    return { errors: [], actions, texts, picture: (region) => post('shot', region), advance: (ms) => post('advance', { ms }) };
}

/** The texts of both sides, matched by what they say and their order: what moved by more than half a pixel. */
function layout([before, after]) {
    const only = new RegExp(opt.only);
    for (const variant of readdirSync(before)) {
        const folder = path.join(before, variant, 'layout');
        if (!existsSync(folder)) continue;
        for (const file of readdirSync(folder).filter((f) => only.test(f))) {
            const other = path.join(after, variant, 'layout', file);
            if (!existsSync(other)) continue;
            const left = JSON.parse(readFileSync(other, 'utf8'));
            console.log(`${variant} ${file.replace('.json', '')}: text | x y width height before | moved by`);
            const plain = (text) => text.toLowerCase();
            for (const b of JSON.parse(readFileSync(path.join(folder, file), 'utf8'))) {
                const at = left.findIndex((a) => plain(a.text) === plain(b.text));
                const box = ['x', 'y', 'width', 'height'];
                const show = (values) => values.map((v) => Number(v.toFixed(1))).join(' ');
                const a = at < 0 ? null : left.splice(at, 1)[0];
                const moved = a && box.map((k) => a[k] - b[k]);
                // Compose rounds a text's width up to a whole pixel
                if (!a || moved.some((d, i) => Math.abs(d) > (i === 2 ? 1 : 0.5))) console.log(`  ${b.text.slice(0, 40)} | ${show(box.map((k) => b[k]))} | ${a ? show(moved) : 'MISSING'}`);
            }
            for (const a of left) console.log(`  ${a.text.slice(0, 40)} | only after, at ${Math.round(a.x)} ${Math.round(a.y)}`);
        }
    }
}

// Runs in a blank page: the share of the pixels that differ, and of the 4 px blocks, whose average doesn't see how
// two engines smooth the same glyph but does see what moved or changed color
const DIFF = `async (a, b, regions) => {
    const load = async (d) => createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob());
    const [A, B] = await Promise.all([load(a), load(b)]);
    const w = Math.max(A.width, B.width), h = Math.max(A.height, B.height);
    const pixels = (i) => { const c = new OffscreenCanvas(w, h).getContext('2d'); c.drawImage(i, 0, 0); return c.getImageData(0, 0, w, h).data; };
    const pa = pixels(A), pb = pixels(B);
    let differ = 0;
    const N = 4, bw = Math.ceil(w / N), bh = Math.ceil(h / N), blocks = new Float32Array(bw * bh);
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
        const s = [0, 0, 0]; let n = 0;
        for (let y = by * N; y < Math.min(h, by * N + N); y++) for (let x = bx * N; x < Math.min(w, bx * N + N); x++) {
            const i = (y * w + x) * 4; let m = 0;
            for (let c = 0; c < 3; c++) { const d = pa[i + c] - pb[i + c]; s[c] += d; m = Math.max(m, Math.abs(d)); }
            if (m > 24) differ++;
            n++;
        }
        blocks[by * bw + bx] = Math.max(...s.map((v) => Math.abs(v) / n));
    }
    const moved = [...blocks].filter((v) => v > 20).length / blocks.length;
    // Neighbouring blocks make a region
    const seen = new Uint8Array(blocks.length), found = [];
    for (let i = 0; i < blocks.length; i++) {
        if (seen[i] || blocks[i] <= 20) continue;
        const r = { x0: bw, y0: bh, x1: 0, y1: 0, n: 0 }, todo = [i]; seen[i] = 1;
        while (todo.length) {
            const j = todo.pop(), x = j % bw, y = (j - x) / bw;
            r.x0 = Math.min(r.x0, x); r.x1 = Math.max(r.x1, x); r.y0 = Math.min(r.y0, y); r.y1 = Math.max(r.y1, y); r.n++;
            for (let dy = -3; dy <= 3; dy++) for (let dx = -4; dx <= 4; dx++) {
                const nx = x + dx, ny = y + dy, k = ny * bw + nx;
                if (nx >= 0 && ny >= 0 && nx < bw && ny < bh && !seen[k] && blocks[k] > 20) { seen[k] = 1; todo.push(k); }
            }
        }
        found.push(r);
    }
    found.sort((p, q) => q.n - p.n);
    const out = new OffscreenCanvas(w * 3 + 40, h), c = out.getContext('2d');
    c.fillStyle = '#888'; c.fillRect(0, 0, out.width, h);
    c.drawImage(A, 0, 0); c.drawImage(B, w + 20, 0);
    c.globalAlpha = 0.25; c.drawImage(B, 2 * w + 40, 0); c.globalAlpha = 1;
    for (let i = 0; i < blocks.length; i++) if (blocks[i] > 20) { c.fillStyle = 'rgba(255,0,0,' + Math.min(1, blocks[i] / 90) + ')'; c.fillRect(2 * w + 40 + (i % bw) * N, Math.floor(i / bw) * N, N, N); }
    const bytes = new Uint8Array(await (await out.convertToBlob()).arrayBuffer());
    let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return { size: [A.width, A.height, B.width, B.height], differ: differ / (w * h), moved,
        regions: found.slice(0, regions).map((r) => [r.x0 * N, r.y0 * N, (r.x1 - r.x0 + 1) * N, (r.y1 - r.y0 + 1) * N]), image: btoa(s) };
}`;

async function diff() {
    const [before, after] = args;
    const out = path.join(path.dirname(before), 'diff');
    const only = new RegExp(opt.only);
    await withPage(async ({ evaluate }) => {
        for (const variant of readdirSync(before)) {
            if (!existsSync(path.join(after, variant))) continue;
            mkdirSync(path.join(out, variant), { recursive: true });
            for (const image of readdirSync(path.join(before, variant)).sort()) {
                if (!image.endsWith('.png') || !only.test(`${variant}/${image}`)) continue;
                const other = path.join(after, variant, image);
                if (!existsSync(other)) { console.log(`${variant}/${image}: missing after`); continue; }
                const [a, b] = [path.join(before, variant, image), other].map((f) => readFileSync(f).toString('base64'));
                const r = await evaluate(`(${DIFF})(${JSON.stringify(a)}, ${JSON.stringify(b)}, ${Number(opt.regions)})`);
                writeFileSync(path.join(out, variant, image), Buffer.from(r.image, 'base64'));
                const regions = r.regions.map(([x, y, w, h]) => `${x},${y} ${w}x${h}`).join('; ');
                console.log(`${variant}/${image.replace('.png', '')}: moved ${(r.moved * 100).toFixed(2)}%, pixels ${(r.differ * 100).toFixed(2)}%${regions ? ` [${regions}]` : ''}`);
            }
        }
    });
}

// Runs in a blank page. How far each frame is from the first and the last tells how advanced it is: comparing the two
// curves gives the lag of one side on the other, whatever small constant difference their pictures have
const MOTION = `async (a, b) => {
    const load = async (list) => Promise.all(list.map(async (d) => {
        const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob());
        const w = Math.ceil(i.width / 4), h = Math.ceil(i.height / 4), c = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
        c.imageSmoothingQuality = 'high'; c.drawImage(i, 0, 0, w, h);
        return c.getImageData(0, 0, w, h).data;
    }));
    const far = (p, q) => { let s = 0; for (let i = 0; i < p.length; i += 4) s += Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]); return s / p.length; };
    const [A, B] = [await load(a), await load(b)];
    const course = (F) => F.map((f) => { const s = far(f, F[0]), e = far(f, F.at(-1)); return s + e < 0.01 ? 1 : s / (s + e); });
    return { a: course(A), b: course(B), apart: A.map((f, i) => far(f, B[i])), total: [far(A[0], A.at(-1)), far(B[0], B.at(-1))] };
}`;

async function motion() {
    const [before, after] = args;
    const only = new RegExp(opt.only);
    await withPage(async ({ evaluate }) => {
        for (const variant of readdirSync(before)) {
            const root = path.join(before, variant, 'frames');
            if (!existsSync(root)) continue;
            for (const animation of readdirSync(root).sort()) {
                const other = path.join(after, variant, 'frames', animation);
                if (!only.test(animation)) continue;
                if (!existsSync(other)) { console.log(`${variant}/${animation}: missing after`); continue; }
                const names = readdirSync(path.join(root, animation)).filter((n) => existsSync(path.join(other, n))).sort();
                const read = (dir) => names.map((n) => readFileSync(path.join(dir, n)).toString('base64'));
                const [a, b] = [read(path.join(root, animation)), read(other)].map((frames) => JSON.stringify(frames));
                const r = await evaluate(`(${MOTION})(${a}, ${b})`);
                const strips = path.join(path.dirname(before), 'strips', variant);
                mkdirSync(strips, { recursive: true });
                writeFileSync(path.join(strips, `${animation}.png`), Buffer.from(await evaluate(`(${STRIP})(${a}, ${b}, ${JSON.stringify(names)})`), 'base64'));
                ['before', 'after'].forEach((side, i) => { if (r.total[i] < 0.01 && r[side[0]].every((v) => v === 1)) console.log(`${variant}/${animation}: ${side} DOES NOT MOVE, check what starts it`); });
                const percent = (v) => `${Math.round(v * 100)}`.padStart(3);
                // The shift in time that brings the two courses closest, then what is left between them
                const value = (list, i) => { const j = Math.min(Math.max(i, 0), list.length - 1), k = Math.floor(j); return list[k] + (list[Math.min(k + 1, list.length - 1)] - list[k]) * (j - k); };
                const gap = (shift) => Math.max(...r.a.map((v, i) => Math.abs(v - value(r.b, i + shift))));
                const shifts = Array.from({ length: 81 }, (_, i) => (i - 40) / 4), lag = shifts.reduce((m, s) => (gap(s) < gap(m) - 0.005 || (Math.abs(gap(s) - gap(m)) <= 0.005 && Math.abs(s) < Math.abs(m)) ? s : m));
                const step = names.length > 1 ? parseInt(names[1]) - parseInt(names[0]) : 0;
                console.log(`${variant}/${animation}: after is ${Math.abs(lag * step)} ms ${lag > 0 ? 'late' : 'early'}, then ${percent(gap(lag))} points apart at most; first ${r.apart[0].toFixed(2)}, last ${r.apart.at(-1).toFixed(2)} apart; moves ${r.total.map((t) => t.toFixed(2)).join(' / ')}`);
                console.log(`   ms     ${names.map((n) => String(parseInt(n)).padStart(4)).join('')}\n   before ${r.a.map(percent).map((s) => ' ' + s).join('')}\n   after  ${r.b.map(percent).map((s) => ' ' + s).join('')}`);
            }
        }
    });
}

// Runs in a blank page: the frames of the two sides in two rows, one frame out of a few when there are many
const STRIP = `async (a, b, names) => {
    const every = Math.ceil(a.length / 14), keep = (list) => list.filter((_, i) => i % every === 0);
    const load = (list) => Promise.all(keep(list).map(async (d) => createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob())));
    const [A, B] = [await load(a), await load(b)], width = Math.min(A[0].width, 240), height = Math.round(A[0].height * width / A[0].width);
    const canvas = new OffscreenCanvas(A.length * (width + 6), 2 * (height + 6) + 16), c = canvas.getContext('2d');
    c.fillStyle = '#f0f'; c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.imageSmoothingQuality = 'high';
    keep(names).forEach((name, i) => c.fillText(parseInt(name) + ' ms', i * (width + 6) + 4, 12));
    [A, B].forEach((row, y) => row.forEach((image, x) => c.drawImage(image, x * (width + 6), 16 + y * (height + 6), width, height)));
    const bytes = new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer());
    let text = ''; for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(text);
}`;

// Runs in a blank page: the first picture that is not blank, and the first after which nothing large changes
const SEEN = `async (frames) => {
    const pictures = [];
    for (const d of frames) {
        const i = await createImageBitmap(await (await fetch('data:image/jpeg;base64,' + d)).blob());
        const c = new OffscreenCanvas(i.width >> 2, i.height >> 2).getContext('2d', { willReadFrequently: true });
        c.imageSmoothingQuality = 'high'; c.drawImage(i, 0, 0, i.width >> 2, i.height >> 2);
        pictures.push(c.getImageData(0, 0, i.width >> 2, i.height >> 2).data);
    }
    const share = (p, q) => { let n = 0; for (let i = 0; i < p.length; i += 4) if (Math.max(...[0, 1, 2].map((c) => Math.abs(p[i + c] - q[i + c]))) > 20) n++; return n / (p.length / 4); };
    const blank = (p) => { let n = 0; for (let i = 4; i < p.length; i += 4) if (Math.abs(p[i] - p[0]) + Math.abs(p[i + 1] - p[1]) + Math.abs(p[i + 2] - p[2]) > 30) n++; return n / (p.length / 4) < 0.003; };
    const far = pictures.map((p) => share(p, pictures.at(-1)));
    return { first: pictures.findIndex((p) => !blank(p)), content: far.findLastIndex((f) => f > 0.02) + 1 };
}`;

async function load() {
    const scenario = (await import(pathToFileURL(path.resolve(args[0])))).default;
    const sides = args.slice(1).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]);
    const names = opt.variant?.split(',') ?? Object.keys(scenario.variants);
    const middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];
    for (const name of names) {
        const variant = { width: 1280, height: 800, storage: {}, lang: 'en-US', ...scenario.variants[name] };
        const got = Object.fromEntries(sides.map(([side]) => [side, { first: [], second: [] }]));
        for (let run = 0; run < Number(opt.runs); run++) {
            for (const [side, url] of run % 2 ? [...sides].reverse() : sides) {
                await withPage(async (chrome) => {
                    const { send, evaluate, on } = chrome;
                    const { actions } = await prepare(chrome, variant, scenario);
                    await send('Page.addScriptToEvaluateOnNewDocument', {
                        source: `if (location.origin !== 'null') Object.entries(${JSON.stringify(variant.storage)}).forEach(([k, v]) => localStorage.setItem(k, v))`,
                    });
                    if (opt.slow) {
                        await send('Emulation.setCPUThrottlingRate', { rate: 4 });
                        await send('Network.emulateNetworkConditions', { offline: false, latency: 85, downloadThroughput: 1.1e6, uploadThroughput: 5e5 });
                    }
                    let frames = [], bytes = 0, start = 0;
                    on((method, p) => {
                        if (method === 'Page.screencastFrame') { frames.push([p.metadata.timestamp, p.data]); send('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => {}); }
                        if (method === 'Network.requestWillBeSent' && p.type === 'Document') start ||= p.wallTime;
                        if (method === 'Network.loadingFinished') bytes += p.encodedDataLength;
                    });
                    for (const visit of ['first', 'second']) {
                        await send('Page.navigate', { url: 'about:blank' });
                        await sleep(300);
                        frames = []; bytes = 0; start = 0;
                        await send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 800, maxHeight: 800 });
                        await send('Page.navigate', { url });
                        await actions.settled(1000, 30000);
                        await send('Page.stopScreencast');
                        const kept = frames.filter(([at]) => at >= start), total = bytes;
                        await send('Page.navigate', { url: 'about:blank' });
                        // The pictures of the last run, to check what the figures speak of
                        const folder = path.join(opt.out, 'load', name, `${side}-${visit}${opt.slow ? '-slow' : ''}`);
                        rmSync(folder, { recursive: true, force: true });
                        mkdirSync(folder, { recursive: true });
                        for (const [at, d] of kept) writeFileSync(path.join(folder, `${String(Math.round((at - start) * 1000)).padStart(6, '0')}.jpg`), Buffer.from(d, 'base64'));
                        const seen = await evaluate(`(${SEEN})(${JSON.stringify(kept.map(([, d]) => d))})`);
                        const at = (i) => (kept[i][0] - start) * 1000;
                        got[side][visit].push({ first: at(seen.first), content: at(seen.content), bytes: total });
                    }
                });
            }
        }
        for (const [side] of sides) for (const visit of ['first', 'second']) {
            const list = got[side][visit], of = (key) => { const v = list.map((r) => r[key]); return `${Math.round(middle(v))} ms (${Math.round(Math.min(...v))}-${Math.round(Math.max(...v))})`; };
            console.log(`${name} ${side}, ${visit} visit: something at ${of('first')}, the content at ${of('content')}, ${(middle(list.map((r) => r.bytes)) / 1e6).toFixed(2)} MB`);
        }
    }
}

if (mode === 'shoot') await shoot();
else if (mode === 'load') { await load(); process.exit(0); }
else if (mode === 'motion') { await motion(); process.exit(0); }
else if (mode === 'layout') layout(args);
else if (mode === 'diff') { await diff(); process.exit(0); }
else console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\nimport ')[0].split('\n').slice(1).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
