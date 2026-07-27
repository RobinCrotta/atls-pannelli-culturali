import panels from "../../data/panels.json";
import { renderPanel } from "../components/panel-shell.js";

const root = document.querySelector("#panel-root");
const overview = document.querySelector("#overview");
const params = new URLSearchParams(window.location.search);

if (params.get("mode") === "print") {
  document.body.classList.add("print-mode");
}

if (root) {
  const panel = panels.find((item) => item.id === root.dataset.panelId);
  if (!panel) throw new Error(`Pannello ${root.dataset.panelId} non trovato`);
  root.innerHTML = renderPanel(panel);
}

if (overview) {
  overview.innerHTML = panels.map((panel) => `
    <a class="overview-card" href="./panels/${panel.slug}.html" aria-label="Apri ${panel.title}">
      ${renderPanel(panel, { overview: true })}
      <span class="overview-label">${panel.id} · ${panel.title}</span>
    </a>
  `).join("");

  document.querySelectorAll("[data-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      overview.dataset.zoom = button.dataset.zoom;
    });
  });
}

async function markReady() {
  if (document.fonts?.ready) await document.fonts.ready;
  await Promise.all([...document.images].map((img) => {
    if (img.complete) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  }));
  window.__PANEL_READY__ = true;
  document.documentElement.dataset.ready = "true";
}

markReady();
