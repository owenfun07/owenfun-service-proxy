import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// libcurl-transport 1.5.2 uses the bundled libcurl.js build but does not
// explicitly await its WASM initialization before starting a transport.
// This runs in the BareMux worker's module, so the WASM is initialized in
// the same worker context that creates CurlSession/HTTPSession.
const entryUrl = import.meta.resolve("@mercuryworkshop/libcurl-transport");
const entryPath = fileURLToPath(entryUrl);
const source = await readFile(entryPath, "utf8");
const marker = "await libcurl.load_wasm();";

if (source.includes(marker)) {
  console.log("[patch-libcurl] WASM initialization is already patched.");
} else {
  const initStart = /(async\s+init\s*\(\s*\)\s*\{)/;

  if (!initStart.test(source)) {
    throw new Error(
      "[patch-libcurl] Could not find the expected async init() method. " +
      "The installed package may have changed; refusing to apply an unsafe patch."
    );
  }

  const patched = source.replace(initStart, "$1\n    " + marker);
  await writeFile(entryPath, patched, "utf8");
  console.log("[patch-libcurl] Added awaited libcurl WASM initialization.");
}
