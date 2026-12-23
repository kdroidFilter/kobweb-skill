# Waiting: loading and network

## Where the time goes

A first request to another origin costs 2 to 3 round trips to connect, one to wait, and the download; the server's compute is often the smallest part. On a far API, then, in order: fewer round trips in a row, a connection already open, closer answers. On a phone's first visit, the script to download and start usually decides.

## Requests

- **In a row → together.** List what each request really needs from the one before; often an id already in the URL. Ask the rest at once.
- **One answer for one screen** saves a round trip, but a larger answer can take as long as the two it replaces. Look at what still waits behind it, and measure on the heaviest page.
- **Never one request per item**: an endpoint takes the whole list.
- **Ask before the app runs.** A small script in the `<head>` can `fetch` what the URL's page reads first; the browser's cache then answers the app. The request must be identical (URL, headers), and cacheable.
- **`preconnect` to each other origin** the page will need, with `crossorigin` for `fetch`.
- **Preload on hover**: one listener for the page, about 80 ms of rest on the link, one at a time, nothing with `saveData`. Touch has no hover, and neither has a visitor who lands on the page: it doesn't replace a fast first answer.

## Cache

- Files named by a hash of their content: `public, max-age=31536000, immutable`. Pages, `sw.js` and a version file: revalidated at each visit.
- Data that changes with a version: put the version in its address.
- **A service worker**: never pages, and leave the script to the HTTP cache; served by the worker, Chrome can compile it again at each visit. Ship the way to remove it from the first day.
- **A missing file is a real 404**, never the index with a 200: an old page would run HTML as a script. The page reloads itself once when its own script is missing, and ignores the others': a blocked third-party script would reload it forever.
- Just after a deployment, a CDN can answer 404 for new files for some seconds, whence that reload.
- Try the cache with two successive real builds, on the host's own emulator.
- An edge cache in front of an API keeps cacheable GETs only; POST needs code at the edge.

## Weight

Read it compressed, as downloaded. List by type, largest first.

- **Pictures**: WebP or AVIF at the size shown, a crop of their own for phones.
- **What few visitors use** (a WASM database, an editor, a parser): loaded when needed. Prefer what the browser has: `DOMParser`, `Intl`.
- **Data tables in libraries** (time zones, locales): only the part used.
- **Fonts**: only those of the first screen at start.
- **Compression**: check that the host compresses each type; some go by `Content-Type` only (`.wasm`, binary formats). Some HTTP clients outside browsers never ask for gzip.

## The script

- Compare bundlers on your own build, compressed, once each is configured: webpack, esbuild and Rolldown end close to one another.
- **Splitting shortens the tasks, not the download.** ES modules, one `<script type="module">` per part in dependency order (a single tag can run them all in one task), and `modulepreload` for each. Groups by how often they change: language, framework, libraries, app.
- **Loading by route** is what would make the first download smaller. Kobweb 0.26 has none: every page is in the script, so weigh each library.
- **The cache gain of splitting is fragile.** Each part names the others by hash: a change in a shared part renames all that import it.
- A wrapper such as UMD, or webpack's module functions, can defer compiling to the page's thread. Plain ES modules compile while they download.
- After dead code elimination, run the production build: it can remove data that only a private member referenced.

## First visit on a phone

An app that draws its content itself shows nothing before its script: seconds on 4G, against under one for a plain HTML page. Trimming a tenth of the weight gives about a tenth of the time. What changes the order of magnitude is the content in the HTML: prerendered (Kobweb's export, [kobweb.md](kobweb.md)), rendered by the server, or written at the edge, with the app taking it over without a flash. Try it on one page first.

## Often without gain

| Idea | Why |
|---|---|
| Deferring a file that comes in parallel with a larger one | the larger one is the wait; the weight alone drops |
| The CDN for a small file, on a phone | weight, not distance, is the wait there |
| A faster DNS | a first lookup only, then cached |
| `minifyInternalExports: false` for stable parts (Rolldown) | the hashes still cascade |
| Brotli or zstd over gzip for small API answers | a few KB, small beside a round trip |
