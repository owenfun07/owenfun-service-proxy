// Public browser configuration for the fixed Owen.fun integration.
// This client-side setting is for UI validation only; server-side checks
// are required before any future network transport is enabled.
export const OWEN_PROXY_CONFIG = Object.freeze({
  allowedOrigins: Object.freeze([
    "https://owen-fun.web.app"
  ])
});
