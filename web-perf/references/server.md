# The server

## Separate compute from distance

Have the server send its own time: `Server-Timing: app;dur=…`. Without it, a slow network passes for a slow server. When compute is a small part of the total, a faster CPU, a GPU or a native image changes nothing the user sees; a closer server or fewer round trips does.

To choose a place, time a round trip from where the users are: a few ms in the same city, tens within a continent, 100 to 300 across oceans. A first request takes four or five of them.

## Compute

In the order it usually gains:

1. **Connections kept open, statements prepared once.** Check what the driver does: some open a connection per query, SQLite's included.
2. **Queries by index, and in one go**: a join or a list of ids rather than a query per item.
3. **The shape of the answer before its format.** A list repeating the same titles and field names, turned into a table, can lose two thirds of its size. No format does as much.
4. **Logs**: a library tracing every value can cost more than the work. Check the level, on the client too.
5. **Data read at each request**: a read-only database fits in the system's file cache once read; a copy of your own is seldom needed.

**Formats**: once gzipped, JSON, Protobuf and CBOR weigh about the same for text. Decoding speed depends on the library, and binary isn't always faster: in a browser, native `JSON.parse` is hard to beat. Measure with real answers.

## How much it takes

- Raise the concurrency in steps (10, 25, 50, 100), one kind of request at a time, and read the **server's own time**. The limit is the knee, where the p95 doubles. Light reads and heavy searches have very different ones.
- **On a copy**: locally, or a machine of the same size. A load test on production is a denial of service, and needs the owner's explicit yes even in small steps.
- Leave the warm-up out: the first requests load indexes and compile code.
- The generator has limits too: failures with the server's time still flat are its own.
- The host may limit requests by IP: many users behind one address meet it long before the CPU does.
- Users are not requests: someone reading asks now and then. And two virtual CPUs are often one core.

## Builds and releases

- A build that downloads its data asks for it compressed, retries a cut answer, and **fails** without it: a mere warning deploys a site without its data, marked as successful.
- Build and measure at different times on a shared machine: each spoils the other.
