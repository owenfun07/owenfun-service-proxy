import { OWEN_PROXY_CONFIG } from "./proxy-config.js";

const form = document.querySelector("#proxy-form");
const startButton = document.querySelector("#start-button");
const reloadButton = document.querySelector("#reload-button");
const error = document.querySelector("#proxy-error");
const errorDetails = document.querySelector("#proxy-error-details");
const frameWrap = document.querySelector("#proxy-frame-wrap");
const statusText = document.querySelector("#proxy-status");

const { ScramjetController } = $scramjetLoadController();
const scramjet = new ScramjetController({
  files: {
    wasm: "/scram/scramjet.wasm.wasm",
    all: "/scram/scramjet.all.js",
    sync: "/scram/scramjet.sync.js"
  }
});

await scramjet.init();

const connection = new BareMux.BareMuxConnection("/baremux/worker.js");
let activeFrame = null;

function showError(message, details = "") {
  error.textContent = message;
  errorDetails.textContent = details;
  error.hidden = false;
}

function clearError() {
  error.textContent = "";
  errorDetails.textContent = "";
  error.hidden = true;
}

async function startProxy() {
  clearError();
  startButton.disabled = true;
  statusText.textContent = "Preparing secure connection…";

  try {
    await registerSW();

    const wispUrl = `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/wisp/`;
    if ((await connection.getTransport()) !== "/libcurl/index.mjs") {
      await connection.setTransport("/libcurl/index.mjs", [
        { websocket: wispUrl }
      ]);
    }

    if (!activeFrame) {
      activeFrame = scramjet.createFrame();
      activeFrame.frame.id = "sj-frame";
      activeFrame.frame.title = "Owen.fun (proxied)";
      frameWrap.replaceChildren(activeFrame.frame);
    }

    await activeFrame.go(OWEN_PROXY_CONFIG.defaultDestination);
    frameWrap.dataset.active = "true";
    statusText.textContent = "Connected · Owen.fun";
    reloadButton.hidden = false;
  } catch (err) {
    statusText.textContent = "Connection unavailable";
    showError("Could not start the Owen.fun proxy.", String(err));
  } finally {
    startButton.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  startProxy();
});

reloadButton.addEventListener("click", () => {
  if (activeFrame) {
    activeFrame.go(OWEN_PROXY_CONFIG.defaultDestination);
  }
});

