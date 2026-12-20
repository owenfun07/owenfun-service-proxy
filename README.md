# Owen.fun Service Proxy

A Scramjet-powered gateway for Owen.fun services. The current deployment is deliberately restricted to the exact approved host `owen-fun.web.app`.

## What is now integrated

- Scramjet browser runtime and service worker.
- BareMux and libcurl transport assets.
- Wisp WebSocket transport hosted by this Fastify server.
- A server-enforced exact-host allowlist.
- Owen.fun-only launch UI; visitors cannot type arbitrary destinations.

## Server-side restrictions

The authoritative policy is in `src/proxy-policy.mjs` and is applied directly to the Wisp server:

- Exact hostname: `owen-fun.web.app` only.
- Destination port: HTTPS 443 only.
- Direct-IP connections disabled.
- Private and loopback IP access disabled.
- UDP streams disabled; TCP streams are limited.
- Per-connection stream limits are enabled.

The browser UI's fixed destination is not the security boundary. The Wisp server rejects other hostnames even if a client attempts to construct a different request. Do not loosen this policy without reviewing the security implications and confirming authorization for each added destination.

## Hosting

This application requires a Node.js host that supports persistent WebSocket upgrades. Firebase Hosting by itself cannot run this backend. The included `Dockerfile` can be used by a container host.

Set `PORT` if your host requires a specific listening port. The service listens on `0.0.0.0` by default. Check `/health` to see the active allowlist and transport status.

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm run check
npm start
```

Open `http://localhost:8080`. Service workers require HTTPS outside localhost.

## Upstream and licensing

This integration uses [MercuryWorkshop/Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App) and its Scramjet, BareMux, libcurl-transport, and Wisp libraries. Review `UPSTREAM.md` and `LICENSE` for attribution and licensing information.

This project is not affiliated with or endorsed by Mercury Workshop.
