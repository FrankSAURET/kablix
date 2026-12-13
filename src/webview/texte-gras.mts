/**
 * Messages de défaut : les chiffres qui comptent (courant demandé, courant
 * fourni…) s'écrivent entre `**` dans la chaîne traduite et sortent en gras.
 * Rien d'autre n'est interprété : le texte reste posé en nœuds texte, jamais en
 * HTML (un nom de composant ne peut rien injecter).
 */
export function remplirAvecGras(el: HTMLElement, texte: string): void {
  el.replaceChildren();
  texte.split('**').forEach((morceau, i) => {
    if (!morceau) return;
    if (i % 2 === 1) {
      const gras = document.createElement('strong');
      gras.textContent = morceau;
      el.append(gras);
    } else {
      el.append(morceau);
    }
  });
}
