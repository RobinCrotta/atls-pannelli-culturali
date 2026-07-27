export function qrBlock(panel) {
  return `
    <aside class="qr-block" data-safe>
      <img src="/qr/panel-${panel.id}.svg" alt="QR: ${panel.qr.label}" width="128" height="128">
      <div>
        <strong>${panel.qr.label}</strong>
        <span>${panel.qr.short}</span>
      </div>
    </aside>
  `;
}
