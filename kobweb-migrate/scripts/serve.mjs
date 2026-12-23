// A static server that compresses, as a host does: serve.mjs DIR PORT [basePath]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
const [dir, port, base = ''] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.xml': 'text/xml' };
const cache = new Map();
createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (base && p.startsWith(base)) p = p.slice(base.length) || '/';
    const root = path.resolve(dir);
    const options = [p, `${p}.html`, path.join(p, 'index.html')].map((q) => path.join(root, q));
    let status = 200;
    let file = options.find((f) => f.startsWith(root) && existsSync(f) && statSync(f).isFile());
    if (!file) { file = path.join(root, '404.html'); status = 404; }
    if (!existsSync(file)) { res.writeHead(404); return res.end(); }
    const type = types[path.extname(file)] ?? 'application/octet-stream';
    const headers = { 'content-type': type, 'cache-control': /\.html$/.test(file) ? 'no-cache' : 'public, max-age=3600', vary: 'accept-encoding' };
    const key = `${file}:${statSync(file).mtimeMs}:${req.headers["accept-encoding"] ?? ""}`;
    let body = cache.get(key);
    const zip = !/\.(png|webp|woff2)$/.test(file) && /\bbr\b/.test(req.headers['accept-encoding'] ?? '');
    if (!body) { body = readFileSync(file); if (zip) body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }); cache.set(key, body); }
    if (zip) headers['content-encoding'] = 'br';
    res.writeHead(status, headers); res.end(body);
}).listen(Number(port), () => console.log(`http://localhost:${port}${base}`));
