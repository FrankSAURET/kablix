// Panneau flottant sur le canvas (vue 3D du montage, recette A4.1) : on le
// déplace en tirant son en-tête, on le redimensionne par la poignée du coin bas
// droit. Il reste dans son parent positionné (le canvas) : ni l'en-tête ni la
// poignée ne peuvent sortir du cadre, sans quoi on ne le rattraperait plus.
// Module à part pour que le banc à vraie souris (verify-souris.mjs) le monte seul.

const LARGEUR_MIN = 280;
const HAUTEUR_MIN = 200;

/** Branche le déplacement (`entete`) et le redimensionnement (`poignee`) de `panneau`. */
export function rendreFlottant(panneau: HTMLElement, entete: HTMLElement, poignee: HTMLElement): void {
  const cadre = (): { l: number; h: number } => {
    const p = panneau.offsetParent as HTMLElement | null;
    return { l: p?.clientWidth ?? window.innerWidth, h: p?.clientHeight ?? window.innerHeight };
  };
  // Ancré à droite par la feuille de style : on passe en left/top au premier
  // geste, sinon `right` et `left` se battraient.
  const ancrer = (): void => {
    panneau.style.left = `${panneau.offsetLeft}px`;
    panneau.style.top = `${panneau.offsetTop}px`;
    panneau.style.right = 'auto';
  };
  const placer = (x: number, y: number): void => {
    const { l, h } = cadre();
    panneau.style.left = `${Math.round(Math.max(0, Math.min(x, l - panneau.offsetWidth)))}px`;
    panneau.style.top = `${Math.round(Math.max(0, Math.min(y, h - panneau.offsetHeight)))}px`;
  };
  /** Glissement à la souris : `bouge(dx, dy)` à chaque déplacement. */
  const glisser = (cible: HTMLElement, debut: () => (dx: number, dy: number) => void): void => {
    cible.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return; // ✕ garde son clic
      e.preventDefault();
      ancrer();
      const x0 = e.clientX;
      const y0 = e.clientY;
      const bouge = debut();
      cible.setPointerCapture(e.pointerId);
      panneau.classList.add('is-dragging');
      const move = (ev: PointerEvent): void => bouge(ev.clientX - x0, ev.clientY - y0);
      const stop = (): void => {
        panneau.classList.remove('is-dragging');
        cible.removeEventListener('pointermove', move);
        cible.removeEventListener('pointerup', stop);
        cible.removeEventListener('pointercancel', stop);
      };
      cible.addEventListener('pointermove', move);
      cible.addEventListener('pointerup', stop);
      cible.addEventListener('pointercancel', stop);
    });
  };

  glisser(entete, () => {
    const l0 = panneau.offsetLeft;
    const t0 = panneau.offsetTop;
    return (dx, dy) => placer(l0 + dx, t0 + dy);
  });
  glisser(poignee, () => {
    const w0 = panneau.offsetWidth;
    const h0 = panneau.offsetHeight;
    return (dx, dy) => {
      const { l, h } = cadre();
      const w = Math.max(LARGEUR_MIN, Math.min(w0 + dx, l - panneau.offsetLeft));
      const hh = Math.max(HAUTEUR_MIN, Math.min(h0 + dy, h - panneau.offsetTop));
      panneau.style.width = `${Math.round(w)}px`;
      panneau.style.height = `${Math.round(hh)}px`;
    };
  });
  // Fenêtre rétrécie : le panneau déjà déplacé revient dans le cadre.
  window.addEventListener('resize', () => {
    if (panneau.hidden || panneau.style.right !== 'auto') return;
    placer(panneau.offsetLeft, panneau.offsetTop);
  });
}
