import path from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// The package's Node entry is only a path helper. The browser transport
// actually served to BareMux is dist/index.mjs, mounted at /libcurl/index.mjs.
const helperUrl = import.meta.resolve("@mercuryworkshop/libcurl-transport");
const helperPath = fileURLToPath(helperUrl);
const bundlePath = path.resolve(path.dirname(helperPath), "../dist/index.mjs");
const source = await readFile(bundlePath, "utf8");
const marker = "/* owenfun-libcurl-wasm-init */";

if (source.includes(marker)) {
  console.log("[patch-libcurl] WASM initialization is already patched.");
} else {
  const websocketSetup = /([A-Za-z_$][\w$]*)\.set_websocket\s*\(\s*this\.wisp\s*\)/g;
  const matches = [...source.matchAll(websocketSetup)];

  if (matches.length !== 1) {
    const position = source.indexOf("set_websocket");
    const excerpt = position < 0
      ? source.slice(0, 1800)
      : source.slice(Math.max(0, position - 500), position + 700);
    throw new Error(
      "[patch-libcurl] Expected exactly one set_websocket(this.wisp) call, found " +
      matches.length +
      ". bundle=" + bundlePath +
      "; bundleLength=" + source.length +
      "; excerpt=" + JSON.stringify(excerpt)
    );
  }

  const match = matches[0];
  const variable = match[1];
  const beforeCall = source.slice(0, match.index);
  const initStart = beforeCall.lastIndexOf("async init");

  if (initStart === -1 || match.index - initStart > 12000) {
    throw new Error(
      "[patch-libcurl] Could not verify that the WebSocket setup is inside the transport's async init()."
    );
  }

  const replacement = marker + " await " + variable + ".load_wasm();\n" + match[0];
  const patched =
    source.slice(0, match.index) +
    replacement +
    source.slice(match.index + match[0].length);

  await writeFile(bundlePath, patched, "utf8");
  console.log("[patch-libcurl] Added awaited WASM initialization before WebSocket setup.");
}
