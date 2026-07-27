export function timeline(items) {
  return `
    <ol class="timeline" aria-label="Cronologia">
      ${items.map(([date, text]) => `
        <li>
          <strong>${date}</strong>
          <span>${text}</span>
        </li>`).join("")}
    </ol>
  `;
}
