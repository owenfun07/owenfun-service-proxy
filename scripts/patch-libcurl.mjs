import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Ensure libcurl.js has initialized its WASM runtime before HTTPSession exists.
// This file runs after npm installs dependencies; BareMux uses the patched
// transport from its own worker context.
const entryUrl = import.meta.resolve("@mercuryworkshop/libcurl-transport");
const entryPath = fileURLToPath(entryUrl);
const source = await readFile(entryPath, "utf8");
const marker = "await libcurl.load_wasm();";

if (source.includes(marker)) {
  console.log("[patch-libcurl] WASM initialization is already patched.");
} else {
  const sessionCreation = /(this\\.session\\s*=\\s*new\\s+libcurl\\.HTTPSession\\s*\\()/;

  if (!sessionCreation.test(source)) {
    throw new Error(
      "[patch-libcurl] Could not find the expected HTTPSession constructor. " +
      "The installed package may have changed; refusing to apply an unsafe patch."
    );
  }

  const patched = source.replace(sessionCreation, marker + "\\n    $1");
  await writeFile(entryPath, patched, "utf8");
  console.log("[patch-libcurl] Added awaited libcurl WASM initialization.");
}
