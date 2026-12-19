import { OWEN_PROXY_CONFIG } from "./config.js";
import { validateDestination } from "./allowlist.js";

const form = document.querySelector("#address-form");
const input = document.querySelector("#destination");
const status = document.querySelector("#validation-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!input || !status) return;

  try {
    const approvedUrl = validateDestination(
      input.value,
      OWEN_PROXY_CONFIG.allowedOrigins
    );
    status.className = "transport-line success";
    status.textContent = `Approved destination: ${approvedUrl.href}. The Scramjet engine is not connected yet, so this check does not start browsing.`;
  } catch (error) {
    status.className = "transport-line error";
    status.textContent = error instanceof Error
      ? error.message
      : "This destination is not approved.";
  }
});

const endpoint = OWEN_PROXY_CONFIG.wispUrl;
if (typeof endpoint !== "string" || !endpoint.startsWith("wss://")) {
  console.error("The configured Wisp endpoint must use secure WebSockets.");
}
