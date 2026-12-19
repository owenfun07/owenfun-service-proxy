# Upstream project notes

This project adapts the application architecture and client integration from
[MercuryWorkshop/Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App).

The integration uses these upstream packages:

- `@mercuryworkshop/scramjet`
- `@mercuryworkshop/bare-mux`
- `@mercuryworkshop/libcurl-transport`
- `@mercuryworkshop/wisp-js`

The Scramjet-App project is licensed under GNU AGPL-3.0. Its license text is
included in `LICENSE`. The Wisp library has its own LGPL-3.0 licensing; see
the package's upstream repository for its license and notices.

## Owen.fun-specific changes

- Replaced the general destination/search form with a fixed Owen.fun launch.
- Added an exact-host Wisp whitelist for `owen-fun.web.app`.
- Restricted outbound destination ports to HTTPS 443.
- Disabled direct-IP, private-IP, loopback, and UDP access.
- Added per-connection stream limits.
- Kept the transport endpoint on the same server origin.

The server-side allowlist is in `src/proxy-policy.mjs`. The browser-side fixed
destination in `public/proxy-config.js` is only a UI setting and is not a
security control.

Upstream: https://github.com/MercuryWorkshop/Scramjet-App
