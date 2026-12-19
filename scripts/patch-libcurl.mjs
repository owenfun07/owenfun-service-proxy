import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Patch the published libcurl transport at install time. In v1.5.2 its
// init() method creates HTTPSession before the libcurl WASM runtime is ready.
// BareMux runs this module in its SharedWorker, so WASM must be loaded here.
const entryUrl = import.meta.resolve("@mercuryworkshop/libcurl-transport");
const entryPath = fileURLToPath(entryUrl);
const source = await readFile(entryPath, "utf8");

if (source.includes("await libcurl.load_wasm()")) {
  console.log("[patch-libcurl] WASM initialization is already patched.");
} else {
  const initSequence =
    /(if\\s*\\(this\\.transport\\)\\s*libcurl\\.transport\\s*=\\s*this\\.transport;\\s*)(libcurl\\.set_websocket\\s*\\(\\s*this\\.wisp\\s*\\);)/;

  if (!initSequence.test(source)) {
    throw new Error(
      "[patch-libcurl] Could not find the expected libcurl init sequence. " +
      "The installed package may have changed; refusing to apply an unsafe patch."
    );
  }

  const patched = source.replace(
    initSequence,
    "$1await libcurl.load_wasm();\\n    $2"
  );

  await writeFile(entryPath, patched, "utf8");
  console.log("[patch-libcurl] Added awaited libcurl WASM initialization.");
}
