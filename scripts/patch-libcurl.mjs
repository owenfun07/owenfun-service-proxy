import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// BareMux executes this transport module in its own worker. The libcurl.js
// WASM must finish loading in that same worker before set_websocket() or
// HTTPSession construction can use it.
const entryUrl = import.meta.resolve("@mercuryworkshop/libcurl-transport");
const entryPath = fileURLToPath(entryUrl);
const source = await readFile(entryPath, "utf8");
const marker = "await libcurl.load_wasm();";

if (source.includes(marker)) {
  console.log("[patch-libcurl] WASM initialization is already patched.");
} else {
  const websocketSetup = /libcurl\.set_websocket\s*\(/;

  if (!websocketSetup.test(source)) {
    throw new Error(
      "[patch-libcurl] Could not find libcurl.set_websocket() in the installed transport. " +
      "The package may have changed; refusing to apply an unsafe patch."
    );
  }

  const patched = source.replace(
    websocketSetup,
    marker + "\n    libcurl.set_websocket("
  );
  await writeFile(entryPath, patched, "utf8");
  console.log("[patch-libcurl] Added awaited WASM initialization before WebSocket setup.");
}
