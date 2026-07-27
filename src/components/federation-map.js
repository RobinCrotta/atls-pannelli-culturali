export function federationMap(panel) {
  return `
    <figure class="federation-map">
      <img src="${panel.image}" alt="${panel.image_alt}">
      <figcaption>${panel.image_caption}<small>${panel.image_credit}</small></figcaption>
    </figure>
  `;
}
