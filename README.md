# Owen.fun Service Proxy

A standalone service shell for Owen.fun integrations.

## Migration status

This branch, `migration/scramjet-owenfun`, prepares the project for a Scramjet-based integration while preserving the existing Owen.fun fixed-destination viewer.

- The current viewer still opens only `https://owen-fun.web.app/`.
- The server has been moved to Fastify, matching the upstream Scramjet-App server framework.
- The health endpoint reports that proxy transport is disabled.
- No Wisp WebSocket route or general-purpose destination forwarding is enabled.
- Scramjet's engine files and request transport are not active in this branch yet.

The upstream Scramjet-App server accepts Wisp connections and its example configuration is not an Owen.fun-only authorization boundary. Simply hiding the public URL would not secure it. Before enabling any transport, the backend must enforce the approved destinations and verify redirects and subresource requests too.

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm run check
npm start
```

Open `http://localhost:8080`. The health endpoint is `/health`.

## Upstream project

The migration is based on the project structure and server framework used by [MercuryWorkshop/Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App). Scramjet is licensed under AGPL-3.0. No Scramjet engine code is enabled in this scaffold; retain the upstream license and attribution if engine files are added in a later step.

This project is not affiliated with or endorsed by Mercury Workshop.
