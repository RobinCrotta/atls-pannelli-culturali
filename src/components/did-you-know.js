export function didYouKnow(text) {
  return `
    <aside class="did-you-know" data-safe>
      <span>Lo sapevi che…</span>
      <p>${text}</p>
    </aside>
  `;
}
