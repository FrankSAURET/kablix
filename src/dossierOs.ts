// Ouvrir un dossier DANS l'explorateur du système (recette A10.4, 22/12/2026).
//
// `revealFileInOS` sur un dossier ouvre son PARENT, le dossier sélectionné
// (Explorateur Windows, Finder, gestionnaires de fichiers Linux) : « Ouvrir la
// bibliothèque de composants » montrait `electropol-fr.kablix/` au lieu de
// `kablix_components/`, et les paquets copiés là n'étaient jamais lus. On
// révèle donc un fichier du dossier : l'explorateur s'ouvre dedans.

import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Chemin à passer à `revealFileInOS` pour que l'explorateur s'ouvre DANS
 * `dossier` : un paquet `.kompix` d'abord (ordre alphabétique), sinon tout
 * autre fichier, sinon le dossier lui-même (vide : le parent s'ouvrira, faute
 * de mieux). Le dossier est créé s'il manque.
 */
export function cibleRevelation(dossier: string): string {
  try {
    mkdirSync(dossier, { recursive: true });
    const fichiers = readdirSync(dossier)
      .filter((n) => {
        try {
          return statSync(join(dossier, n)).isFile();
        } catch {
          return false;
        }
      })
      .sort((a, b) => a.localeCompare(b));
    const choix = fichiers.find((n) => n.toLowerCase().endsWith('.kompix')) ?? fichiers[0];
    return choix ? join(dossier, choix) : dossier;
  } catch {
    return dossier;
  }
}
