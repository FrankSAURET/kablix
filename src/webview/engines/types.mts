// Interface commune des moteurs de simulation (AVR, RP2040).
import type { BusDeviceSpec, BusDevices, I2cDevice, SpiDevice } from './i2c-devices.mjs';
import type { AnalogWave } from './analog-waves.mjs';
import type { NeopixelStripSpec } from './ws2812.mjs';
import type { SevenSegMuxSpec } from './sevenseg.mjs';
import type { DebugLogEntry } from './breakpoints.mjs';
export type { DebugLogEntry } from './breakpoints.mjs';

/**
 * Plafond du journal de fronts d'un oscilloscope, en NOMBRES (deux par front).
 * 20 000 nombres = 10 000 bascules : de quoi couvrir plusieurs écrans même sur
 * un signal rapide, sans laisser le journal enfler si la page ne le vide plus.
 */
export const SCOPE_LOG_MAX = 20_000;

/**
 * Plafond du journal de fronts d'une broche écoutée par une SONDE de
 * l'analyseur logique, en NOMBRES (deux par front) — 50 000 bascules.
 *
 * Bien plus profond que celui de l'oscilloscope, et pour une raison mesurable :
 * l'oscillo montre un écran de signal, l'analyseur doit tenir une TRAME
 * ENTIÈRE. Une trame DMX (513 octets, 11 bits chacun à 250 kbauds) fait à elle
 * seule près de 10 000 bascules : au plafond de l'oscilloscope, le début de la
 * trame — l'adresse, justement ce qu'on veut lire — serait jeté avant que la
 * page ait pu le décoder.
 *
 * Le plafond de l'oscilloscope n'est PAS relevé pour autant : il est réglé et
 * mesuré, et une broche partagée entre les deux instruments prend le plafond le
 * plus large (cf. `logPlafond` dans les moteurs).
 */
export const LOGIC_LOG_MAX = 100_000;

export type { AnalogWave };

/** Variable affichée dans le panneau de débogage. */
export interface DebugVariable {
  name: string;
  value: string;
  type?: string;
}

/** État transmis à l'UI à chaque pause de la simulation. */
export interface DebugPauseState {
  /** Ligne du fichier source de l'élève (1-based), si connue. */
  line?: number;
  variables: DebugVariable[];
}

/** Point d'arrêt : une ligne, éventuellement conditionnelle. */
export interface Breakpoint {
  /** Ligne (1-based) dans le fichier source principal. */
  line: number;
  /**
   * Expression de condition dans le langage du source (Python pour MicroPython).
   * Le point d'arrêt ne suspend l'exécution que si l'expression est vraie.
   * Absente = point d'arrêt inconditionnel.
   */
  condition?: string;
  /**
   * Nombre de passages (`5`, `>5`, `%3`…) : compté quand la condition est vraie.
   * Cf. parseHitCondition (breakpoints.mts).
   */
  hitCondition?: string;
  /**
   * Point de journalisation : au lieu de suspendre, écrit ce message
   * (expressions entre accolades remplacées par leur valeur).
   */
  logMessage?: string;
}

/**
 * Requête réseau émise par le script (pont Pico W) à destination de l'hôte.
 *
 * Deux familles se partagent le même tunnel :
 *  - SORTANTE (`url` présent, pas d'`op`) : le script appelle `urequests` et
 *    l'hôte exécute un vrai `fetch` ;
 *  - ENTRANTE (`op` présent) : le script fait le serveur (`socket`), et c'est
 *    l'hôte qui tient la vraie prise TCP à sa place — la puce Wi-Fi n'étant pas
 *    émulée, un téléphone ne peut pas rejoindre le point d'accès du Pico, il
 *    rejoint celui de la machine.
 */
export interface NetRequest {
  id: number;
  /** Méthode HTTP (famille sortante). */
  m?: string;
  url?: string;
  headers?: Record<string, string>;
  body?: string;
  /** Opération de la prise TCP côté hôte (famille entrante). */
  op?: 'listen' | 'accept' | 'recv' | 'send' | 'close' | 'unlisten' | 'apinfo';
  /** `listen` : port demandé par le script (80 en général). */
  port?: number;
  /** Connexion visée (`recv`, `send`, `close`), telle que rendue par `accept`. */
  cid?: number;
  /** `recv` : nombre d'octets demandés. */
  n?: number;
  /** `send` : octets à écrire, en hexadécimal (le tunnel série est du texte). */
  data?: string;
}

/** Réponse réseau renvoyée par l'hôte au script. */
export interface NetResponse {
  id: number;
  status?: number;
  reason?: string;
  body?: string;
  /** Message d'erreur (réseau coupé, hôte refusé…) ; lève une OSError côté script. */
  error?: string;
  /** `accept` : identifiant de la connexion acceptée. */
  cid?: number;
  /** `accept`/`recv` : octets reçus, en hexadécimal. */
  data?: string;
  /** `accept` : adresse du client. */
  peer?: string;
  /** `listen`/`apinfo` : adresse réellement offerte aux clients. */
  ip?: string;
  port?: number;
}

/** Capteur ultrason à simuler : broches TRIG/ECHO (noms MCU) + distance mesurée. */
export interface UltrasonicSensor {
  trig: string;
  echo: string;
  /** Distance simulée, en centimètres (réglée dans l'inspecteur). */
  distanceCm: number;
  /**
   * Température de l'air (°C) : elle fixe la VITESSE DU SON, donc la durée de
   * l'écho pour une même distance. Absente → 20 °C (les 58 µs/cm habituels).
   */
  temperatureC?: number;
}

/**
 * Clavier matriciel à simuler. `rows`/`cols` = broches MCU des lignes/colonnes
 * (null si non câblée). `pressed` est partagé avec l'UI : il contient les touches
 * enfoncées au format « ligne,colonne » (indices 0-based). Le moteur reçoit la
 * référence et la relit à chaque balayage (le firmware met une ligne à LOW et lit
 * les colonnes ; une touche enfoncée tire sa colonne à LOW).
 */
export interface KeypadConfig {
  rows: Array<string | null>;
  cols: Array<string | null>;
  pressed: Set<string>;
}

/**
 * Capteur DHT22/DHT11 (température/humidité) à simuler.
 *
 * ATTENTION : ce n'est PAS du 1-Wire Dallas, malgré le fil unique. Le DHT tient
 * un MONOLOGUE — le MCU le réveille, puis le capteur débite ses 40 bits tout
 * seul, MSB d'abord, sans adresse ni commande. Le vrai 1-Wire (DS18B20,
 * `Ds18b20Sensor` ci-dessous) est un DIALOGUE : le maître ouvre CHAQUE bit par
 * un front descendant, LSB d'abord, et les capteurs ont une ROM d'adressage.
 * Les deux ne partagent que le nombre de fils.
 */
export interface Dht22Sensor {
  /** Broche MCU reliée à la ligne de données. */
  pin: string;
  /** Température simulée, en °C (réglée dans l'inspecteur). */
  temperatureC: number;
  /** Humidité relative simulée, en % (réglée dans l'inspecteur). */
  humidity: number;
  /** Modèle : le DHT11 code des entiers, le DHT22 des dixièmes (défaut). */
  model?: 'dht11' | 'dht22';
}

/** Capteur DS18B20 (température, vrai protocole 1-Wire Dallas) à simuler. */
export interface Ds18b20Sensor {
  /** Identifiant du composant dans le schéma : fixe son adresse ROM. */
  id: string;
  /** Broche MCU reliée à la ligne DQ. */
  pin: string;
  /** Température simulée, en °C (curseur de l'inspecteur, −55 à +125). */
  temperatureC: number;
}

/** Afficheur LCD HD44780 en bus parallèle (broches côté MCU). */
export interface LcdParallelConfig {
  /** Identifiant du composant (clé de lecture via `readLcdParallel`). */
  id: string;
  /** Broche MCU de sélection registre/donnée (RS). */
  rs: string;
  /** Broche MCU d'activation (E) : l'octet est figé sur son front descendant. */
  e: string;
  /** Broches de données MCU, ordre LSB→MSB (D4-D7 en 4 bits, D0-D7 en 8 bits). */
  data: string[];
  /** Colonnes de l'afficheur. */
  cols: number;
  /** Lignes de l'afficheur. */
  rows: number;
}

/** Infos de débogage C/AVR extraites à la compilation (DWARF + symboles). */
export interface AvrDebugInfo {
  /** Table adresse flash (octets) → ligne du fichier principal. */
  lines: Array<{ addr: number; line: number; file?: string }>;
  /** Variables globales : adresse dans l'espace données AVR, taille, type. */
  globals: Array<{ name: string; addr: number; size: number; type?: string }>;
  /** Locales repérées mais non lisibles (pile/registre) : nommées dans le panneau. */
  locals?: string[];
  /** Fonctions du fichier principal (adresses flash en octets, `hi` exclu). */
  functions?: Array<{ name: string; lo: number; hi: number }>;
}

export interface SimEngine {
  start(): void;
  stop(): void;
  dispose(): void;
  /** Suspend l'exécution ; l'état des broches reste lisible. */
  pause(): void;
  /** Reprend l'exécution après une pause. */
  resume(): void;
  /** Vitesse d'exécution, fraction 0..1 du temps réel (1 = pleine vitesse). */
  setSpeed(fraction: number): void;
  /** Vrai si la simulation est en pause (pas à pas inclus). */
  readonly paused: boolean;
  /** Avance d'une ligne source, si les infos de débogage le permettent. */
  step?(): void;
  /** Points d'arrêt (ligne 1-based + condition optionnelle) du fichier principal. */
  setBreakpoints?(breakpoints: Breakpoint[]): void;
  /** Appelé à chaque pause avec la ligne courante et les variables lisibles. */
  onDebugPause: ((state: DebugPauseState) => void) | null;
  /** Message d'un point de journalisation, ou erreur d'évaluation d'un point d'arrêt. */
  onDebugLog?: ((entry: DebugLogEntry) => void) | null;
  /**
   * Temps SIMULÉ écoulé depuis le démarrage, en ms (cycles CPU ÷ horloge). Comparé
   * au temps réel, il donne la vitesse effective de la simulation : c'est le seul
   * moyen de distinguer « le programme est lent » de « la page ne suit plus ».
   */
  simulatedMs?(): number;
  /**
   * Temps SIMULÉ passé en veille profonde depuis le démarrage, en ms (v2026.9.7.179).
   * AVR : instruction SLEEP en mode power-down, power-save ou standby ; Pico :
   * `machine.lightsleep()` / `deepsleep()`. Un `delay()` ou un `time.sleep()` n'en
   * est PAS — la vraie puce reste éveillée. La page en tire le courant de la carte.
   */
  sleepMs?(): number;
  /**
   * Heure du fil où `simulatedMs()` a été relevé, en ms. Un moteur qui tourne
   * dans la page n'en a pas besoin (l'appel est immédiat) ; celui qui tourne
   * dans un worker rend l'heure de SON fil au moment de la relève, pour que la
   * vitesse affichée compare deux mesures prises au même instant.
   */
  wallClockMs?(): number;
  /**
   * Temps RÉEL cumulé passé dans la boucle du moteur, en ms. Comparé au temps mur,
   * il dit si le moteur sature le thread (il lui faut plus d'une ms réelle par ms
   * simulée) ou s'il attend — auquel cas le retard vient du reste de la page.
   */
  busyMs?(): number;
  /**
   * Retard (ms simulées) que le moteur doit encore à l'horloge du programme et
   * qu'il rembourse pendant les accalmies. Ce n'est pas le retard TOTAL : ce qui
   * dépasse la dette maximale est assumé, donc définitivement perdu.
   */
  lagMs?(): number;
  /** État logique d'une broche numérique nommée (ex. '13', 'A0', 'GP25'). */
  readDigital(name: string): boolean;
  /**
   * Ce que le MCU IMPOSE sur une broche, indépendamment du signal extérieur :
   * sortie haute/basse, entrée avec résistance de rappel (haute ou basse) ou
   * entrée haute impédance. C'est la source vue par un réseau RC extérieur
   * (charge par la pull-up, décharge par la sortie basse) — cf. capacitorNodes.
   */
  readPinDrive?(name: string): 'high' | 'low' | 'pullup' | 'pulldown' | 'hiz';
  /**
   * Déclare les broches dont la largeur d'impulsion doit être mesurée (servo :
   * 1000–2000 µs ↔ 0–180°). À appeler au (re)câblage avec les broches de servo.
   */
  setPulseMonitors?(names: string[]): void;
  /**
   * Entrées dont une résistance extérieure contredit le rappel interne (voir
   * `niveauxRappels`, model.mts). La liste est complète à chaque envoi.
   */
  setNiveauxRappels?(niveaux: Array<{ pin: string; haut: boolean; bas: boolean }>): void;

  /**
   * Broches suivies pour l'OSCILLOSCOPE : le moteur date chaque bascule au
   * cycle pres. Sans cela la page ne voit qu'un point par image (60 par
   * seconde) et un signal de quelques centaines de hertz est echantillonne
   * n'importe ou dans sa periode : la courbe saute d'une image a l'autre.
   */
  setScopeProbes?(names: string[]): void;
  /**
   * Broches ecoutees par une SONDE de l'analyseur logique. Meme datation que
   * `setScopeProbes` — c'est le meme journal —, mais un plafond bien plus
   * profond (cf. LOGIC_LOG_MAX) : l'analyseur doit tenir une trame entiere, la
   * ou l'oscilloscope ne montre qu'un ecran.
   */
  setLogicProbes?(names: string[]): void;
  /**
   * Fronts accumules depuis le dernier appel, puis VIDES : par broche, une
   * liste plate [temps simule en ms, niveau 0/1, temps, niveau, ...].
   *
   * Un seul journal sert les deux instruments : une broche regardee a la fois
   * par un oscilloscope et par une sonde n'est datee qu'une fois.
   */
  drainScopeEdges?(): Record<string, number[]>;
  /** Largeur de la dernière impulsion haute mesurée sur une broche, en µs (0 si inconnue). */
  readPulseUs?(name: string): number;
  /** Vrai si la broche bascule actuellement (signal carré actif : tone()/PWM) — pour le son du buzzer. */
  pulseActive?(name: string): boolean;
  /**
   * Rapport cyclique (0..1) mesuré sur une broche surveillée depuis la dernière
   * lecture — luminosité réelle d'une LED pilotée en PWM (sinon elle clignoterait
   * au rythme de l'échantillonnage du niveau instantané).
   */
  readPwmDuty?(name: string): number;
  /**
   * Déclare les capteurs ultrason : à chaque impulsion TRIG détectée, le moteur
   * génère sur ECHO une impulsion de largeur = distance × 58 µs (en temps simulé).
   */
  setUltrasonic?(sensors: UltrasonicSensor[]): void;
  /** Déclare les claviers matriciels : une touche enfoncée court-circuite ligne/colonne. */
  setKeypads?(keypads: KeypadConfig[]): void;
  /**
   * Réévalue TOUT DE SUITE les contacts du clavier. Les ensembles `pressed` sont
   * partagés par référence et relus à chaque front GPIO : sans front (simulation
   * en pause ou en pas à pas), une touche enfoncée pendant que la ligne est DÉJÀ
   * basse n'était jamais vue. À appeler à chaque appui/relâchement.
   */
  syncKeypads?(): void;
  /** Déclare les capteurs DHT22/DHT11 : répondent en température/humidité. */
  setDht22?(sensors: Dht22Sensor[]): void;
  /** Déclare les capteurs DS18B20 : dialoguent en 1-Wire Dallas sur la ligne DQ. */
  setDs18b20?(sensors: Ds18b20Sensor[]): void;
  /** Relie des périphériques I²C (esclaves) au bus du MCU (LCD, PCA9685…). */
  setI2cDevices?(devices: I2cDevice[]): void;
  /** Relie des périphériques SPI (esclaves) au bus du MCU (OLED SPI…). */
  setSpiDevices?(devices: SpiDevice[]): void;
  /**
   * Variante des deux précédentes qu'implémentent les moteurs DÉPORTÉS : ils
   * reçoivent la DESCRIPTION des périphériques (des nombres et des noms de
   * broches, qui traversent la frontière d'un worker) et fabriquent les leurs.
   * `mirrors` est le jeu de jumeaux resté à la page, celui que l'affichage lit :
   * le moteur y recopie l'état qu'il publie.
   *
   * Un moteur qui expose `setBusDevices` n'a pas besoin qu'on lui pose aussi les
   * objets par `setI2cDevices` / `setSpiDevices`.
   */
  setBusDevices?(specs: BusDeviceSpec[], mirrors: BusDevices): void;
  /** Déclare les chaînes de LED : broche DIN (ou ruban SPI) + nombre de LED + ordre des couleurs. */
  setNeopixels?(strips: NeopixelStripSpec[]): void;
  /** Couleurs décodées de la chaîne NeoPixel sur `pin` (composantes 0..1). */
  readNeopixel?(pin: string): Array<{ r: number; g: number; b: number }>;
  /**
   * Déclare les afficheurs LCD HD44780 en bus parallèle : broches RS/E et lignes
   * de données `data` (ordre LSB→MSB : D4-D7 en 4 bits, D0-D7 en 8 bits ; le mode
   * est déduit de la longueur). Le moteur décode l'octet sur chaque front
   * descendant de E et met à jour le texte, lisible par `readLcdParallel`.
   */
  setLcdParallel?(displays: Array<LcdParallelConfig>): void;
  /** Texte décodé de l'afficheur parallèle `id` (une chaîne par ligne). */
  readLcdParallel?(id: string): string[];
  /**
   * Afficheurs 7 segments MULTIPLEXÉS, pour les moteurs DÉPORTÉS seulement : leur
   * latch doit être relevé à chaque front GPIO, donc là où sont les broches. Un
   * moteur qui tourne sur le fil principal ne l'expose pas — la page échantillonne
   * elle-même dans son `onUpdate`, qui tombe alors à chaque front.
   */
  setSevenSeg?(displays: SevenSegMuxSpec[]): void;
  /** Latch relevé par le moteur : `digits × 8` valeurs 0/1, vide si inconnu. */
  readSevenSegLatch?(partId: string): number[];
  /**
   * Déclare les broches TX qui portent une ligne DMX512 (sortie d'une carte
   * Grove-DMX512 ou autre driver RS-485). Le moteur y décode les trames émises
   * par l'UART matériel : la couleur d'un projecteur se lit dans les canaux, pas
   * dans le niveau logique du fil — 250 kbauds font 4 µs par bit, hors de portée
   * d'un échantillonnage par image. Liste complète à chaque appel.
   */
  setDmx?(pins: string[]): void;
  /** Univers DMX512 décodé sur `pin` : 513 octets (index 0 = start code). */
  readDmx?(pin: string): Uint8Array | null;
  /** Force la valeur externe d'une broche d'entrée (bouton, capteur…). */
  setInput(name: string, value: boolean): void;
  /**
   * Programme une SUITE DE FRONTS sur une broche d'entrée, en temps SIMULÉ :
   * c'est ainsi qu'un composant PARLE au microcontrôleur. Une carte RFID envoie
   * son code sur un fil, à 9600 bauds (104 µs par bit) ou par impulsions
   * Wiegand de 50 µs — mille fois trop court pour un `setInput` posé une fois
   * par image. `afterUs` est le délai depuis le front PRÉCÉDENT (depuis
   * maintenant pour le premier), en microsecondes simulées.
   */
  emitPulses?(pin: string, edges: Array<{ afterUs: number; level: boolean }>): void;
  /** Tension externe d'une broche analogique, en fraction 0..1 de VREF. */
  setAnalog(name: string, fraction: number): void;
  /**
   * Tension analogique CALCULÉE AU MOMENT DE LA CONVERSION : la fonction est
   * appelée par l'ADC lui-même, pas une fois par frame. Indispensable pour un
   * signal qui varie plus vite que l'affichage — la charge d'un condensateur
   * lue toutes les 50 ms de temps simulé apparaîtrait sinon en escalier, la
   * tension ne changeant qu'aux ~16 ms de temps RÉEL d'une frame.
   * `sample` renvoie une fraction 0..1 de VREF ; `null` rend la broche à
   * `setAnalog`.
   */
  setAnalogSampler?(name: string, sample: (() => number) | null): void;
  /**
   * Même chose que `setAnalogSampler`, mais la forme d'onde est DÉCRITE au lieu
   * d'être fermée dans une fonction : le moteur l'évalue lui-même à l'instant de
   * la conversion. Une description traverse la frontière d'un Web Worker, une
   * fonction non — c'est donc la variante qu'implémentent les moteurs déportés.
   * La liste est complète à chaque appel : une broche absente redevient une
   * simple entrée `setAnalog`. Un moteur qui expose `setAnalogWaves` n'a pas
   * besoin qu'on lui pose aussi un `setAnalogSampler`.
   */
  setAnalogWaves?(waves: AnalogWave[]): void;
  /** Envoie du texte au microcontrôleur sur la liaison série. */
  writeSerial(text: string): void;
  /** Appelé à chaque changement d'état des broches (pour rafraîchir l'affichage). */
  onUpdate: (() => void) | null;
  /** Appelé pour chaque fragment reçu sur la liaison série. */
  onSerial: ((chunk: string) => void) | null;
  /**
   * MicroPython : le script de l'utilisateur commence VRAIMENT à s'exécuter.
   * Le démarrage du firmware puis l'injection par le raw REPL prennent quelques
   * secondes ; c'est ce signal qui permet de remplacer « Démarrage… » par
   * « En marche » au bon moment plutôt que de laisser le message en place.
   */
  onRunning?: (() => void) | null;
  /**
   * MicroPython : le programme est relancé en version instrumentée (premier point
   * d'arrêt posé à chaud). 'start' au moment du redémarrage, 'end' quand le rejeu
   * silencieux atteint le point d'arrêt — ou renonce.
   */
  onDebugRestart?: ((phase: 'start' | 'end') => void) | null;
  /** Pont réseau (Pico W) : appelé quand le script émet une requête HTTP. */
  onNetRequest?: ((req: NetRequest) => void) | null;
  /** Réinjecte dans le script la réponse réseau obtenue par l'hôte. */
  sendNetResponse?(response: NetResponse): void;
}

export interface FlashSegment {
  /** Adresse absolue (espace XIP : 0x10000000…). */
  addr: number;
  data: Uint8Array;
}
