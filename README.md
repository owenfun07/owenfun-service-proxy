# Owen Service Proxy

A standalone, reusable browser-proxy frontend intended to be embedded by Owen projects.

> **Status: frontend foundation.** GitHub Pages can host the static website and browser assets. The project is configured to use an existing Wisp WebSocket transport; the Scramjet engine still needs to be added before proxy browsing is enabled.

## Architecture

- **Static web app:** hosted on GitHub Pages.
- **Browser engine:** Scramjet, to be added as pinned browser assets.
- **Transport:** Wisp over a secure WebSocket connection.
- **Wisp endpoint:** configured in `public/config.js`. The initial endpoint is `wss://wisp.mercurywork.shop/`, the endpoint used by the Scramjet demo.
- **Optional Node server:** retained for local development and health checks; it is not required just to host the static frontend.

Using an existing Wisp endpoint means this project does not need to operate its own WebSocket server. The external endpoint may have its own availability, capacity, acceptable-use rules, and compatibility requirements; its configuration alone does not mean the Scramjet engine is connected.

The first implementation will only permit ordinary web destinations over standard web ports, reject private/loopback destinations, and include origin and usage controls before public proxying is enabled. Use this service only for destinations you own or are authorized to access; it is not intended to defeat account restrictions, paywalls, or other access controls.

## Development

Requires Node.js 22 or newer.

```bash
npm install
npm run check
npm start
```

Open http://localhost:8080. The local server exposes `/health` for deployment health checks.

## GitHub Pages

The `Deploy GitHub Pages` workflow publishes the `public/` directory. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. The page uses relative asset paths so it works from a repository subpath.

## Scramjet and third-party licensing

Scramjet's published packages are licensed under **AGPL-3.0-only**. This project is being developed with that obligation in mind; if we distribute or operate the combined service, the corresponding source and notices must remain available under the applicable terms. The Wisp implementation is separately licensed under LGPL-3.0-or-later. See the upstream projects:

- https://github.com/MercuryWorkshop/scramjet
- https://github.com/MercuryWorkshop/wisp-js

This repository is not affiliated with or endorsed by MercuryWorkshop.
