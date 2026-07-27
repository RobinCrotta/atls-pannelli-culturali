import { didYouKnow } from "./did-you-know.js";
import { federationMap } from "./federation-map.js";
import { festivalPyramid } from "./festival-pyramid.js";
import { qrBlock } from "./qr-block.js";
import { sourceCaption } from "./source-caption.js";
import { timeline } from "./timeline.js";

function photo(panel) {
  if (!panel.image || panel.layout === "federation") return "";
  return `
    <figure class="panel-photo">
      <img src="${panel.image}" alt="${panel.image_alt}">
      <figcaption>${panel.image_caption}<small>${panel.image_credit}</small></figcaption>
    </figure>
  `;
}

function scoreGraphic(items) {
  return `<div class="score-grid">${items.map(([score, label]) => `
    <div><strong>${score}</strong><span>${label}</span></div>`).join("")}</div>`;
}

function cards(items, className) {
  return `<div class="${className}">${items.map(([title, text], index) => `
    <article>
      ${className === "technique-grid" ? `<span class="technique-mark" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>` : ""}
      <strong>${title}</strong>
      <p>${text}</p>
    </article>`).join("")}</div>`;
}

function hierarchy(items) {
  return `<ol class="hierarchy">${items.map(([name, detail]) => `
    <li><strong>${name}</strong><span>${detail}</span></li>`).join("")}</ol>`;
}

function dominantGraphic(panel) {
  switch (panel.graphic.type) {
    case "timeline": return `${timeline(panel.graphic.items)}${photo(panel)}`;
    case "scores": return `${scoreGraphic(panel.graphic.items)}${photo(panel)}`;
    case "techniques": return cards(panel.graphic.items, "technique-grid");
    case "hierarchy": return `${federationMap(panel)}${hierarchy(panel.graphic.items)}`;
    case "pyramid": return `${festivalPyramid(panel.graphic.items)}${photo(panel)}`;
    case "values": return `${cards(panel.graphic.items, "value-grid")}${photo(panel)}`;
    default: return photo(panel);
  }
}

export function renderPanel(panel, { overview = false } = {}) {
  return `
    <section class="panel-stage ${overview ? "is-overview" : ""}">
      <article class="panel panel-${panel.id} layout-${panel.layout}" data-panel="${panel.id}" data-accent="${panel.accent}">
        <header class="panel-header" data-safe>
          <div class="panel-number">${panel.id}</div>
          <div class="panel-heading">
            <p class="panel-kicker">${panel.kicker}</p>
            <h1>${panel.title}</h1>
            <p class="panel-intro">${panel.intro}</p>
          </div>
        </header>

        <section class="dominant-graphic" data-safe>
          ${dominantGraphic(panel)}
        </section>

        <section class="editorial-grid" data-safe>
          ${panel.sections.map((section) => `
            <article>
              <h2>${section.title}</h2>
              <p>${section.text}</p>
            </article>`).join("")}
        </section>

        ${panel.quote ? `<blockquote data-safe>${panel.quote}</blockquote>` : ""}

        <footer class="panel-footer">
          ${didYouKnow(panel.fact)}
          ${qrBlock(panel)}
          ${sourceCaption(panel)}
          <img class="atls-logo" src="/logos/logo-atls.png" alt="ATLS · Associazione Ticinese Lotta Svizzera">
          <p class="draft-label">Prima bozza · ${new Date().toLocaleDateString("it-CH", { year: "numeric", month: "long" })}</p>
        </footer>
      </article>
    </section>
  `;
}
