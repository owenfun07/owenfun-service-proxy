# Owen Service Proxy

A standalone, reusable browser-proxy frontend intended to be embedded by Owen projects.

> **Status: allowlist foundation.** The static frontend and strict destination validation are in place. The Scramjet browser engine has not yet been integrated, so the current page checks addresses but does not proxy them.

## Current configuration

- Static site target: GitHub Pages.
- Wisp transport setting: `wss://wisp.mercurywork.shop/`.
- Approved origin: `https://owen-fun.web.app` only.
- Only HTTPS, default-port URLs with no embedded credentials are accepted.
- The allowlist uses exact origins. No wildcard or suffix matching is used.

The allowlist can be changed in `public/config.js`. Add only origins that the project is authorized to access.

## Important security limitation

The current allowlist is enforced in the browser UI as a navigation gate. It is useful for preventing accidental navigation and will be integrated into the Scramjet navigation flow, but **it is not a server-enforced security boundary**. Anyone can modify client-side JavaScript or connect directly to a public Wisp server. The shared `wisp.mercurywork.shop` service does not automatically inherit this project's allowlist.

Therefore, this frontend must not be advertised as abuse-proof or opened for public proxy use based on this check alone. Strong enforcement requires a transport/proxy backend that validates every destination and redirect, or a Wisp service operator that provides equivalent controls. The Scramjet integration must also account for redirects and subresource requests, not just the address bar.

Use the service only with destinations you own or are authorized to test. Do not use it to bypass account restrictions, paywalls, or other access controls.

## Development

Requires Node.js 22 or newer.

```bash
npm install
npm run check
npm start
```

Open http://localhost:8080. The local server exposes `/health` for deployment health checks.

## GitHub Pages

The `Deploy GitHub Pages` workflow publishes the `public/` directory. In repository **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The page uses relative asset paths so it works from a repository subpath.

## Scramjet and third-party licensing

Scramjet's published packages are licensed under **AGPL-3.0-only**. If we distribute or operate a combined service, the applicable source-availability and license obligations must be followed. The Wisp implementation is separately licensed under LGPL-3.0-or-later. See:

- https://github.com/MercuryWorkshop/scramjet
- https://github.com/MercuryWorkshop/wisp-js

This repository is not affiliated with or endorsed by MercuryWorkshop.
