// Server-side destination policy for the Owen.fun Scramjet gateway.
// Keep this list exact-host only. Do not accept client-provided destinations.
export const ALLOWED_PROXY_HOSTS = Object.freeze([
  "owen-fun.web.app",
  "inkmath.inknetworks.site"
]);
export const ALLOWED_PROXY_PORTS = Object.freeze([443]);

export function isAllowedProxyDestination(hostname, port) {
  return ALLOWED_PROXY_HOSTS.includes(String(hostname).toLowerCase())
    && ALLOWED_PROXY_PORTS.includes(Number(port));
}

export function createWispPolicy() {
  return {
    hostname_whitelist: ALLOWED_PROXY_HOSTS.map(
      (host) => new RegExp(`^${host.replaceAll(".", "\\.")}$`)
    ),
    port_whitelist: [...ALLOWED_PROXY_PORTS],
    allow_direct_ip: false,
    allow_private_ips: false,
    allow_loopback_ips: false,
    allow_udp_streams: false,
    allow_tcp_streams: true,
    stream_limit_per_host: 16,
    stream_limit_total: 48
  };
}
