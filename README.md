# Kids Education Games address continuity

This public repository contains only a minimal redirect for `kidseducationgames.com`. The actual master games, family progress hub and marketing studio live at **https://sophandcoco.com**, deployed from their existing master repository. No game code, private recordings, account data or credentials are copied here.

GitHub Pages serves `main` from `/`, with `CNAME` set to `kidseducationgames.com`. Existing GitHub Pages DNS records are retained. `404.html` uses the same redirect as the home page so old game paths remain useful.

The JavaScript redirect fixes the destination host to `https://sophandcoco.com` and retains the old request's exact pathname, query string and fragment. It uses `location.replace` to avoid a back-button loop. It does not read, clear or modify localStorage, IndexedDB, cookies, game progress or active game tabs. The previous master source did not register a service worker, so no replacement worker is included.

GitHub Pages cannot issue an arbitrary HTTP 301 for this mapping. This is an HTML/JavaScript redirect with a readable manual link and a meta-refresh fallback. Without JavaScript the fallback opens the new home page; it cannot reconstruct a path or fragment on a static page. A real edge/server redirect can replace this later if required.

Checks: `node --test redirect.test.cjs` and `node --check redirect.js`. Production verification must use valid HTTPS on both origins and check a representative game fragment, for example `https://kidseducationgames.com/#go/arcade/wr2`.
