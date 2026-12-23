// What the pictures don't show: names, titles, Tab, Escape, Back, a direct address, the API down.
// An example to copy beside the scenario and to fill with the app's own paths. It prints ok or BAD:
//     node compare.mjs shoot checks.mjs --side after --url http://localhost:8080 --replay fixtures
import scenario from './scenario.mjs';

const ROUTES = ['/', '/things', '/things/1'];
const LIST = { address: '/things', link: 'css:a[href="/things/1"]', opens: '/things/1' }; // a long list, a link far down in it. Not a list that opens its detail beside it
const DIALOG = { address: '/', button: 'Menu' }; // the text or the name of the button that opens a <dialog>
const API = 'api.example.com';

const check = (name, ok, seen) => console.log(`${ok ? '   ok ' : '  BAD '} ${name}${ok ? '' : ` : ${JSON.stringify(seen)}`}`);

/** Evaluates `expression` until it is true, or for six seconds: its last value. */
const until = async (page, expression) => {
    const end = Date.now() + 6000;
    for (;;) {
        const seen = await page.evaluate(expression);
        if (seen || Date.now() > end) return seen;
        await page.sleep(80);
    }
};

const goes = async (page, name, address) => {
    await until(page, `location.pathname === ${JSON.stringify(address)}`);
    const seen = await page.evaluate('location.pathname');
    check(name, seen === address, seen);
    await page.settled();
};

const FOCUSED = `(() => { const e = document.activeElement; return (e.getAttribute('aria-label') || e.innerText || e.tagName).split('\\n')[0]; })()`;
const OPEN = `!!document.querySelector('dialog[open]')`;

export default {
    ...scenario,
    states: {
        // Each address opened directly.
        routes: async (page) => {
            for (const address of ROUTES) {
                await page.open(address);
                await page.settled();
                const seen = await page.evaluate(`(() => {
                    const shown = (selector) => [...document.querySelectorAll(selector)].filter((e) => e.checkVisibility());
                    return {
                        title: document.title,
                        h1: shown('h1').map((e) => e.textContent),
                        nameless: shown('button, a, input, select, textarea').filter((e) => !(e.textContent.trim() || e.getAttribute('aria-label') || e.title || e.labels?.length || e.querySelector('img[alt]:not([alt=""])'))).map((e) => e.outerHTML.slice(0, 120)),
                        deadLinks: shown('a:not([href])').length,
                        tooWide: document.documentElement.scrollWidth - innerWidth,
                    };
                })()`);
                check(`${address} "${seen.title}"`, seen.title && seen.h1.length === 1 && !seen.nameless.length && !seen.deadLinks && seen.tooWide <= 0, seen);
            }
        },
        keyboard: async (page) => {
            await page.open(ROUTES[0]);
            await page.settled();
            const order = [];
            for (let i = 0; i < 12; i++) {
                await page.key('Tab');
                order.push(await page.evaluate(FOCUSED));
            }
            console.log('       Tab:', order.join(' > ')); // to read: the order of the page, nothing twice
        },
        // Twice: a dialog can work once, then leave the page dead under it.
        dialog: async (page) => {
            await page.open(DIALOG.address);
            await page.settled();
            for (const time of ['first', 'second']) {
                await page.click(DIALOG.button);
                check(`opens, ${time} time`, await until(page, OPEN));
                await page.sleep(400);
                await page.key('Escape');
                check('Escape closes', await until(page, `!${OPEN}`));
                await page.sleep(400);
                const focused = await page.evaluate(FOCUSED);
                check('the focus is back on its button', focused === DIALOG.button, focused);
            }
        },
        back: async (page) => {
            await page.open(LIST.address);
            await page.settled();
            await page.evaluate(`document.querySelector(${JSON.stringify(LIST.link.replace('css:', ''))}).scrollIntoView({ block: 'center' })`);
            await page.settled();
            const scroll = await page.evaluate('scrollY');
            await page.click(LIST.link);
            await goes(page, 'the link opens', LIST.opens);
            check('at its top', (await page.evaluate('scrollY')) === 0, await page.evaluate('scrollY'));
            await page.evaluate('history.back()');
            await goes(page, 'Back', LIST.address);
            const again = await page.evaluate('scrollY');
            check('where the list was', Math.abs(again - scroll) < 2, [scroll, again]);
        },
        // Every screen says so, and offers to try again: none loads for ever.
        offline: async (page) => {
            const script = `const real = window.fetch; window.fetch = (input, init) => String(input.url ?? input).includes(${JSON.stringify(API)}) ? Promise.reject(new TypeError('Failed to fetch')) : real(input, init);`;
            for (const address of ROUTES) {
                await page.open(address, { script });
                await page.sleep(3000);
                console.log('      ', address, JSON.stringify(await page.evaluate(`(document.querySelector('[role=alert]') ?? document.querySelector('main') ?? document.body).innerText.slice(0, 160)`)));
            }
        },
    },
};
