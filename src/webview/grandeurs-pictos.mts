// Pictos des grandeurs physiques (panneau « Grandeurs physiques »). Couleurs
// moyennes, lisibles en thème clair comme en thème sombre.

const DESSINS: Record<string, string> = {
  temperature:
    '<path d="M12 5a4 4 0 0 1 8 0v13a7 7 0 1 1-8 0z" fill="none" stroke="#8a98a3" stroke-width="2"/>'
    + '<circle cx="16" cy="23.5" r="4.2" fill="#e5484d"/><path d="M16 10v12" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M23 6h4M23 11h3M23 16h4" stroke="#8a98a3" stroke-width="2" stroke-linecap="round"/>',
  humidite:
    '<path d="M16 3C11 10 7 15 7 20a9 9 0 0 0 18 0c0-5-4-10-9-17z" fill="#36a3d9"/>'
    + '<path d="M11.5 20a4.5 4.5 0 0 0 4.5 4.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  lumiere:
    '<circle cx="16" cy="16" r="6.5" fill="#f5b942"/>'
    + '<path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M6.5 25.5l2.8-2.8M22.7 9.3l2.8-2.8" stroke="#f5b942" stroke-width="2.6" stroke-linecap="round"/>',
  sol:
    '<path d="M3 21h26v8H3z" fill="#9a6a3f"/><path d="M16 21V10" stroke="#4c9f50" stroke-width="2.4"/>'
    + '<path d="M16 13C15 7 11 5 6 5c0 6 4 9 10 8zM16 16c1-5 5-7 10-7 0 5-4 8-10 7z" fill="#4c9f50"/>'
    + '<path d="M8 25h3M15 26h3M22 25h3" stroke="#36a3d9" stroke-width="2" stroke-linecap="round"/>',
  flamme:
    '<path d="M17 2c1 6 8 9 8 17a9 9 0 0 1-18 0c0-4 2-6 4-9 1 2 2 3 3 3 2-3 1-7 3-11z" fill="#ee6c2c"/>'
    + '<path d="M16 16c1 3 4 4 4 7a4 4 0 0 1-8 0c0-3 3-4 4-7z" fill="#f9c846"/>',
  gaz:
    '<g fill="none" stroke="#8a98a3" stroke-width="2.6" stroke-linecap="round"><path d="M3 11h15a4 4 0 1 0-4-4"/><path d="M3 17h22a4 4 0 1 1-4 4"/><path d="M3 23h9a3 3 0 1 1-3 3"/></g>',
  son:
    '<path d="M4 12h5l7-6v20l-7-6H4z" fill="#8e6bd1"/>'
    + '<path d="M20 11.5a6.5 6.5 0 0 1 0 9M24 7.5a12 12 0 0 1 0 17" fill="none" stroke="#8e6bd1" stroke-width="2.4" stroke-linecap="round"/>',
  distance:
    '<path d="M4 6v20M28 6v20" stroke="#8a98a3" stroke-width="2.6" stroke-linecap="round"/>'
    + '<path d="M8 16h16M12 11.5L7.5 16l4.5 4.5M20 11.5l4.5 4.5-4.5 4.5" fill="none" stroke="#2e9e8f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  proximite:
    '<path d="M6 4v9a10 10 0 0 0 20 0V4h-6v9a4 4 0 0 1-8 0V4z" fill="#e5484d"/><path d="M6 4h6v5H6zM20 4h6v5h-6z" fill="#b7c1c9"/>'
    + '<path d="M9 28h14" stroke="#8a98a3" stroke-width="2.6" stroke-linecap="round"/>',
  presence:
    '<circle cx="16" cy="8.5" r="5" fill="#3f86d6"/><path d="M6 28c0-8 4-12 10-12s10 4 10 12z" fill="#3f86d6"/>',
  inclinaison:
    '<path d="M4 27h24" stroke="#8a98a3" stroke-width="2.6" stroke-linecap="round"/><path d="M4 27L25 9" stroke="#2e9e8f" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M18 27a14 14 0 0 0-3.4-9" fill="none" stroke="#ee6c2c" stroke-width="2.4" stroke-linecap="round"/>',
  pouls:
    '<path d="M16 28C6 21 3 16 3 11a6.5 6.5 0 0 1 13-2 6.5 6.5 0 0 1 13 2c0 5-3 10-13 17z" fill="#e5484d"/>'
    + '<path d="M5 15h6l2-4 4 8 2-4h8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  etat:
    '<rect x="3" y="9" width="26" height="14" rx="7" fill="#2e9e8f"/><circle cx="22" cy="16" r="5" fill="#fff"/>',
  // Réglage quelconque d'un composant de bibliothèque : cadran à aiguille.
  valeur:
    '<path d="M5 24a12.5 12.5 0 1 1 22 0" fill="none" stroke="#8a98a3" stroke-width="3" stroke-linecap="round"/>'
    + '<path d="M16 19l6-7" stroke="#ee6c2c" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="19" r="2.6" fill="#ee6c2c"/>',
};

/** Dessin d'une grandeur, d'après son nom normalisé (`temperature`, `son`…). */
export function pictoGrandeur(nom: string): string {
  return `<svg class="grandeurs__picto" viewBox="0 0 32 32" aria-hidden="true">${DESSINS[nom] ?? DESSINS.valeur}</svg>`;
}
