// Niveau de sortie d'une source analogique de bibliothèque pilotée par un
// curseur SANS expression : rampe linéaire min→max vers 0→plafond, en fraction
// de la tension de référence de la carte. Chaque moteur quantifie ensuite à la
// résolution de son CAN (10 bits AVR, 12 bits RP2040/RP2350).
//
// Module sans dépendance : le banc `verify:plafond` le passe tel quel dans les
// vrais convertisseurs (avr8js, MicroPython sur Pico).

/**
 * @param x        position du curseur
 * @param min      borne basse de la course
 * @param max      borne haute (figée ou `maxParam`)
 * @param fullScale sortie au maximum, en fraction de Vref (1 par défaut) —
 *                 950/1023 pour l'humidimètre de sol Grove
 */
export function niveauCurseur(x: number, min: number, max: number, fullScale?: number): number {
  if (!(max > min)) return 0;
  const plafond = fullScale !== undefined && fullScale > 0 ? Math.min(1, fullScale) : 1;
  return Math.min(1, Math.max(0, (x - min) / (max - min))) * plafond;
}
