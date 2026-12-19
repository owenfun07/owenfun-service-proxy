/**
 * Strict destination validation shared by the browser UI and automated tests.
 * This is a client-side navigation gate, not a server-side security boundary.
 */
export function normalizeDestination(value) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) throw new TypeError("Enter a website address.");

  const candidate = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let url;
  try {
    url = new URL(candidate);
  } catch {
    throw new TypeError("That address is not valid.");
  }

  if (url.protocol !== "https:") {
    throw new TypeError("Only secure HTTPS addresses are allowed.");
  }
  if (url.username || url.password) {
    throw new TypeError("Addresses containing login credentials are not allowed.");
  }
  if (url.port && url.port !== "443") {
    throw new TypeError("Custom ports are not allowed.");
  }

  url.hash = url.hash; // Preserve the user's fragment.
  return url;
}

export function isAllowedDestination(value, allowedOrigins) {
  let url;
  try {
    url = value instanceof URL ? value : normalizeDestination(value);
  } catch {
    return false;
  }

  if (!Array.isArray(allowedOrigins)) return false;
  return allowedOrigins.some((origin) => {
    try {
      const allowed = new URL(origin);
      return allowed.protocol === "https:"
        && allowed.origin === origin
        && url.origin === allowed.origin;
    } catch {
      return false;
    }
  });
}

export function validateDestination(value, allowedOrigins) {
  const url = normalizeDestination(value);
  if (!isAllowedDestination(url, allowedOrigins)) {
    throw new TypeError("That website is not on the approved destination list.");
  }
  return url;
}
