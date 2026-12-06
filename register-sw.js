"use strict";

// Registers the Ultraviolet service worker and points the transport
// (Epoxy, over a Wisp WebSocket) at this server.
const connection = new BareMux.BareMuxConnection("/baremux/worker.js");

async function registerSW() {
  if (!("serviceWorker" in navigator)) {
    throw new Error("This browser does not support service workers.");
  }

  await navigator.serviceWorker.register("/uv/sw.js", {
    scope: __uv$config.prefix,
  });

  await navigator.serviceWorker.ready;

  const wispUrl =
    (location.protocol === "https:" ? "wss" : "ws") + "://" + location.host + "/wisp/";

  if ((await connection.getTransport()) !== "/epoxy/index.mjs") {
    await connection.setTransport("/epoxy/index.mjs", [{ wisp: wispUrl }]);
  }
}
