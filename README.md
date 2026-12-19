# Owen Service Proxy

A standalone, reusable browser-proxy service intended to provide an embeddable page and a documented integration interface for other Owen projects.

> **Status: foundation only.** The current commit is the project shell and health-check server. Proxy traffic is not enabled yet. The browser engine, WebSocket transport, access controls, and embed API will be added and tested in separate steps.

## Goals

- Host the proxy independently from Owen.fun so multiple sites can reuse it.
- Provide a browser page that can open an approved destination inside an isolated proxy frame.
- Provide a small embed interface for other projects.
- Use a browser-side interception engine with a WSS transport.
- Keep the service from becoming an unrestricted public relay.

## Architecture

- **Web app:** serves the proxy UI and browser runtime assets.
- **Browser engine:** Scramjet, loaded from pinned packages.
- **Transport:** Wisp over a secure WebSocket connection.
- **Backend:** a long-running Node.js service. Static hosting alone is not sufficient for the WSS endpoint.
- **Embed API:** a documented URL and, later, a strict message interface with origin checks.

The first implementation will only permit ordinary web destinations over standard web ports, reject private/loopback destinations, and include origin and usage controls before public proxying is enabled. Use this service only for destinations you own or are authorized to access; it is not intended to defeat account restrictions, paywalls, or other access controls.

## Development

Requires Node.js 22 or newer.

```bash
npm install
npm run check
npm start
```

Open http://localhost:8080. The current shell exposes /health so deployment health checks can verify that the service is running.

## Deployment note

The application needs a host that supports a persistent Node.js process and WebSocket upgrades. GitHub Pages and Firebase Hosting can serve static files, but they cannot run this WSS backend by themselves. Hosting will be selected before enabling the transport.

## Scramjet and third-party licensing

Scramjet's published packages are licensed under **AGPL-3.0-only**. This project is being developed with that obligation in mind; if we distribute or operate the combined service, the corresponding source and notices must remain available under the applicable terms. The Wisp implementation is separately licensed under LGPL-3.0-or-later. See the upstream projects:

- https://github.com/MercuryWorkshop/scramjet
- https://github.com/MercuryWorkshop/wisp-js

This repository is not affiliated with or endorsed by MercuryWorkshop.
