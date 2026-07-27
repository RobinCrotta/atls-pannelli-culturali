export function sourceCaption(panel) {
  const credit = panel.image_credit
    ? `<p class="photo-credit">${panel.image_credit}</p>`
    : "";
  return `
    <div class="source-caption" data-safe>
      ${credit}
      <p><strong>Fonti principali:</strong> ${panel.sources.join(" · ")}</p>
    </div>
  `;
}
