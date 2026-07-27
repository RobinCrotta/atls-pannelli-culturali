export function festivalPyramid(items) {
  return `
    <ol class="festival-pyramid" aria-label="Livelli delle feste">
      ${items.map(([name, detail]) => `<li><strong>${name}</strong><span>${detail}</span></li>`).join("")}
    </ol>
  `;
}
