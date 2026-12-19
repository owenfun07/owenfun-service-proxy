// The address form is intentionally inactive until the proxy engine is configured.
const form = document.querySelector("#address-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
});
