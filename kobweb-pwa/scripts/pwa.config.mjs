export default {
    // Kept from the first visit, beside the pages, the script and the styles: patterns on the paths of the exported
    // site, without a slash first. The main fonts, and the small pictures that
    // many pages draw. Not the icons of 512 px: the browser asks for them when it installs. The rest is kept once seen
    core: [/^fonts\//, /^icon-192\.png$/],
    // Files that end with .html without being pages: neither changed nor kept from the start
    apart: [],
    // Addresses of the APIs, by their start: asked from the network first, given from the cache offline. Public GETs only
    data: [],
    // Pictures of other hosts whose address has no extension, by its start
    pictures: [],
};
