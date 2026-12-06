"use strict";

const form = document.getElementById("uv-form");
const address = document.getElementById("uv-address");
const searchEngine = document.getElementById("uv-search-engine");
const error = document.getElementById("uv-error");
const errorText = document.getElementById("uv-error-text");
const errorCode = document.getElementById("uv-error-code");

// A full URL goes straight there, "example.com" gets https, anything else is a search.
function toUrl(input, template) {
  input = input.trim();
  try {
    return new URL(input).toString();
  } catch (e) {}
  try {
    const url = new URL("https://" + input);
    if (url.hostname.includes(".") && !/\s/.test(input)) return url.toString();
  } catch (e) {}
  return template.replace("%s", encodeURIComponent(input));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!address.value.trim()) return;
  error.style.display = "none";

  try {
    await registerSW();
  } catch (err) {
    errorText.textContent = "Failed to start the proxy. Try again, or use Chrome/Edge if you are on Firefox.";
    errorCode.textContent = String(err);
    error.style.display = "block";
    throw err;
  }

  const url = toUrl(address.value, searchEngine.value);
  location.href = __uv$config.prefix + __uv$config.encodeUrl(url);
});
