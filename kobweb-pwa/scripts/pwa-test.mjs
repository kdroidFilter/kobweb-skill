// pwa-test.mjs SITE LINK [STORAGE] : is each new version of the site really the one shown? (Node 22+, Chrome)
//
// SITE is an exported site after pwa.mjs, LINK the path of a page its home links to, STORAGE the localStorage of a known visitor
// as JSON, when a new one is sent elsewhere. The site is served as a static host does (ten minutes
// of browser cache for every file), new versions are published while it is open, one of them broken, and the network is cut.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import os from 'node:os';
import path from 'node:path';

const [site, link, storage = '{}'] = process.argv.slice(2);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const temporary = mkdtempSync(path.join(os.tmpdir(), 'pwa-test-'));
const page = readFileSync(path.join(site, 'index.html'), 'utf8');
const root = /register\('(.*)\/service-worker\.js'/.exec(page)?.[1];
if (root === undefined) throw new Error('Run pwa.mjs on this site first');
const main = (/<script src="[^":]*\/([^/"]+\.js)"><\/script>\s*<\/body>/.exec(page) ?? /<link rel="preload" as="script" href="[^":]*\/([^/"]+\.js)"/.exec(page))[1];
const hashOf = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16);

/** The site with another script, as a new export would have. */
function version(number, broken = false) {
    const folder = path.join(temporary, `v${number}${broken ? '-broken' : ''}`);
    cpSync(site, folder, { recursive: true });
    const code = `window.siteVersion = ${number};\n${readFileSync(path.join(site, main), 'utf8')}`;
    writeFileSync(path.join(folder, main), broken ? `${code} ` : code);
    const worker = readFileSync(path.join(folder, 'service-worker.js'), 'utf8');
    writeFileSync(path.join(folder, 'service-worker.js'), worker.replace(/const VERSION = '.*'/, `const VERSION = 'v${number}'`).replace(new RegExp(`("${main}":")[0-9a-f]+`), `$1${hashOf(code)}`));
    return folder;
}

let folder = version(1), online = true;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = createServer((request, response) => {
    if (process.env.LOG && /worker|\?v=/.test(request.url)) console.log('      ', Math.round(performance.now()), online, path.basename(folder), request.url);
    if (!online) return request.socket.destroy();
    const asked = decodeURIComponent(new URL(request.url, 'http://x').pathname).slice(root.length) || '/';
    const file = [asked, `${asked}.html`, `${asked}/index.html`].map((p) => path.join(folder, p)).find((f) => existsSync(f) && statSync(f).isFile());
    response.writeHead(file ? 200 : 404, { 'content-type': types[path.extname(file ?? '.html')] ?? 'application/octet-stream', 'cache-control': 'max-age=600' }).end(readFileSync(file ?? path.join(folder, '404.html')));
});
await new Promise((resolve) => server.listen(0, resolve));
const home = `http://localhost:${server.address().port}${root}/`;

const CHROME = process.env.CHROME_PATH ?? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(temporary, 'profile')}`, '--no-first-run', '--window-size=1280,900', 'about:blank']);
const address = await new Promise((resolve) => { let said = ''; chrome.stderr.on('data', (text) => { said += text; const found = /ws:\/\/\S+/.exec(said); if (found) resolve(found[0]); }); });
const socket = new WebSocket(address);
await new Promise((resolve) => (socket.onopen = resolve));
const waiting = new Map();
let last = 0;
socket.onmessage = ({ data }) => { const { id, result, error } = JSON.parse(data); waiting.get(id)?.(error ? { error } : result); waiting.delete(id); };
const send = (method, params = {}, sessionId) => new Promise((resolve) => { waiting.set(++last, resolve); socket.send(JSON.stringify({ id: last, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
await send('Page.enable', {}, sessionId);
await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.protocol === 'http:') Object.entries(${storage}).forEach(([key, value]) => localStorage.setItem(key, value))` }, sessionId);
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId)).result?.value;
const open = async (url) => { await send('Page.navigate', { url }, sessionId); await sleep(300); };
const until = async (expression, seconds = 20) => { const start = Date.now(); while (Date.now() - start < seconds * 1000) { if (await evaluate(expression)) return Date.now() - start; await sleep(50); } return null; };
/** The version of the script in each address of the cache, and of the worker in charge. */
const kept = () => evaluate(`(async () => {
    const names = (await caches.keys()).filter((name) => name.startsWith('files '));
    const cache = await caches.open(names[0]);
    const all = (await cache.keys()).map(({ url }) => url);
    const scripts = await Promise.all(all.filter((url) => url.includes('/${main}?')).map(async (url) => (await (await cache.match(url)).text()).slice(0, 40).match(/siteVersion = (\\d+)/)?.[1]));
    const paths = all.map((url) => url.split('?')[0]);
    return 'scripts ' + scripts + ', twice ' + paths.filter((p, i) => paths.indexOf(p) !== i).length + ', caches ' + names.length;
})()`);
const text = `document.getElementById('_kobweb-root')?.innerText.trim().length > 20`;

let failed = 0;
const say = (name, right, detail = '') => { if (!right) failed++; console.log(`${right ? 'ok    ' : 'FAILED'} ${name} ${detail}`); };
const shown = (number) => `window.siteVersion === ${number} && ${text}`;

await open(home);
say('first visit', (await until(shown(1))) !== null);
say('worker ready', (await until(`navigator.serviceWorker.controller !== null`)) !== null);
await evaluate(`caches.open('of another site').then((cache) => cache.put('/x', new Response('x')))`);
await sleep(4500);
say('one version kept', (await kept()) === 'scripts 1, twice 0, caches 1', await kept());

online = false;
await open(home);
say('offline, home', (await until(shown(1))) !== null);
await open(home + link);
say(`offline, /${link}`, (await until(shown(1))) !== null, await evaluate('location.pathname'));
await open(`${home}no/such/page`);
say('offline, an address without file', (await until('window.siteVersion === 1')) !== null);
online = true;

folder = version(2);
await open(home);
const taken = await until(shown(2));
say('new version, nothing touched: shown by itself', taken !== null, `after ${taken} ms`);
say('nothing left of the old one', (await kept()) === 'scripts 2, twice 0, caches 1', await kept());

await evaluate(`dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift' })); window.mine = true`);
folder = version(3);
await evaluate(`navigator.serviceWorker.ready.then((r) => r.update()).then(() => {})`);
await until(`caches.open('files ' + new URL('${root}/', location.href)).then(async (c) => (await (await c.match((await c.keys()).find(({ url }) => url.includes('/${main}?')))).text()).includes('siteVersion = 3'))`);
await sleep(1500);
say('new version, page in use: left alone', await evaluate('window.mine === true && window.siteVersion === 2'));
say('its link exists', await evaluate(`!!document.querySelector('a[href$="/${link}"]')`));
await evaluate(`document.querySelector('a[href$="/${link}"]').click()`);
say('shown at the next link', (await until(shown(3))) !== null, await evaluate('location.pathname'));

folder = version(4, true);
await open(home);
await sleep(4000);
say('broken publication: the last good version stays', (await evaluate(shown(3))) === true, await kept());
folder = version(4);
await open(home);
say('repaired: shown', (await until(shown(4))) !== null, await kept());
online = false;
await open(home + link);
say('offline again, on the new version', (await until(shown(4))) !== null);
say('caches of the other sites untouched', await evaluate(`caches.has('of another site')`));

socket.close();
chrome.kill();
server.close();
await sleep(500);
rmSync(temporary, { recursive: true, force: true, maxRetries: 5 });
process.exit(failed ? 1 : 0);
