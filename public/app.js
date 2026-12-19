const OWEN_FUN_URL = "https://owen-fun.web.app/";

const frame = document.querySelector("#site-frame");
const reloadButton = document.querySelector("#reload-button");

reloadButton?.addEventListener("click", () => {
  if (!frame) return;
  frame.src = OWEN_FUN_URL;
});
