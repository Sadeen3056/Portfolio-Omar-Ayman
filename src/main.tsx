import "@fontsource/anton";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/geist-mono";
import "@fontsource/caveat/700.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/instrument-serif/400.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import { LangProvider } from "./i18n";
import "./index.css";

createRoot(document.getElementById("root")!).render(<LangProvider><App /></LangProvider>);

// Offline support: cache the site after the first visit (production, secure origins only).
if ("serviceWorker" in navigator && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => {}); });
}
