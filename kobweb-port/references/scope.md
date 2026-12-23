# What a browser can do for this app

## Sort the features

| The app | The site |
|---|---|
| installs, updates, opens a file | a link to the file, with the right name and size. The app's own rule still chooses which file fits the visitor |
| lists what is on the device (packages, contacts, files) | left out, with the screens that only show it |
| shares, copies | `navigator.share` where it exists, else the clipboard and a toast |
| opens an address in a browser tab | a real link |
| notifications, background work, widgets, tray | left out |
| a proxy, a custom DNS, certificates | left out: the browser has its own |
| pick a file, save a file | `<input type="file">`, a download |
| camera, position, biometrics | the browser's API, asked at the first use |
| the keyboard shortcuts of the desktop | the ones the browser doesn't own: Ctrl+R reloads the page |
| long press, swipe | a visible button or a menu; the gesture may stay beside it on touch screens |

One object per missing thing, `NotInABrowser` in name or comment, all in one file: the list of what is left out is then in the code. A real browser version goes in another file.

A control that does nothing in the app itself is drawn as it is, and named in the report.

Hide a control whose action is missing. An entry of a menu that answers "not available" is worse than none.

## The server

A browser sends `Origin` and obeys the answer; an app never had to. For each host the app speaks to:

```bash
curl -s -o /dev/null -D - -H 'Origin: http://localhost:8080' 'https://api.example.com/v1/things' | grep -i access-control
curl -s -o /dev/null -D - -X OPTIONS -H 'Origin: http://localhost:8080' -H 'Access-Control-Request-Method: GET' -H 'Access-Control-Request-Headers: authorization,x-app-version' 'https://api.example.com/v1/things'
```

- No `access-control-allow-origin`: the owner of the server must allow the site's address. Say it in the report. Working around it (a public CORS proxy, a false `Origin`) is not an option: it breaks the server's rule and shows users' tokens to a stranger. Meanwhile, build on recorded answers.
- The headers the app adds to each request (version, device, `contentType(Json)` on a GET) force a preflight each; the browser drops `User-Agent`. Look for them in the client's code: `compare.mjs` accepts every preflight, and hides one that the real server refuses.
- Pictures shown by `<img>` need no CORS; read by a script (their colors, a canvas) they do.
- HTTP addresses, raw sockets and custom certificates don't exist from an `https` page.

## Secrets and accounts

- Whatever is in the site is public. An API key or a client secret compiled in the app stays out of the site; what needs it goes through a server, or is left out.
- A sign-in by deep link (`myapp://callback`) becomes a redirect to an address of the site, or a device code, if the provider answers browsers. If neither, ask for a token as the app does, or leave the accounts out.
- Keystore and Keychain have no equal: a token in a browser can be read by any script of the page. Keep it as short-lived as the provider allows, never serve a third party's script, and show a user's or a server's text as text, never as HTML.
