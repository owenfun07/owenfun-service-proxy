# Upstream project notes

The migration scaffold follows the Fastify application layout used by
[MercuryWorkshop/Scramjet-App](https://github.com/MercuryWorkshop/Scramjet-App).

This branch does not yet include or execute Scramjet engine code. The upstream
Scramjet project is distributed under AGPL-3.0. If its engine or other covered
source is copied into this repository, preserve the required copyright and
license notices, provide the corresponding license text, and review the
network-use/source-offer requirements before operating a modified service.

The upstream demo's Wisp route is intentionally not copied into this branch.
Its sample transport configuration is not an Owen.fun-only authorization
boundary. A future integration must enforce approved destinations in the
backend, including redirects and subresource requests, before transport is
enabled.

Upstream: https://github.com/MercuryWorkshop/Scramjet-App
