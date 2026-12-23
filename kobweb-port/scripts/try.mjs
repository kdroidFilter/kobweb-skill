// try.mjs FIXTURES HOST[,HOST…] [port 8500] [site http://localhost:8080]
// The site in any browser, by hand, with the answers compare.mjs has recorded: for a server that doesn't take the site's address yet.
// Only a GET recorded in FIXTURES gets an answer; every other one is a 503, and nothing reaches the listed hosts.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const [fixtures, hosts, port = 8500, site = 'http://localhost:8080'] = process.argv.slice(2);
if (!hosts) throw new Error('try.mjs FIXTURES HOST[,HOST…] [port] [site]');
const HOOK = `<script>{const real=window.fetch;window.fetch=(input,init)=>{const url=new URL(input.url??input,location.href);
if(!${JSON.stringify(hosts.split(','))}.includes(url.host))return real(input,init);
const get=(init?.method??input.method??'GET').toUpperCase()==='GET';
return real(get?'/__recorded?url='+encodeURIComponent(url.href):'/__refused',{signal:init?.signal})}}</script>`;

http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname === '/__refused') return response.writeHead(503).end();
    if (url.pathname === '/__recorded') {
        const file = path.join(fixtures, createHash('sha1').update(url.searchParams.get('url')).digest('hex'));
        if (!existsSync(`${file}.json`)) return response.writeHead(503).end();
        const { status, type } = JSON.parse(readFileSync(`${file}.json`, 'utf8'));
        return response.writeHead(status, { 'content-type': type ?? 'application/json' }).end(readFileSync(file));
    }
    // The site's server may refuse a request that comes from another address
    const { origin, referer, ...asked } = request.headers;
    const options = { method: request.method, headers: { ...asked, host: new URL(site).host, 'accept-encoding': 'identity' } };
    const upstream = http.request(site + request.url, options, (answer) => {
        if (!answer.headers['content-type']?.includes('text/html')) {
            response.writeHead(answer.statusCode, answer.headers);
            return answer.pipe(response);
        }
        let html = '';
        answer.setEncoding('utf8').on('data', (part) => (html += part)).on('end', () => {
            const { 'content-length': _, ...headers } = answer.headers;
            response.writeHead(answer.statusCode, headers).end(html.replace(/<head[^>]*>/, (head) => head + HOOK));
        });
    });
    upstream.on('error', () => response.writeHead(502).end());
    request.pipe(upstream);
}).listen(Number(port), 'localhost', () => console.log(`http://localhost:${port}`));
