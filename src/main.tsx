import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
// Pages are prerendered at build time; hydrate them when present.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
