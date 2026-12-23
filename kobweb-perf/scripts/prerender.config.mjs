export default {
    // The pages to keep: name, address, the length of text under which <main> is still loading, and the localStorage
    // of the visitor who sees it, when a new one is sent elsewhere
    pages: [
        { name: 'home', address: '/', minimum: 500 },
        // { name: 'list', address: '/list', minimum: 1000, storage: { onboarded: 'true' } },
    ],
    // One for each layout the app draws: the first whose query matches is the visitor's. When the content follows the
    // system, each takes systems: [{ name, test: 'a pattern on the user agent', agent: 'the user agent to draw it with' }]
    sizes: [
        { name: 'computer', query: '(min-width: 600px)', width: 1280, height: 900 },
        { name: 'phone', width: 390, height: 844 },
    ],
    // Several languages: their tags, and the app's own choice among them, run in the page. Null: no shot for this visitor
    // languages: ['en', 'fr'],
    // language: `() => navigator.languages.map((tag) => tag.split('-')[0]).find((tag) => ['en', 'fr'].includes(tag)) ?? 'en'`,
    // The exported files that show them, and which page, run in the page: null for none
    shown: [
        { files: ['index.html'], pick: `'home'` },
    ],
    // What the shot draws with, asked at once: the main fonts
    fonts: [],
    // Files the app asks for first once started: `(language) => ['/texts/' + language + '.json']`
    // ahead: `(language) => []`,
    // Placement that the app computes in Kotlin from the visitor's width, done again on the shot
    // placed: `(shot) => {}`,
};
