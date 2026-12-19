// Public browser configuration. Only add origins that this project is
// explicitly authorized to proxy. Entries are exact origins, not wildcards.
export const OWEN_PROXY_CONFIG = Object.freeze({
  wispUrl: "wss://wisp.mercurywork.shop/",
  allowedOrigins: Object.freeze([
    "https://owen-fun.web.app"
  ])
});
