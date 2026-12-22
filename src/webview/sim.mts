// Contrôleur de la webview Kablix : atelier visuel (placement + câblage),
// simulation Arduino Uno (avr8js) / Raspberry Pi Pico (rp2040js) et
// messagerie avec l'extension.
// Composants forkés de @wokwi/elements v1.9.2 (MIT) — voir composants/LICENSE-wokwi.md.
import './composants/arduino-uno-element.mjs';
import './composants/arduino-nano-element.mjs';
import './composants/arduino-mega-element.mjs';
import './composants/led-element.mjs';
import './composants/pushbutton-element.mjs';
import './composants/resistor-element.mjs';
import './composants/diode-element.mjs';
import './composants/capacitor-element.mjs';
import './composants/ldr-element.mjs';
import './composants/phototransistor-element.mjs';
import './composants/photodiode-element.mjs';
import './composants/ntc-element.mjs';
import './composants/ptc-element.mjs';
import './composants/rgb-led-element.mjs';
import './composants/buzzer-element.mjs';
import './composants/potentiometer-element.mjs';
import './composants/slide-potentiometer-element.mjs';
import './composants/pot-rot2-element.mjs';
import './composants/7segment-element.mjs';
import './composants/led-bar-graph-element.mjs';
import './composants/slide-switch-element.mjs';
import './composants/dip-switch-8-element.mjs';
import './composants/analog-joystick-element.mjs';
import './composants/photoresistor-sensor-element.mjs';
import './composants/pir-motion-sensor-element.mjs';
import './composants/tilt-switch-element.mjs';
import './composants/hall-element.mjs';
import './composants/servo-element.mjs';
import './composants/lcd1602-element.mjs';
import './composants/ssd1306-element.mjs';
import './composants/ili9341-element.mjs';
import './composants/microsd-card-element.mjs';
import './composants/neopixel-element.mjs';
import './composants/neopixel-matrix-element.mjs';
import './composants/led-ring-element.mjs';
import './composants/led-strip-element.mjs';
import type { NeopixelStripSpec } from './engines/ws2812.mjs';
import './composants/pushbutton-6mm-element.mjs';
import './composants/ntc-temperature-sensor-element.mjs';
import './composants/gas-sensor-element.mjs';
import './composants/heart-beat-sensor-element.mjs';
import './composants/flame-sensor-element.mjs';
import './composants/small-sound-sensor-element.mjs';
import './composants/hc-sr04-element.mjs';
import './composants/dht22-element.mjs';
import './composants/membrane-keypad-element.mjs';
import './composants/ventilo-element.mjs';
import './composants/moteur-dc-element.mjs';
import './composants/transistor-element.mjs';
import './composants/logic-ic-element.mjs';
import './composants/relais-element.mjs';
// Composants entièrement maison.
import './composants/pico-board.mjs';
import './composants/breadboard.mjs';
import './composants/grove-shield-element.mjs';
import './composants/alim-element.mjs';
import './composants/pca9685-element.mjs';
import './composants/powerbank-element.mjs';
import './composants/multimetre-element.mjs';
import './composants/oscillo-element.mjs';
import './composants/gbf-element.mjs';
import './composants/sonde-logique-element.mjs';
import './composants/patte-element.mjs';
import './composants/araignee-element.mjs';
import './composants/custom-part.mjs';

import { initLocale, locale, t } from './i18n.mjs';
import { remplirAvecGras } from './texte-gras.mjs';
import { surveillerLiaison, type Liaison } from './liaison.mjs';
import { lint, piegesExecution, type LintLang } from './linter.mjs';
import { SUCCES, SuiviSucces, etatValide, etatVierge, type DefSucces, type InfoLancement, type Instantane, type ProtocoleSucces } from './succes.mjs';
import { Plotter } from './plotter.mjs';
import { brancherPoignees } from './poignee-hauteur.mjs';
import { CompteurConsommation, LisseurCourant, decharger, autonomieH, tensionBatterie, PLAGES_ENTREE, ENTREES_NON_PROTEGEES, COURANT_FORFAITAIRE_A } from './consommation.mjs';
import { Editor, KABLIX_BADGE, type PaletteState } from './diagram/editor.mjs';
import { partDef, boardFamily, isPicoBoard, isBoardId, mcuPinRole, pca9685Address, controlMax, PARAM_ATTR_PREFIX, type BoardId, type CustomPartData } from './diagram/catalog.mjs';
import { niveauCurseur } from './diagram/niveau-curseur.mjs';
import { compileExpr } from './diagram/expr.mjs';
import { frontsRfid } from './diagram/rfid.mjs';
import { toWokwiDiagram, fromWokwiDiagram } from './diagram/wokwi.mjs';
import { partsCsv } from './diagram/bom.mjs';
import {
  ledOn,
  ledMcuPin,
  ledPowerCircuit,
  ledGbfFeed,
  ledGbfBrightness,
  ledElectrical,
  psuLoadAmps,
  psuCourtCircuit,
  alimentationDeLaCarte,
  pca9685PowerState,
  rgbSeriesOhms,
  sevenSegSeriesOhms,
  ledBarSeriesOhms,
  rgbLedState,
  buzzerOn,
  sevenSegmentState,
  sevenSegmentDigit,
  ledBarState,
  buttonBindings,
  potBindings,
  slideSwitchBindings,
  dipSwitchBindings,
  joystickBindings,
  digitalSourceBindings,
  analogSourceBindings,
  partSupplyVolts,
  negativeRailFrom,
  regulatorThermal,
  aoDoSensorBindings,
  customOpenDrainBindings,
  customRfidBindings,
  type RfidBinding,
  hallBindings,
  photoDeviceBindings,
  meterReadings,
  type MeterReading,
  servoBindings,
  patteBindings,
  buzzerBindings,
  ultrasonicBindings,
  keypadBindings,
  dht22Bindings,
  ds18b20Bindings,
  pca9685Bindings,
  rgbLedBindings,
  sevenSegmentBindings,
  sevenSegmentMuxBindings,
  pulseMonitorPins,
  scopeProbePins,
  scopeGbfSources,
  gbfBoardStress,
  niveauxRappels,
  pontsNiveauLogique,
  type GbfBoardStress,
  logicProbeVoies,
  type LogicProbeVoie,
  neopixelBindings,
  spiStripBindings,
  dmxBindings,
  lcdParallelBindings,
  spiDeviceBindings,
  adcDividerLevels,
  psuAdcLevels,
  capacitorNodes,
  capacitorStartVolts,
  inputLevel,
  type CapacitorNode,
  fanCircuit,
  fanSpeed,
  variableResistorOhms,
  VARIABLE_RESISTOR_INPUT,
  VARIABLE_RESISTOR_TYPES,
  beginModelFrame,
  endModelFrame,
  commandedBridges,
  manualContacts,
  setActiveBridges,
  setPotFractions,
  bridgeSignature,
  logicIcStates,
  logicIcDrives,
  logicIcMcuInputs,
  setGateDrives,
  gateDriveSignature,
  relayStates,
  motorStates,
  resistorPowers,
  type Part,
  type HallBinding,
  type RelayFault,
  type MotorFault,
  type MotorState,
  type IcFault,
  type LogicIcState,
  type ManualContactState,
  type Pca9685Binding,
  type SevenSegmentMuxBinding,
  type PinDrive,
} from './diagram/model.mjs';
import { AvrEngine } from './engines/avr.mjs';
import { PicoEngine, type PicoProgram } from './engines/pico.mjs';
import { WorkerEngine, preloadWorker, workerReady } from './engines/worker-engine.mjs';
import { SerialConsole } from './serialbuffer.mjs';
import {
  backlightAt,
  createBusDevices,
  Lcd1602Device,
  Pca9685Device,
  Ssd1306Device,
  Ili9341Device,
  type BusDevices,
  type BusDeviceSpec,
} from './engines/i2c-devices.mjs';
import { evalAnalogWave, gbfWaveform, type AnalogWave } from './engines/analog-waves.mjs';
import { sampleSevenSeg } from './engines/sevenseg.mjs';
import { spotLight } from './engines/dmx.mjs';
import type {
  AvrDebugInfo,
  Breakpoint,
  DebugPauseState,
  KeypadConfig,
  SimEngine,
} from './engines/types.mjs';
import { clampAirTemp, DEFAULT_AIR_TEMP_C } from './engines/ultrasonic.mjs';
import { grandeurPartagee, reglagesDe, valeursAAdopter, versAmbiance, versComposant, type Reglage } from './diagram/ambiance.mjs';
import { analyser, Execution, modeleEnvironnement, vocabulaire, type Acces, type ErreurTexte } from './diagram/environnement.mjs';
import { PanneauGrandeurs } from './grandeurs.mjs';
import { UNO_DEMO } from './programs/uno-demo.mjs';
import { AVR_VIDE, PICO_VIDE } from './programs/vide.mjs';
import { PICO_BLINK } from './programs/pico-blink.mjs';
import { defaultVarBase, formatVarValue, type VarBase } from './varbase.mjs';
import { wrapBehaviorModule, BEHAVIOR_REGISTRY } from './behavior-wrapper.mjs';

interface VsCodeApi {
  postMessage(message: unknown): void;
  /** État persistant de la webview (survit au déplacement / rechargement de l'onglet). */
  getState(): unknown;
  setState(state: unknown): void;
}

/** Mode d'affichage des noms de composants (bouton « Noms » de la barre). */
type LabelsMode = 'all' | 'selected' | 'none';

/** État sauvegardé dans la webview pour survivre à un déplacement d'onglet. */
interface PersistedState {
  diagram?: {
    parts?: unknown[];
    wires?: unknown[];
    camera?: { zoom?: number; panX?: number; panY?: number } | null;
    ambiance?: unknown;
    environnement?: unknown;
  };
  board?: BoardId;
  /** Héritage (≤ v2026.7.107) : true = tous les noms, false = sélection seule. */
  showLabels?: boolean;
  labelsMode?: LabelsMode;
  /** Case « Afficher l'id des composants » du menu Noms (indépendante du mode). */
  showIds?: boolean;
}
declare function acquireVsCodeApi(): VsCodeApi;
declare global {
  interface Window {
    KABLIX_LANG?: string;
    KABLIX_NONCE?: string;
  }
}
initLocale(window.KABLIX_LANG);
const vscode = acquireVsCodeApi();
// Atelier sauvegardé d'un précédent affichage (déplacement d'onglet) ; restauré
// une fois les composants personnalisés chargés, puis oublié.
let restoredState = vscode.getState() as PersistedState | undefined;

const boardSelect = document.getElementById('board') as HTMLSelectElement;
const runBtn = document.getElementById('run') as HTMLButtonElement;
const stopBtn = document.getElementById('stop') as HTMLButtonElement;
const loadBtn = document.getElementById('load-workspace') as HTMLButtonElement;
const exportBtn = document.getElementById('export-svg') as HTMLButtonElement;
const newProjectBtn = document.getElementById('new-project') as HTMLButtonElement;
const saveProjectBtn = document.getElementById('save-project') as HTMLButtonElement;
const saveProjectAsBtn = document.getElementById('save-project-as') as HTMLButtonElement;
const openProjectBtn = document.getElementById('open-project') as HTMLButtonElement;
const labelsBtn = document.getElementById('toggle-labels') as HTMLButtonElement;
const helpBtn = document.getElementById('open-help') as HTMLButtonElement;
const pauseBtn = document.getElementById('pause') as HTMLButtonElement;
const stepBtn = document.getElementById('step') as HTMLButtonElement;
const speedSelect = document.getElementById('speed') as HTMLSelectElement;
const debugSection = document.getElementById('debug') as HTMLElement;
const workshopEl = document.querySelector('.workshop') as HTMLElement;
const stageEl = document.querySelector('.stage') as HTMLElement;
const serialEl0 = document.querySelector('.serial') as HTMLElement;
const debugLineEl = document.getElementById('debug-line') as HTMLSpanElement;
const debugVarsEl = document.getElementById('debug-vars') as HTMLTableElement;
const debugTitleBtn = document.getElementById('debug-title') as HTMLButtonElement;
const debugHiddenEl = document.getElementById('debug-hidden') as HTMLDivElement;
const statusEl = document.getElementById('status') as HTMLSpanElement;
const simSpeedEl = document.getElementById('sim-speed') as HTMLSpanElement;
const speedCustom = document.getElementById('speed-custom') as HTMLInputElement;
/**
 * Vitesse demandée, en fraction de 1 (1 = 100 %). L'entrée « ✎ » de la liste
 * laisse taper un pourcentage libre de 1 à 10 000 % (Frank, 02/10 : « une
 * accélération supérieure à 500 % » pour voir une pile se vider) ; le moteur
 * plafonne de toute façon à ce que la machine permet.
 */
function vitesseChoisie(): number {
  if (speedSelect.value === 'custom') {
    const pc = Number(speedCustom.value);
    return Number.isFinite(pc) && pc > 0 ? Math.min(Math.max(pc, 1), 10_000) / 100 : 1;
  }
  return Number(speedSelect.value) || 1;
}
// Compteurs du canvas (haut-droite, sous la barre d'outils) : temps écoulé et
// vitesse réelle, visibles pendant toute la simulation.
const simGaugeEl = document.getElementById('sim-gauge') as HTMLDivElement;
const simElapsedEl = document.getElementById('sim-elapsed') as HTMLSpanElement;
const simRateEl = document.getElementById('sim-rate') as HTMLSpanElement;
const serialEl = document.getElementById('serial') as HTMLPreElement;
const serialInput = document.getElementById('serial-input') as HTMLInputElement;
const serialSend = document.getElementById('serial-send') as HTMLButtonElement;
const serialInputRow = document.getElementById('serial-input-row') as HTMLDivElement;
const clearBtn = document.getElementById('clear-serial') as HTMLButtonElement;
const serialTitleEl = document.getElementById('serial-title') as HTMLSpanElement;
const closeSerialBtn = document.getElementById('close-serial') as HTMLButtonElement;
const toggleSerialBtn = document.getElementById('toggle-serial') as HTMLButtonElement;
const plotterSection = document.getElementById('plotter-section') as HTMLElement;
const togglePlotterBtn = document.getElementById('toggle-plotter') as HTMLButtonElement;
const openAnalyseurBtn = document.getElementById('open-analyseur') as HTMLButtonElement;
const toggleAmbianceBtn = document.getElementById('toggle-ambiance') as HTMLButtonElement;
const toggleEnvironnementBtn = document.getElementById('toggle-environnement') as HTMLButtonElement;
const grandeursSection = document.getElementById('grandeurs-section') as HTMLElement;
const grandeursListe = document.getElementById('grandeurs-liste') as HTMLDivElement;
const toggleGrandeursBtn = document.getElementById('toggle-grandeurs') as HTMLButtonElement;
const closeGrandeursBtn = document.getElementById('close-grandeurs') as HTMLButtonElement;
const toggleFaultsBtn = document.getElementById('toggle-faults') as HTMLButtonElement;
const closePlotterBtn = document.getElementById('close-plotter') as HTMLButtonElement;
const canvas = document.getElementById('canvas') as HTMLDivElement;
const palette = document.getElementById('palette') as HTMLDivElement;
// Enveloppes de défilement : c'est LÀ que la bibliothèque et l'inspecteur sont
// rendus (replaceChildren), pas dans le panneau — sinon le bouton de repli, qui
// est leur frère, serait effacé à chaque rendu.
const paletteScroll = document.getElementById('palette-scroll') as HTMLDivElement;
const inspectorScroll = document.getElementById('inspector-scroll') as HTMLDivElement;
const wiresSvg = document.getElementById('wires') as unknown as SVGSVGElement;
const inspector = document.getElementById('inspector') as HTMLDivElement;
const codeFileBtn = document.getElementById('code-file') as HTMLButtonElement;
const replBtn = document.getElementById('repl') as HTMLButtonElement;
const projectNameEl = document.getElementById('project-name') as HTMLSpanElement;
const resetSimBtn = document.getElementById('reset-sim') as HTMLButtonElement;
const clearCanvasBtn = document.getElementById('clear-canvas') as HTMLButtonElement;
const fitViewBtn = document.getElementById('fit-view') as HTMLButtonElement;
const autoRouteBtn = document.getElementById('auto-route') as HTMLButtonElement;
const toggleGridBtn = document.getElementById('toggle-grid') as HTMLButtonElement;
const internalToggleBtn = document.getElementById('internal-toggle') as HTMLButtonElement;
internalToggleBtn.innerHTML = KABLIX_BADGE;

const editor = new Editor(canvas, paletteScroll, wiresSvg, inspectorScroll);

// Bouton ☢ de la barre d'outils : affiché seulement quand le composant sélectionné
// dispose d'un câblage interne / poster de brochage ; agit sur ce composant.
editor.onSelectionChange = ({ schema, shown }) => {
  internalToggleBtn.hidden = !schema;
  internalToggleBtn.classList.toggle('canvas-controls__btn--active', shown);
};
internalToggleBtn.addEventListener('click', () => editor.toggleSelectedSchema());

// Message « Simulation en cours » : bandeau PERMANENT rouge sur jaune, fixé entre
// les deux barres d'outils (au-dessus du canvas), visible pendant toute la
// simulation. Clignote 3× quand une action d'édition interdite est tentée.
const simBanner = document.getElementById('sim-banner') as HTMLDivElement;
simBanner.textContent = t('⚠ Simulation running: editing is disabled.');
simBanner.hidden = true;
/**
 * Texte du bandeau. Une vitesse autre que 100 % est un réglage VOLONTAIRE, mais
 * rien à l'écran ne le rappelait : on repart de zéro à chaque ouverture en se
 * demandant pourquoi le montage rampe (ou s'emballe). Le réglage est donc
 * annoncé dans le bandeau, et seulement s'il diffère du temps réel.
 */
function simBannerText(): string {
  const vitesse = vitesseChoisie();
  if (vitesse === 1) return t('⚠ Simulation running: editing is disabled.');
  const pc = vitesse >= 1 ? String(vitesse * 100) : String(Math.round(vitesse * 100 * 100) / 100);
  return t('⚠ Simulation running (speed {0} %): editing is disabled.', pc);
}
function showSimBanner(show: boolean): void {
  if (show) simBanner.textContent = simBannerText();
  simBanner.hidden = !show;
  if (!show) simBanner.classList.remove('sim-banner--blink');
}
editor.onBlockedEdit = () => {
  // Relance l'animation de clignotement (3 flashs) à chaque tentative interdite.
  simBanner.classList.remove('sim-banner--blink');
  void simBanner.offsetWidth; // reflow
  simBanner.classList.add('sim-banner--blink');
};
simBanner.addEventListener('animationend', () => simBanner.classList.remove('sim-banner--blink'));

let board: BoardId = 'uno';
let engine: SimEngine | null = null;
/**
 * Fil de simulation dans un Web Worker : réglage `kablix.simulationWorker`, injecté
 * par l'extension à la construction de la page. Le bundle du worker est récupéré
 * TOUT DE SUITE — `startRun()` est synchrone et ne peut pas attendre un `fetch`,
 * qui de toute façon aura eu tout le temps d'aboutir avant le premier « Compiler ».
 */
function simWorkerEnabled(): boolean {
  return (globalThis as { KABLIX_SIM_WORKER?: boolean }).KABLIX_SIM_WORKER === true;
}
{
  const url = (globalThis as { KABLIX_WORKER_URL?: string }).KABLIX_WORKER_URL;
  if (url && simWorkerEnabled()) void preloadWorker(url);
}
let unoProgram: Uint16Array = UNO_DEMO;
let unoDebugInfo: AvrDebugInfo | null = null;
let picoProgram: PicoProgram = { kind: 'ram', image: PICO_BLINK };
let inputRemovers: Array<() => void> = [];
// Périphériques I²C de la simulation en cours (partId → appareil décodeur).
let i2cDevices = new Map<string, Lcd1602Device | Pca9685Device | Ssd1306Device>();
// Rétroéclairages couleur des Grove LCD RGB (partId → seconde puce du module).
let lcdLights: BusDevices['lcdLight'] = new Map();
// Canaux PCA9685 → composants pilotés (calculé au câblage).
let pcaBindings: Pca9685Binding[] = [];
// Chaînes NeoPixel : partId → broche MCU DIN (pour lire les couleurs décodées).
let neopixelTargets = new Map<string, { pin: string; offset: number; count: number }>();
// Projecteurs DMX512 : partId → broche TX décodée + adresse et nombre de canaux.
let dmxTargets = new Map<string, { pin: string; address: number; channels: number }>();
// Buzzers : partId → broche MCU pilotant le buzzer (pour la fréquence du son).
let buzzerTargets = new Map<string, string>();
// Capteurs de pouls : broche analogique MCU + élément (BPM réglé par le curseur).
// La sortie OUT est régénérée à chaque frame en forme d'onde cardiaque (PPG).
type SimElement = NonNullable<ReturnType<Editor['elementOf']>>;
let pulseTargets: Array<{ pin: string; el: SimElement }> = [];
// Générateurs BF : broche analogique MCU + élément (les cinq réglages vivent
// dans l'élément, les boutons du dessin les font varier en simulation).
let gbfTargets: Array<{ pin: string; el: SimElement }> = [];
/**
 * TOUS les générateurs BF du schéma, câblés à une entrée analogique ou non.
 *
 * `gbfTargets` (ci-dessus) ne retient que ceux reliés à un ADC, parce que seuls
 * ceux-là ont une onde à décrire au moteur. Mais un GBF branché sur un
 * oscilloscope ou lu par le traceur n'a pas d'entrée analogique en face, et il
 * doit quand même imposer sa tension au montage : sans cette liste, l'appareil
 * n'existait pour personne et l'oscilloscope restait plat (retour Frank, .92).
 */
let gbfParts: Array<{ partId: string; el: SimElement }> = [];
/**
 * Cartes attaquées DIRECTEMENT par un générateur, et ce que leurs broches
 * supportent (cf. `gbfBoardStress`). Recensé au lancement ; l'amplitude, elle,
 * se relit à chaque image — les boutons du générateur tournent en simulation.
 */
let gbfStress: GbfBoardStress[] = [];
/** Cartes détruites par une surtension pendant ce run. */
const burnedBoards = new Set<string>();
// Capteurs PIR : broche MCU + élément. La sortie suit `el.motion` (survol souris
// / Ctrl+clic), relue à chaque frame car le survol n'émet pas d'événement.
let motionTargets: Array<{ pin: string; el: SimElement; last: boolean }> = [];
// Capteurs à effet Hall : câblage résolu au lancement + élément (position de
// l'aimant). Relus à chaque frame comme le PIR, pour deux raisons : l'aimant se
// glisse à la souris, et le RAPPEL INTERNE du µC n'existe qu'une fois le
// `pinMode(pin, INPUT_PULLUP)` exécuté — donc après le démarrage.
let hallTargets: Array<{ binding: HallBinding; el: SimElement }> = [];
/** Défaut de câblage courant de chaque capteur Hall (pour ne le dire qu'au changement). */
const hallFaults = new Map<string, string>();
// Composants de bibliothèque (.kompix) à sortie collecteur ouvert — la barrière
// optique. Même relecture par frame que le Hall : le rappel INTERNE du µC n'existe
// qu'une fois le `pinMode(pin, INPUT_PULLUP)` exécuté, donc après le démarrage.
let openDrainTargets: Array<{ binding: HallBinding; el: SimElement }> = [];
/** Défaut de câblage courant de chaque sortie collecteur ouvert de bibliothèque. */
const openDrainFaults = new Map<string, string>();
/**
 * Capteurs à alimentation minimale (LM35A : 4 V) : `ok` vaut false tant que
 * leur patte Vs n'atteint pas `volts` ; leur sortie reste alors à 0 V.
 */
let supplyChecks: Array<{ partId: string; vcc: string; gnd: string; volts: number; ok: boolean; apply: () => void }> = [];
const supplyFaults = new Map<string, string>();
let supplyLastMs = 0;
// Tension signée de la sortie des capteurs actifs (LM35) : relue par les
// multimètres / l'oscilloscope branchés dessus (meterReadings).
const sensorVoltsMap = new Map<string, number>();
const sensorVoltsAt = (id: string): number | null => sensorVoltsMap.get(id) ?? null;
// Échauffement des régulateurs : coupure thermique et alerte, relus à 5 Hz.
const thermalState = new Map<string, 'ok' | 'low' | 'hot' | 'cut'>();
let thermalLastMs = 0;
/** Défaut de montage courant de chaque composant photosensible (phototransistor, photodiode). */
const photoFaults = new Map<string, string>();
// LED RGB : partId → broches MCU des canaux R/G/B (rapport cyclique PWM).
let rgbLedTargets = new Map<string, { r: string | null; g: string | null; b: string | null }>();
// Afficheur 7 segments 1 chiffre : partId → broche MCU de chaque segment
// (rapport cyclique PWM, un segment piloté en PWM pour varier sa luminosité
// clignoterait sinon au rythme de l'échantillonnage).
let sevenSegTargets = new Map<string, Record<string, string | null>>();
// Écrans SPI : partId → appareil (rendu de l'image). OLED SSD1306 / TFT ILI9341.
let spiOledDevices = new Map<string, Ssd1306Device>();
let spiTftDevices = new Map<string, Ili9341Device>();
// Afficheurs 7 segments multi-chiffres : partId → segments mémorisés (latch) de
// chaque chiffre (le balayage n'éclaire qu'un chiffre à la fois ; on conserve la
// dernière valeur connue de chacun pour reconstituer l'affichage complet).
let sevenSegLatch = new Map<string, number[]>();
// Afficheurs 7 segments multiplexés : broches MCU (segments + communs de chiffre)
// résolues UNE FOIS au démarrage. Le latch ci-dessus est alimenté par
// `sampleSevenSegLatches()` à CHAQUE front GPIO (haute fréquence, temps simulé),
// et non plus au seul rythme du rendu — sinon on rate les chiffres brièvement
// actifs (~2 ms) et l'affichage défile chiffre par chiffre.
let sevenSegMux: SevenSegmentMuxBinding[] = [];
// Afficheur 7 segments à 1 chiffre : anti-scintillement. Un script MicroPython
// (interprété, donc lent face à l'AVR compilé) écrit ses broches de segment une
// par une ; l'écart réel entre deux écritures peut dépasser plusieurs frames de
// rendu (~16 ms), donc un simple « stable sur 2 frames » ne suffit pas. On
// republie le nouvel état seulement s'il n'a plus changé depuis un court délai
// réel (attend la fin de la rafale d'écritures avant d'afficher).
const SEVEN_SEG_SETTLE_MS = 40;
// Régime nominal d'un petit ventilateur 5 V, en tours par seconde (3000 tr/min).
// C'est la vitesse RÉELLE : l'élément se charge d'en montrer ce qu'un écran sait
// montrer (plafond anti-stroboscope, puis flou de bougé).
const FAN_NOMINAL_TURNS_PER_S = 50;
// Régime nominal d'un petit moteur à courant continu 5 V, en tours par seconde
// (6000 tr/min). Comme le ventilateur, c'est la vitesse RÉELLE : l'élément
// n'affiche que ce qu'un écran sait montrer, le reste passe en flou de bougé.
const MOTOR_NOMINAL_TURNS_PER_S = 100;
let sevenSegStable = new Map<string, { shown: number[]; pending: number[]; pendingSince: number }>();
// LED grillées pendant ce run (résistance série trop faible → sur-courant) :
// l'état est définitif jusqu'au prochain lancement (la LED est « remplacée »).
const burnedLeds = new Set<string>();
// Consommation de la carte (feuille de route n° 1) : courant fourni par la carte
// à ce qu'elle alimente, cumulé pendant une image (LED sur ses broches ou ses
// rails), puis intégré dans le temps simulé avec son propre courant.
let courantChargesA = 0;
const compteurConso = new CompteurConsommation();
/** Charge restante (Ah) de chaque batterie du schéma, depuis le lancement. */
const chargesBatteries = new Map<string, number>();
/**
 * Courant lissé de chaque batterie, pour « battery life » seulement (la
 * décharge réelle reste au courant instantané) : une LED qui s'allume ne doit
 * pas faire sauter l'autonomie affichée.
 */
const lisseursBatteries = new Map<string, LisseurCourant>();
/**
 * Batteries déjà signalées sous 15 % ce lancement-ci (Frank, todo : « alerte
 * si la charge passe en dessous de 15% »). Un `Set`, pas un booléen : le
 * message ne part qu'au FRANC franchissement du seuil, jamais à chaque frame
 * tant que la charge reste basse.
 */
const alerteesChargeBasse = new Set<string>();
/** La carte a déjà tourné sur sa batterie ce lancement-ci (refus au démarrage ou extinction). */
let carteDemarree = false;
// PCA9685 (carte 16 servos) grillés pendant ce run : surtension du bornier V+
// (> 5,5 V). Définitif jusqu'au prochain lancement (carte « remplacée »).
const burnedPcas = new Set<string>();
// Moteurs grillés pendant ce run : alimentés au-delà de 1,5 fois leur tension
// nominale. Définitif jusqu'au prochain lancement (moteur « remplacé »).
const burnedMotors = new Set<string>();
// Transistors percés pendant ce run : ils commandaient un moteur SANS diode de
// roue libre, la surtension de coupure les a traversés. Définitif de même.
const blownDrivers = new Set<string>();
// Circuits intégrés détruits pendant ce run : alimentés au-dessus du maximum de
// leur famille. Définitif jusqu'au prochain lancement (boîtier « remplacé »).
const burnedIcs = new Set<string>();
// Résistances parties en fumée pendant ce run : elles dissipaient plus que ce
// que leur boîtier encaisse. Définitif jusqu'au prochain lancement.
const burnedResistors = new Set<string>();
/**
 * Ce qu'on lit à côté d'un composant qui vient d'exploser. L'explosion dit QUI
 * est mort, l'étiquette dit POURQUOI et comment ne pas recommencer.
 */
const BURN_NOTE = {
  resistor: 'This resistor burned out: it turned more power into heat than its package can shed. Fit a higher wattage one, or raise the resistance.',
  led: 'This LED burned out: with no series resistor (or far too small a one) the current goes past what the junction can take.',
  cap: 'This capacitor broke down: the voltage across it went past its rated working voltage. Pick one rated well above the supply voltage.',
  pca: 'This board burned out: the V+ servo terminal takes 5 V, no more. Beyond 5.5 V the chip is destroyed.',
  motor: 'This motor burned out: it was fed more than 1.5 times its rated voltage. Its windings do not take that.',
  pump: 'This pump exploded: it was fed more than {0} V. Lower the supply voltage.',
  lightStrip: 'This LED strip burned out: it was fed more than {0} V. Lower the supply voltage.',
  driver: 'This transistor was destroyed: a motor is a coil, and cutting its current sends back a surge. A flyback diode across the motor absorbs it — it is not optional.',
  ic: 'This chip was destroyed: it was fed above the maximum supply voltage of its family. The family printed on the package sets that limit.',
  board: 'This board was destroyed: one of its pins was fed above {0} V. A Pico runs on 3.3 V and its GPIOs are NOT 5 V tolerant — a 5 V sensor or a generator wired straight to a pin destroys it. Use a voltage divider or a level shifter.',
  batteryShort: 'This battery was destroyed: its + is wired straight to its − (short circuit). A real one would have heated up in seconds, then caught fire or exploded.',
  boardBattery: 'This board was destroyed: {0} gave {1} V on {2}, which takes at most {3} V. A 9 V battery on VSYS/VBUS has no regulator to protect it.',
} as const;
/** Composants actuellement encadrés parce que grillés → texte de l'étiquette. */
const burnNotes = new Map<string, string>();
/**
 * Pose l'état « grillé » sur le composant ET hisse son conteneur (z=70) : sans
 * ce hissage, l'explosion « Boum » — enfermée dans le shadow DOM, donc dans le
 * contexte d'empilement de `.part` (z=3) — passait SOUS les fils (z=5).
 *
 * `why` ajoute le cadre rouge et son explication. La pose ne se fait qu'au
 * CHANGEMENT : markBurned repasse sur chaque composant à chaque frame.
 */
function markBurned(
  partId: string,
  el: Record<string, unknown>,
  on: boolean,
  why = '',
  ...args: Array<string | number>
): void {
  el.burned = on;
  editor.setBurned(partId, on);
  const note = on && why ? t(why, ...args) : '';
  if ((burnNotes.get(partId) ?? '') === note) return;
  if (note) burnNotes.set(partId, note);
  else burnNotes.delete(partId);
  editor.setFaulty(partId, !!note, note, true);
}
// Facteur de luminosité par LED (résistance trop forte → LED sombre), mémorisé
// à la dernière frame où la LED conduisait.
const ledLumFactor = new Map<string, number>();
// Dernier angle connu de chaque servo : sert à détecter s'il est EN MOUVEMENT
// (courant forfaitaire plus fort) ou à l'arrêt, d'une frame à l'autre.
const servoAnglePrecedent = new Map<string, number>();
// Charge des condensateurs : tension actuelle (V) de chaque armature chaude,
// intégrée frame par frame en TEMPS SIMULÉ (cf. stepCapacitors).
const capVolts = new Map<string, number>();
// Date (ms simulées) de la dernière intégration RC ; null = pas encore démarrée.
let capLastMs: number | null = null;
// Niveau logique rendu à chaque broche qui observe un condensateur : mémoire de
// l'hystérésis (`readDigital` ne rend un niveau que sur une SORTIE).
const capLevels = new Map<string, boolean>();
// Point de départ de l'exponentielle pour chaque broche analogique qui observe
// un condensateur : l'ADC recalcule la tension à l'instant de SA conversion à
// partir de ces valeurs (cf. capSamplerFor).
const capPinState = new Map<string, { v0: number; target: number; tau: number; t0: number; vcc: number }>();
// Échantillonneurs posés sur le moteur, par broche (pour les retirer au besoin).
const capSamplers = new Map<string, () => number>();
// Formes d'onde analogiques de la frame (charge RC, pouls), par broche. Décrites
// et non calculées, elles peuvent être confiées à un moteur qui tourne sur un
// autre fil, qui les rejoue à l'instant exact de la conversion (cf.
// flushAnalogWaves et engines/analog-waves.mts).
const analogWaves = new Map<string, AnalogWave>();
// Condensateurs claqués pendant ce run (tension de service dépassée).
const burnedCaps = new Set<string>();
let breakpoints: Breakpoint[] = []; // points d'arrêt envoyés par l'extension (ligne + règles VS Code)
// Vrai dès qu'un programme compilé/chargé a été reçu : sinon, lancer la
// simulation déclenche d'abord une compilation automatique du fichier de code.
let programLoaded = false;

/** Fait clignoter 3 fois la zone de statut à l'apparition d'un message (la zone
 *  est déjà mise en valeur — badge d'accent ; l'animation attire l'œil). */
const blinkStatus = (): void => {
  statusEl.classList.remove('status--flash');
  void statusEl.offsetWidth; // reflow : relance l'animation même si le texte est identique
  statusEl.classList.add('status--flash');
};
statusEl.addEventListener('animationend', () => statusEl.classList.remove('status--flash'));

const setStatus = (text: string): void => {
  const changed = statusEl.textContent !== text;
  statusEl.textContent = text;
  if (changed) blinkStatus();
};

/** Message de statut TEMPORAIRE (ex. « Projet sauvegardé ») : affiché 3 s puis
 *  retour au statut précédent — sauf s'il a changé entre-temps (simulation…). */
let flashTimer: ReturnType<typeof setTimeout> | undefined;
const flashStatus = (text: string): void => {
  clearTimeout(flashTimer);
  const previous = statusEl.textContent ?? '';
  statusEl.textContent = text;
  blinkStatus();
  flashTimer = setTimeout(() => {
    if (statusEl.textContent === text) statusEl.textContent = previous;
  }, 3000);
};

/**
 * Console série : le texte vit dans un tampon JavaScript (`SerialConsole`, qui
 * fait aussi la micro-émulation terminal — Backspace et `\x1b[K` du REPL
 * MicroPython) et n'est porté dans le DOM qu'UNE FOIS PAR FRAME. Le firmware
 * transmet octet par octet et `onSerial` est appelé depuis la boucle
 * d'exécution : écrire dans le DOM à chaque octet (réécriture complète du
 * `textContent` + lecture de `scrollHeight`) coûtait ~36 s pour 18 000 octets et
 * ralentissait la simulation d'autant. Voir `serialbuffer.mts`.
 */
const serialBuf = new SerialConsole();
let serialFlushQueued = false;

function flushSerial(): void {
  serialFlushQueued = false;
  serialBuf.flush(serialEl);
}

/** Compteur de sorties série : un programme qui écrit n'est pas bloqué (pièges à code). */
let serialActivity = 0;

const appendSerial = (chunk: string): void => {
  serialActivity++;
  serialBuf.write(chunk);
  if (serialFlushQueued) return;
  serialFlushQueued = true;
  requestAnimationFrame(flushSerial);
};

/** Vide la console/moniteur série. */
const clearSerial = (): void => {
  serialBuf.clear();
  flushSerial();
};

/**
 * Mode terminal (Pico MicroPython, REPL seul OU programme) : la console
 * elle-même capture le clavier et transmet chaque touche au microcontrôleur
 * octet par octet — comme le terminal d'une vraie carte, c'est le firmware qui
 * fait l'écho (aucun texte inséré localement). Ctrl-C arrête le programme et
 * rend `>>>`. La ligne d'envoi séparée n'a plus lieu d'être dans ce mode.
 * `focus` : seul le REPL lancé exprès prend la main ; un programme laisse le
 * clavier là où il était, comme le terminal d'un envoi sur la carte réelle.
 */
let replMode = false;

function setReplMode(active: boolean, focus = active): void {
  replMode = active;
  // Pico : la console est le terminal, jamais de ligne d'envoi (même à l'arrêt).
  serialInputRow.hidden = active || isPicoBoard(board);
  serialEl.classList.toggle('serial__out--repl', active);
  // contenteditable (plutôt que juste tabindex) : c'est ce qui fait émettre au
  // navigateur un vrai événement `paste` avec clipboardData rempli — sans ça,
  // Ctrl+V ne déclenche rien sur un <pre> simplement focusable.
  serialEl.contentEditable = active ? 'true' : 'false';
  if (focus) serialEl.focus();
}

/** Traduit une touche du clavier en octet(s) série (Entrée → CR, Retour → DEL, flèches ignorées). */
function replKeyToBytes(e: KeyboardEvent): string | null {
  if (e.key === 'Enter') return '\r';
  if (e.key === 'Backspace') return '\x7f';
  if (e.key === 'Tab') return '\t';
  if (e.ctrlKey && e.key.length === 1) {
    // Ctrl+V : toujours le collage natif (jamais un code de contrôle).
    // Ctrl+C avec une sélection active : copie native, pas une interruption —
    // sans texte sélectionné, on retombe sur le code de contrôle (0x03).
    if (e.key.toUpperCase() === 'V') return null;
    if (e.key.toUpperCase() === 'C' && (window.getSelection()?.toString().length ?? 0) > 0) {
      return null;
    }
    // Ctrl+lettre -> code de contrôle (Ctrl-C = 0x03, Ctrl-D = 0x04…), utile
    // pour interrompre un script ou forcer un soft-reboot depuis le REPL.
    const code = e.key.toUpperCase().charCodeAt(0) - 64;
    return code >= 0 && code < 32 ? String.fromCharCode(code) : null;
  }
  if (e.key.length === 1 && !e.altKey && !e.metaKey) return e.key;
  return null;
}

serialEl.addEventListener('keydown', (e) => {
  if (!replMode || !engine) return;
  const bytes = replKeyToBytes(e);
  if (bytes === null) return;
  e.preventDefault();
  engine.writeSerial(bytes);
});

// Verrou d'insertion : sur un contentEditable, bloquer `keydown` ne suffit pas
// à empêcher Chrome/Electron d'insérer aussi le texte nativement (l'édition
// passe par `beforeinput`, pas `keydown`) — c'est le firmware qui fait l'écho
// via `appendSerial`, donc toute insertion native produirait un texte en
// double. Le collage (`insertFromPaste`) est bloqué ici aussi : le handler
// `paste` ci-dessous gère lui-même l'envoi au firmware, `beforeinput` arrive
// avant et insérerait sinon le texte collé une seconde fois nativement.
serialEl.addEventListener('beforeinput', (e) => {
  if (!replMode) return;
  e.preventDefault();
});

// Collage (Ctrl+V ou menu contextuel) : le texte du presse-papiers part
// octet par octet, comme une frappe rapide — MicroPython l'interprète ligne
// par ligne (utile pour coller plusieurs commandes d'un coup). Un texte copié
// depuis un éditeur (VS Code…) sous Windows contient des fins de ligne CRLF
// (`\r\n`) : les traiter indépendamment (`\r` tel quel + `\n` → `\r`) envoyait
// DEUX Entrée par ligne, chacune affichant sa propre invite `>>> ` — d'où des
// lignes vides après chaque commande collée. `\r\n`/`\r`/`\n` sont donc
// d'abord normalisés en un seul `\r` par fin de ligne avant l'envoi.
serialEl.addEventListener('paste', (e) => {
  if (!replMode || !engine) return;
  e.preventDefault();
  const text = e.clipboardData?.getData('text/plain') ?? '';
  const normalized = text.replace(/\r\n|\r|\n/g, '\r');
  for (const ch of normalized) engine.writeSerial(ch);
});

// --- Fichier de code : état « aucun fichier choisi » --------------------------
// Vrai dès qu'un fichier de code est associé (bouton de la barre). Sinon il
// s'affiche en jaune sur rouge (avertissement) et clignote au lancement.
let hasCodeFile = false;

/** Fait clignoter 3 fois le bouton du fichier de code (avertissement : aucun choisi). */
function blinkCodeFileBtn(): void {
  codeFileBtn.classList.remove('toolbar__file--blink');
  void codeFileBtn.offsetWidth; // reflow : relance l'animation à chaque appel
  codeFileBtn.classList.add('toolbar__file--blink');
}
codeFileBtn.addEventListener('animationend', () => {
  codeFileBtn.classList.remove('toolbar__file--blink');
});

// --- Visibilité du moniteur série / console -----------------------------------
let serialVisible = true;

/** Affiche ou masque la section du moniteur série et mémorise le choix. */
function setSerialVisible(visible: boolean, persist = true): void {
  serialVisible = visible;
  serialEl0.hidden = !visible;
  toggleSerialBtn.classList.toggle('primary', visible);
  if (persist) saveUiState();
}

// --- Traceur de courbes (télémétrie `>nom:valeur` + sondes analogiques) -------
const plotter = new Plotter();
// Le traceur compte en temps SIMULÉ : accéléré, ses graduations disent la durée
// du montage et non celle de l'écran (Frank, 02/10). Après l'arrêt le moteur
// n'existe plus : on garde le dernier instant connu. Un moteur sans
// `simulatedMs` ne change rien (temps réel, comme avant).
{
  let dernierSimule: number | null = null;
  plotter.setClock(() => {
    const ms = engine?.simulatedMs?.();
    if (ms !== undefined) dernierSimule = ms;
    else if (engine === null && dernierSimule !== null) return dernierSimule;
    return ms ?? performance.now();
  });
}

/**
 * Nom d'une sonde interne dans le traceur : « ADC0 (GP26) ». Le CANAL du
 * convertisseur d'abord (c'est lui que nomme la documentation et le programme
 * — `machine.ADC(0)`), la broche sérigraphiée ensuite. Même forme sur toutes
 * les cartes : « ADC0 (A0) » sur Arduino. Une broche sans convertisseur garde
 * son nom tel quel.
 */
function probeLabel(board: BoardId, pin: string): string {
  const adc = mcuPinRole(board, pin).adcChannel;
  return adc === undefined ? pin : `ADC${adc} (${pin})`;
}
// Préférence utilisateur persistée : undefined = jamais touché → le panneau
// s'ouvre tout seul à la première donnée reçue ; false = fermé explicitement.
let plotterUserPref: boolean | undefined;
/** Quadrillage de la feuille affiché (bouton ▦, préférence persistée). */
let gridShown = true;
/** Explications de défaut affichées (bouton ⚠, préférence persistée). */
let faultsShown = true;
let plotterVisible = false;

/** Affiche ou masque le traceur (persist = choix explicite de l'utilisateur). */
function setPlotterVisible(visible: boolean, persist = true): void {
  plotterVisible = visible;
  plotterSection.hidden = !visible;
  togglePlotterBtn.classList.toggle('primary', visible);
  if (visible) plotter.refresh(); // le canvas était en taille nulle : redessin
  if (persist) {
    plotterUserPref = visible;
    saveUiState();
  }
}

plotter.onFirstData = () => {
  // Auto-ouverture à la première télémétrie, sauf refus explicite mémorisé.
  if (!plotterVisible && plotterUserPref !== false) setPlotterVisible(true, false);
};
plotter.onExportCsv = (csv) => {
  vscode.postMessage({ type: 'exportCsv', csv });
};
// Ligne retenue par le filtre télémétrie finalement non conforme : rendue à la
// console (ex. « > » isolé tapé au REPL).
plotter.onHoldFlush = (text) => appendSerial(text);
togglePlotterBtn.addEventListener('click', () => setPlotterVisible(!plotterVisible));
closePlotterBtn.addEventListener('click', () => setPlotterVisible(false));

/**
 * Ouvre l'onglet de l'analyseur logique et lui déclare les voies dans le même
 * geste — l'hôte lui répond avec l'état courant dès qu'il est prêt.
 * Appelée au lancement de la simulation quand au moins une pince est posée (la
 * sonde suffit, Frank v2026.9.4.90), et par le bouton qui ROUVRE un onglet
 * fermé (Frank, 26/09).
 */
function ouvrirAnalyseur(): void {
  vscode.postMessage({ type: 'openAnalyseur' });
  pousserVoiesLogiques();
}

/**
 * Onglet de l'analyseur tel que l'hôte le voit (message `analyseurOnglet`) :
 * ouvert ou non, et s'il y a de quoi le rouvrir — onglet déjà ouvert dans la
 * session, mesure au journal, capture d'un ancien projet.
 */
let ongletAnalyseur = { ouvert: false, rouvrable: false };

/**
 * Bouton de réouverture de l'analyseur : visible seulement quand l'analyseur
 * existe (au moins une pince sur le schéma), qu'il a déjà servi, et que son
 * onglet est fermé. Ouvert, il n'a rien à rouvrir ; sans pince, rien à montrer.
 */
function majBoutonAnalyseur(): void {
  openAnalyseurBtn.hidden = !(
    logicProbes.length > 0 && ongletAnalyseur.rouvrable && !ongletAnalyseur.ouvert
  );
}
openAnalyseurBtn.addEventListener('click', () => ouvrirAnalyseur());

/** Titre du panneau série : « Console » pour un Pico, « Moniteur série » sinon. */
function updateSerialTitle(): void {
  serialTitleEl.textContent =
    isPicoBoard(board) ? t('Console') : t('Serial monitor');
  replBtn.hidden = !isPicoBoard(board);
  serialInputRow.hidden = replMode || isPicoBoard(board);
}

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// --- Son des buzzers (Web Audio) ---------------------------------------------
// Un oscillateur par buzzer actif : la fréquence suit le signal qui le pilote
// (tone()/PWM mesuré en largeur d'impulsion → f = 1 / période) ; à défaut d'un
// signal mesurable (broche maintenue haute), un bip par défaut est émis.
const buzzerAudio = (() => {
  type Voice = { osc: OscillatorNode; gain: GainNode };
  let ctx: AudioContext | null = null;
  const voices = new Map<string, Voice>();
  const DEFAULT_HZ = 2000; // bip d'un buzzer « actif » sans signal toggling

  const ensureCtx = (): AudioContext | null => {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  };

  return {
    /** Réveille le contexte audio (à appeler sur un geste utilisateur : ▶). */
    resume(): void {
      ensureCtx();
    },
    /** Active/met à jour le son d'un buzzer (freqHz ≤ 0 → fréquence par défaut). */
    set(id: string, freqHz: number): void {
      const audio = ensureCtx();
      if (!audio) return;
      const hz = freqHz > 20 && freqHz < 20000 ? freqHz : DEFAULT_HZ;
      let v = voices.get(id);
      if (!v) {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = 'square';
        gain.gain.value = 0.04; // volume discret
        osc.connect(gain).connect(audio.destination);
        osc.start();
        v = { osc, gain };
        voices.set(id, v);
      }
      v.osc.frequency.setValueAtTime(hz, audio.currentTime);
    },
    /** Coupe le son d'un buzzer. */
    clear(id: string): void {
      const v = voices.get(id);
      if (!v) return;
      try {
        v.osc.stop();
        v.osc.disconnect();
        v.gain.disconnect();
      } catch {
        // déjà arrêté
      }
      voices.delete(id);
    },
    /** Coupe tous les buzzers (arrêt / réinitialisation de la simulation). */
    stopAll(): void {
      for (const id of [...voices.keys()]) this.clear(id);
    },
  };
})();

// --- Rafraîchissement visuel (limité à une fois par frame) -------------------
let refreshQueued = false;

function queueRefresh(): void {
  // Pendant la simulation, `renderTick` redessine DÉJÀ à chaque frame : planifier
  // un second rAF faisait tourner refreshVisuals deux fois par image (netlists,
  // styles, halos… recalculés pour rien). Hors simulation, la file reste utile
  // (police LED chargée, changement de schéma).
  if (renderRaf) return;
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    refreshVisuals();
  });
}

/**
 * Échantillonne le latch des afficheurs 7 segments MULTIPLEXÉS. Appelée à CHAQUE
 * front GPIO (via engine.onUpdate, non coalescé) — donc en temps simulé, bien
 * plus souvent que le rendu (~16 ms). Chaque chiffre n'est éclairé que ~2 ms par
 * le balayage : à la seule cadence du rAF on en ratait la plupart (affichage qui
 * défile chiffre par chiffre). Ici on lit directement les broches MCU
 * pré-résolues (pas de buildNets), on repère le chiffre actif et on mémorise ses
 * segments ; le rendu lit ensuite ce latch complet. Coût : quelques lectures de
 * broches par binding, négligeable devant un rebâtissage de nets.
 */
function sampleSevenSegLatches(): void {
  if (!engine || sevenSegMux.length === 0) return;
  // Moteur déporté : le latch a DÉJÀ été relevé front par front dans le worker,
  // on ne fait que recopier ce qu'il publie. Échantillonner ici serait à la fois
  // faux (4 ms entre deux instantanés) et deux fois payé.
  if (engine.readSevenSegLatch) {
    for (const b of sevenSegMux) {
      const latch = engine.readSevenSegLatch(b.partId);
      if (latch.length === b.digits * 8) sevenSegLatch.set(b.partId, latch);
    }
    return;
  }
  sampleSevenSeg(sevenSegMux, sevenSegLatch, (pin) => engine!.readDigital(pin));
}

// --- Comportements embarqués (behavior.mjs) ------------------------------------
// Cache des modules behavior compilés et index des approbations pour les comportements
// distants (accepté = pas de confirmation demandée à chaque session pour ce hash).
const behaviorModules = new Map<string, unknown>(); // componentType -> module
const behaviorApprovals = new Map<string, boolean>(); // 'componentType@hash' -> true
const pendingBehaviors = new Map<string, { componentType: string; script: string; origin?: string; label?: string }>();
// Éléments custom-part pour lesquels on doit appeler tickBehavior() à chaque frame.
const elementsWithBehavior = new Set<any>();

/**
 * Injecte et exécute un script behavior.mjs dans le contexte de la webview.
 * Le script est exécuté avec le nonce CSP pour contourner la restriction script-src.
 */
function injectBehaviorScript(componentType: string, script: string): void {
  try {
    const nonce = window.KABLIX_NONCE;
    if (!nonce) {
      console.warn(`Behavior injection : nonce CSP manquant`);
      return;
    }
    const scriptEl = document.createElement('script');
    scriptEl.nonce = nonce;
    // type="module" obligatoire : behavior.mjs exporte ses fonctions, et
    // « export » est une erreur de syntaxe dans un script classique.
    scriptEl.type = 'module';
    scriptEl.textContent = wrapBehaviorModule(componentType, script);
    document.head.appendChild(scriptEl);
    // Un module s'exécute en DIFFÉRÉ : ses fonctions n'existent pas encore ici.
    // C'est getBehaviorModule() qui les récupérera, à la frame où elles arrivent.
  } catch (err) {
    console.error(`Erreur injection behavior ${componentType}:`, err);
  }
}

/**
 * Module de comportement d'un type de composant, ou undefined tant qu'il n'a pas
 * fini de s'exécuter. Relu à chaque frame par refreshVisuals : le branchement se
 * fait donc de lui-même dès que le module est prêt.
 */
function getBehaviorModule(componentType: string): unknown {
  const known = behaviorModules.get(componentType);
  if (known) return known;
  const registry = (window as unknown as Record<string, Record<string, { tick?: unknown }>>)[BEHAVIOR_REGISTRY];
  const module = registry?.[componentType];
  if (module && typeof module.tick === 'function') {
    behaviorModules.set(componentType, module);
    return module;
  }
  return undefined;
}

// --- Boucle de rendu continue (découplée du moteur) pendant toute la simulation.
// Nécessaire car une mise à jour PONCTUELLE du calque transformé du canvas (LCD
// écrit une fois puis inactif) n'est pas toujours repeinte par le navigateur : la
// repeinture ne « prend » que sous flux d'invalidations continu. Un composant qui
// bouge sans cesse (7 segments multiplexé) suffisait à faire réapparaître le LCD ;
// on garantit ce flux nous-mêmes en redessinant à chaque frame tant que le moteur
// tourne. Léger (refreshVisuals ~1 ms) et le moteur cède la main (setTimeout).
// Tick des comportements embarqués (.kompix), en fin de frame : l'état électrique
// est à jour. Ce code vient éventuellement d'un composant téléchargé : s'il lève,
// il ne doit pas emporter la boucle de rendu avec lui.
function tickBehaviors(): void {
  for (const el of elementsWithBehavior) {
    try {
      el.tickBehavior?.();
    } catch (err) {
      console.error('behavior tick', err);
    }
  }
}

let renderRaf = 0;
function renderTick(): void {
  if (!engine) {
    renderRaf = 0;
    return;
  }
  avancerEnvironnement(); // avant tout : les capteurs se lisent à leur valeur du moment
  if (!grandeursSection.hidden) panneauGrandeurs.rafraichir();
  updatePulses();
  updateGbfs();
  updateMotion();
  updateHall();
  updateOpenDrain();
  updateSupplyChecks();
  updateRegulatorThermal();
  updateSupplyAdc();
  refreshVisuals();
  flushAnalogWaves(); // après stepCapacitors (dans refreshVisuals) : la liste est complète
  tickBehaviors();
  updateSpeedBadge();
  updateSimGauge();
  renderRaf = requestAnimationFrame(renderTick);
}

// Vitesse réelle de la simulation = temps SIMULÉ écoulé ÷ temps réel écoulé, sur
// une fenêtre glissante d'une seconde. 1 = la carte est à l'heure. En dessous, le
// programme s'exécute au ralenti — la page n'arrive plus à suivre (schéma lourd,
// rendu coûteux, machine chargée) et c'est visible à l'œil. Sans ce repère, un
// « c'est très lent » ne se distingue pas d'un programme réellement lent.
const SPEED_WINDOW_MS = 1000;
const SPEED_WARN = 0.8; // en dessous : on affiche le badge
let speedWallStart = 0;
let speedSimStart = 0;
// Répartition du temps réel sur la fenêtre de mesure : sans elle, « ça rame » ne
// distingue pas un moteur trop lent d'un rendu trop lourd — et on optimise à
// l'aveugle. `refreshAccum` est le temps DANS refreshVisuals, `busyMs` celui dans
// la boucle du moteur ; le reste de la seconde est pris par le navigateur
// lui-même (style, mise en page, peinture) ou par une autre tâche de la page.
let refreshAccum = 0;
let refreshCount = 0;
let speedBusyStart = 0;
// Le démarrage est LENT par nature — compilation JIT du moteur, premier rendu
// complet, chargement de la police des afficheurs — et faisait clignoter le badge
// une seconde à chaque lancement, sur des schémas qui tiennent ensuite le temps
// réel sans effort. Un ralenti passager n'intéresse personne : on ignore la
// première fenêtre puis on exige deux fenêtres lentes d'affilée. Le badge met donc
// ~3 s à apparaître, mais quand il apparaît, il dit vrai.
const SPEED_WARMUP_WINDOWS = 1;
const SPEED_SLOW_STREAK = 2;
let speedWindows = 0;
let speedSlowStreak = 0;
// Le DÉMARRAGE n'est pas un ralenti. Le firmware MicroPython met plusieurs
// secondes à booter, puis le script est injecté par le raw REPL — sous tempête
// d'interruptions USB, le temps simulé n'avance qu'à 0,15-0,3 du temps réel, et
// bien moins encore sur un script à grosses bibliothèques (ili9341 : 7 s de
// démarrage) ou sur une machine chargée. Mesurée depuis le clic ▶, la vitesse
// s'effondrait donc mécaniquement et le badge accusait la simulation d'un
// ralenti qui n'existait pas (retour Frank : « us sensor 0,01 · ili9341 0,01 »
// alors que les deux tournent ensuite à 1,00). La mesure ne s'arme qu'au signal
// `onRunning` : quand le script de l'élève commence vraiment.
let speedArmed = true;
function resetSpeedBadge(): void {
  speedWallStart = 0;
  speedWindows = 0;
  speedSlowStreak = 0;
  simSpeedEl.hidden = true;
}
/** Le script tourne (ou la carte n'a pas de phase de démarrage) : on mesure. */
function armSpeedBadge(): void {
  if (speedArmed) return;
  speedArmed = true;
  resetSpeedBadge();
}
function updateSpeedBadge(): void {
  if (!speedArmed) return;
  if (!engine?.simulatedMs || engine.paused) {
    // En pause, le temps simulé ne bouge plus : la mesure repartira à la reprise.
    speedWallStart = 0;
    return;
  }
  const now = engine.wallClockMs?.() || performance.now();
  if (!speedWallStart) {
    speedWallStart = now;
    speedSimStart = engine.simulatedMs();
    speedBusyStart = engine.busyMs?.() ?? 0;
    refreshAccum = 0;
    refreshCount = 0;
    return;
  }
  const wall = now - speedWallStart;
  if (wall < SPEED_WINDOW_MS) return;
  const ratio = (engine.simulatedMs() - speedSimStart) / wall;
  const busy = (engine.busyMs?.() ?? 0) - speedBusyStart;
  const render = refreshAccum;
  const fps = refreshCount / (wall / 1000);
  speedWallStart = now;
  speedSimStart = engine.simulatedMs();
  speedBusyStart = engine.busyMs?.() ?? 0;
  refreshAccum = 0;
  refreshCount = 0;
  // Le ralenti VOLONTAIRE (menu 🐢) n'est pas un défaut : on compare au réglage.
  // L'ACCÉLÉRÉ (🐆 200 %, 🦅 500 %) est un souhait, pas un dû : aucun moteur ne
  // dépasse le temps réel sur un sketch chargé, et un badge « ralentie » allumé
  // en permanence dès qu'on demande 500 % ne dirait rien de l'état du schéma.
  // Le badge reste donc la sentinelle du TEMPS RÉEL : plafonné à 1×.
  const wanted = Math.min(vitesseChoisie(), 1);
  // Une horloge de moteur cassée rend NaN (ou l'infini), et `NaN < seuil` est
  // FAUX : le badge se taisait alors sur les cartes les plus lentes — exactement
  // celles qu'il devait dénoncer. C'est ce qui est arrivé au Pico 2 jusqu'à la
  // v2026.8.102.15 (`simulatedMs()` lisait un cœur inexistant). Une vitesse
  // qu'on n'arrive pas à mesurer compte donc comme un ralenti, et le badge le
  // dit en toutes lettres au lieu d'afficher « NaN× ».
  const mesurable = Number.isFinite(ratio);
  const slow = !mesurable || ratio < SPEED_WARN * wanted;
  speedWindows++;
  // Les fenêtres d'échauffement sont mesurées mais ne comptent PAS dans la série :
  // sinon un démarrage lent de deux secondes suffirait encore à faire clignoter le
  // badge. Une seule fenêtre rapide, elle, l'éteint aussitôt.
  if (speedWindows > SPEED_WARMUP_WINDOWS) speedSlowStreak = slow ? speedSlowStreak + 1 : 0;
  const afficher = slow && speedSlowStreak >= SPEED_SLOW_STREAK;
  simSpeedEl.hidden = !afficher;
  if (afficher) {
    const pc = (ms: number): string => Math.round((ms / wall) * 100).toString();
    simSpeedEl.textContent = mesurable
      ? t('Slowed down: {0}× real time', ratio.toFixed(2).replace('.', ','))
      : t('Simulation speed cannot be measured (engine clock)');
    // Deux ralentis très différents, et l'un ne se corrige pas. Quand le moteur
    // occupe presque toute la seconde, la page n'y est pour rien : l'interpréteur
    // ARM plafonne (mesuré : 0,29× sur l'horloge multiplexée, 0,07× sur l'écran
    // ILI9341, moteur à 100 % dans les deux cas) et c'est le programme qui ne
    // laisse jamais dormir le cœur. Accuser « la page » envoyait chercher un
    // défaut de rendu qui n'existe pas.
    const satureMoteur = busy > wall * 0.8;
    simSpeedEl.title =
      `${satureMoteur
        ? t('The emulated processor is at its limit: this program computes without ever pausing.')
        : t('The page cannot keep up with the simulation.')}\n` +
      `${t('Engine')} ${pc(busy)} % · ${t('Rendering')} ${pc(render)} % · ` +
      `${t('Browser')} ${pc(Math.max(0, wall - busy - render))} % · ${Math.round(fps)} fps`;
  }
}

// --- Compteurs du canvas : temps écoulé et vitesse réelle ---------------------
// Deux repères que Frank veut voir EN PERMANENCE pendant la simulation, là où le
// regard est (haut-droite du canvas), et non dans la barre de titre : le temps
// SIMULÉ écoulé — celui de la carte, à comparer à sa montre — et le rapport de ce
// temps au temps réel, en pourcentage. 100 % = la carte est à l'heure.
//
// Le badge « ralentie » de la barre de titre garde son rôle d'alerte (il ne sort
// qu'en cas de retard confirmé, avec son diagnostic) ; ces compteurs, eux, ne
// jugent rien : ils affichent.
const GAUGE_WINDOW_MS = 500; // fenêtre du pourcentage : assez court pour suivre
let gaugeWallStart = 0;
let gaugeSimStart = 0;
let gaugeRate = -1; // < 0 : pas encore mesuré (affiche « — »)

/** Remet les compteurs à zéro et les masque (arrêt de la simulation). */
function resetSimGauge(visible: boolean): void {
  gaugeWallStart = 0;
  gaugeRate = -1;
  simElapsedEl.textContent = '00:00:000';
  simRateEl.textContent = '—';
  simGaugeEl.hidden = !visible;
}

/** mm:ss:mmm — les minutes débordent au-delà de 60 (99:59:999 puis 100:…). */
function formatElapsed(ms: number): string {
  // Horloge de moteur cassée : mieux vaut des tirets qu'un « NaN:NaN:NaN », qui
  // ne dit ni l'heure ni la panne (Pico 2 avant la v2026.8.102.15).
  if (!Number.isFinite(ms)) return '--:--:---';
  const total = Math.max(0, Math.floor(ms));
  const min = Math.floor(total / 60000);
  const sec = Math.floor((total % 60000) / 1000);
  const mil = total % 1000;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(mil).padStart(3, '0')}`;
}

function updateSimGauge(): void {
  if (!engine?.simulatedMs) return;
  const sim = engine.simulatedMs();
  simElapsedEl.textContent = formatElapsed(sim);
  // Le DÉMARRAGE ne se chiffre pas non plus ici. Le firmware MicroPython boote
  // puis reçoit le script par le REPL : le temps simulé n'avance qu'à un dixième
  // du temps réel pendant plusieurs secondes (7 s sur ili9341), et le compteur
  // affichait « 8 % » d'un programme qui n'avait pas encore commencé. Même
  // désarmement que le badge : la jauge attend `onRunning` et reste sur « — ».
  if (!speedArmed) {
    gaugeWallStart = 0;
    return;
  }
  // En pause, le temps simulé est figé : le pourcentage n'a plus de sens et la
  // fenêtre repart de zéro à la reprise (sinon la pause se lirait « 0 % »).
  if (engine.paused) {
    gaugeWallStart = 0;
    return;
  }
  // Le temps simulé vient du worker : on le date avec l'horloge du worker.
  // Mesurée contre celle de la page, la fenêtre ne correspondait pas à l'écart
  // de temps simulé qu'on lui rapportait, et le pourcentage sautait de 0 à
  // 200 % dès que les instantanés arrivaient irrégulièrement (Pico 2, qui
  // enchaîne les tranches sans laisser respirer son timer de publication).
  const now = engine.wallClockMs?.() || performance.now();
  if (!gaugeWallStart) {
    gaugeWallStart = now;
    gaugeSimStart = sim;
    return;
  }
  const wall = now - gaugeWallStart;
  if (wall < GAUGE_WINDOW_MS) return;
  gaugeRate = (sim - gaugeSimStart) / wall;
  gaugeWallStart = now;
  gaugeSimStart = sim;
  // Même garde que le badge : une vitesse non mesurable s'affiche « ? », jamais
  // « NaN % » — et le badge, lui, sort pour dire qu'il y a un problème.
  simRateEl.textContent = Number.isFinite(gaugeRate) ? `${Math.round(gaugeRate * 100)} %` : '?';
}

/**
 * Capteurs à effet Hall : sortie à DRAIN OUVERT, donc actif-bas. Au repos elle
 * est tenue en haut par un rappel — la résistance câblée vers VCC, ou le rappel
 * interne du µC ; l'aimant approché la tire à la masse. Sans rappel, elle ne
 * monte jamais : le capteur paraît « toujours détecter ». C'est l'erreur de
 * câblage classique, on la nomme au lieu de laisser deviner.
 */
function updateHall(): void {
  if (!engine || hallTargets.length === 0) return;
  for (const { binding, el } of hallTargets) {
    const pin = binding.mcuPin;
    // Rappel interne : armé par le programme (pinMode(INPUT_PULLUP) côté Arduino,
    // Pin.PULL_UP côté MicroPython) — donc à relire, pas à figer au lancement.
    const internal = pin ? (engine.readPinDrive?.(pin) ?? 'hiz') === 'pullup' : false;
    const external = binding.pullupOhms !== null && binding.pullupOhms > 0;
    let fault = '';
    if (!binding.powered) fault = 'unpowered';
    else if (binding.pullupOhms === 0) fault = 'shorted';
    else if (!external && !internal) fault = 'no-pullup';
    // En défaut la sortie reste basse (le capteur ne tient rien en haut).
    if (pin) engine.setInput(pin, fault ? false : !el.near);
    reportHallFault(binding.partId, fault);
  }
}

/** Cadre rouge + explication du défaut de câblage d'un capteur Hall (au changement). */
function reportHallFault(partId: string, fault: string): void {
  if ((hallFaults.get(partId) ?? '') === fault) return;
  hallFaults.set(partId, fault);
  if (!fault) {
    editor.setFaulty(partId, false);
    return;
  }
  const say = (msg: string, note: string): void => {
    signalerMessage(`${t(msg)} (${partId})`);
    editor.setFaulty(partId, true, t(note));
  };
  if (fault === 'unpowered') {
    say(
      'Hall sensor is not powered',
      'This sensor is not powered: V+ must reach a supply rail (5 V / 3V3 / V+ of a supply) and GND a ground.'
    );
  } else if (fault === 'shorted') {
    say(
      'Hall sensor output is shorted to the supply',
      'The output is wired straight to the supply rail: when the sensor switches it would short the supply. Put a pull-up resistor (10 kΩ) in between.'
    );
  } else {
    say(
      'The Hall sensor output needs a pull-up',
      'The output is open drain: it can only pull down to ground, never up. Add a pull-up resistor to VCC, or turn on the internal pull-up of the board pin (INPUT_PULLUP / Pin.PULL_UP).'
    );
  }
}

/**
 * Sorties à collecteur ouvert des composants de bibliothèque (barrière optique).
 * Le transistor de sortie ne sait que TIRER À LA MASSE : sans rappel au plus, la
 * sortie ne monte jamais et le montage paraît bloqué à 0.
 *
 * Barrière optique : l'obstacle baissé laisse passer la lumière, le transistor
 * conduit, OUT = 0. Obstacle levé, plus de lumière, le transistor se bloque et
 * c'est le rappel qui remonte la sortie : OUT = 1. `el.switchOn` = obstacle levé.
 */
function updateOpenDrain(): void {
  if (!engine || openDrainTargets.length === 0) return;
  for (const { binding, el } of openDrainTargets) {
    const pin = binding.mcuPin;
    const internal = pin ? (engine.readPinDrive?.(pin) ?? 'hiz') === 'pullup' : false;
    const external = binding.pullupOhms !== null && binding.pullupOhms > 0;
    let fault = '';
    if (!binding.powered) fault = 'unpowered';
    else if (binding.pullupOhms === 0) fault = 'shorted';
    else if (!external && !internal) fault = 'no-pullup';
    // Sans rappel la sortie ne peut pas monter : elle reste basse quoi qu'il arrive.
    // Sans alimentation l'émetteur n'éclaire plus, le transistor est bloqué —
    // mais rien ne le remonte non plus tant que le défaut est là.
    if (pin) engine.setInput(pin, fault ? false : Boolean(el.switchOn));
    reportOpenDrainFault(binding.partId, fault);
  }
}

/**
 * Alimentation des capteurs à tension minimale. La tension lue tient compte des
 * diodes et résistances de passage (partSupplyVolts). Relue 5 fois par seconde
 * seulement : le résultat ne change qu'avec le câblage ou une alim réglée.
 */
function updateSupplyChecks(): void {
  if (!engine || supplyChecks.length === 0) return;
  const now = performance.now();
  if (now - supplyLastMs < 200) return;
  supplyLastMs = now;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  for (const chk of supplyChecks) {
    const v = partSupplyVolts(editor.diagram, chk.partId, chk.vcc, chk.gnd, vcc, psuLiveVolts, liveVariableOhms);
    const ok = v !== null && v >= chk.volts - 1e-6;
    const fault = ok ? '' : v === null ? 'unpowered' : 'low';
    if (ok !== chk.ok) {
      chk.ok = ok;
      chk.apply();
    }
    if ((supplyFaults.get(chk.partId) ?? '') === fault) continue;
    supplyFaults.set(chk.partId, fault);
    if (!fault) {
      editor.setFaulty(chk.partId, false);
      continue;
    }
    const volts = v === null ? 0 : Math.round(v * 100) / 100;
    const msg = fault === 'unpowered'
      ? t('This part is not powered')
      : t('Supply too low: {0} V, {1} V minimum', String(volts), String(chk.volts));
    signalerMessage(`${msg} (${chk.partId})`);
    editor.setFaulty(
      chk.partId,
      true,
      fault === 'unpowered'
        ? t('This part is not powered: its supply pin must reach a supply rail and its GND a ground.')
        : t('The supply is below the {0} V the chip needs, so its output stays at 0 V. Raise the supply (on a Pico use VSYS, not 3V3).', String(chk.volts))
    );
  }
}

/**
 * Tension d'une alimentation ou d'un régulateur sur une entrée ADC (la sortie
 * d'un 78xx sur A0, ou sur GP27 par un pont diviseur). Relue 5 fois par seconde :
 * suit le bouton d'une alim, la coupure thermique, un courant qui s'effondre.
 * Une broche n'est reposée qu'au changement ; une broche qui n'est plus alimentée
 * revient à 0.
 */
const supplyAdcLast = new Map<string, number>();
let supplyAdcMs = 0;
function updateSupplyAdc(): void {
  if (!engine) return;
  const now = performance.now();
  if (now - supplyAdcMs < 200) return;
  supplyAdcMs = now;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  const levels = psuAdcLevels(editor.diagram, vcc, psuLiveVolts, liveVariableOhms);
  const vues = new Set<string>();
  for (const { mcuPin, level } of levels) {
    vues.add(mcuPin);
    if (supplyAdcLast.get(mcuPin) === level) continue;
    supplyAdcLast.set(mcuPin, level);
    engine.setAnalog(mcuPin, level);
  }
  for (const pin of [...supplyAdcLast.keys()]) {
    if (vues.has(pin)) continue;
    supplyAdcLast.delete(pin);
    engine.setAnalog(pin, 0);
  }
}

/**
 * Échauffement des régulateurs linéaires : avertit quand la jonction dépasse la
 * température conseillée, et signale la coupure de la protection thermique (la
 * sortie tombe alors à 0 V, voir psuOutVolts). Relu 5 fois par seconde.
 */
function updateRegulatorThermal(): void {
  const now = performance.now();
  if (now - thermalLastMs < 200) return;
  thermalLastMs = now;
  for (const part of editor.diagram.parts) {
    if (!partDef(part.type).custom?.regulator?.thermal) continue;
    const th = regulatorThermal(editor.diagram, part, psuLiveVolts, liveVariableOhms);
    const etat = !th ? 'ok' : th.cut ? 'cut' : th.hot ? 'hot' : th.low ? 'low' : 'ok';
    if ((thermalState.get(part.id) ?? 'ok') === etat) continue;
    thermalState.set(part.id, etat);
    if (etat === 'ok') {
      editor.setFaulty(part.id, false);
      continue;
    }
    const watts = Math.round((th?.watts ?? 0) * 10) / 10;
    const tj = Math.round(th?.tj ?? 0);
    if (etat === 'low' && th) {
      const vin = Math.round(th.vin * 100) / 100;
      const need = Math.round((th.vset + th.dropout) * 100) / 100;
      signalerMessage(`${t('Input too low: {0} V, {1} V needed to regulate', String(vin), String(need))} (${part.id})`);
      editor.setFaulty(
        part.id,
        true,
        t('The regulator needs its input at least {0} V above its output setting. Below that the output drops with the input. Raise the input voltage or lower the Voltage property.', String(th.dropout))
      );
    } else if (etat === 'cut') {
      signalerMessage(`${t('Thermal shutdown: {0} W dissipated, junction at {1} °C', String(watts), String(tj))} (${part.id})`);
      editor.setFaulty(
        part.id,
        true,
        t('The regulator dissipates (Vin − Vout) × I as heat and its protection cut the output. Lower the input voltage or the current, or add a heatsink (Heatsink property).')
      );
    } else {
      signalerMessage(`${t('Regulator too hot: {0} W dissipated, junction at {1} °C', String(watts), String(tj))} (${part.id})`);
      editor.setFaulty(
        part.id,
        true,
        t('The regulator dissipates (Vin − Vout) × I as heat. Lower the input voltage or the current, or add a heatsink (Heatsink property).')
      );
    }
  }
}

/** Cadre rouge + explication du défaut de câblage d'une sortie collecteur ouvert. */
function reportOpenDrainFault(partId: string, fault: string): void {
  if ((openDrainFaults.get(partId) ?? '') === fault) return;
  openDrainFaults.set(partId, fault);
  if (!fault) {
    editor.setFaulty(partId, false);
    return;
  }
  const say = (msg: string, note: string): void => {
    signalerMessage(`${t(msg)} (${partId})`);
    editor.setFaulty(partId, true, t(note));
  };
  if (fault === 'unpowered') {
    say(
      'This part is not powered',
      'This part is not powered: V+ must reach a supply rail (5 V / 3V3 / V+ of a supply) and GND a ground.'
    );
  } else if (fault === 'shorted') {
    say(
      'The output is shorted to the supply',
      'The output is wired straight to the supply rail: when the part switches it would short the supply. Put a pull-up resistor (10 kΩ) in between.'
    );
  } else {
    say(
      'This output needs a pull-up',
      'The output is open collector: it can only pull down to ground, never up. Add a pull-up resistor to VCC, or turn on the internal pull-up of the board pin (INPUT_PULLUP / Pin.PULL_UP).'
    );
  }
}

/** Met à jour la sortie des capteurs PIR selon le survol souris (au changement). */
function updateMotion(): void {
  if (!engine || motionTargets.length === 0) return;
  for (const target of motionTargets) {
    const now = Boolean(target.el.motion);
    if (now !== target.last) {
      engine.setInput(target.pin, now);
      target.last = now;
    }
  }
}

/**
 * Met à jour la sortie analogique de chaque capteur de pouls selon son BPM.
 *
 * La valeur posée ici est celle de la FRAME : elle alimente les sondes du traceur
 * (qui écoutent `setAnalog`) et sert de repli. Le battement lui-même est décrit à
 * `flushAnalogWaves`, qui le confie au moteur — lequel le rejoue à l'instant exact
 * de la conversion, sinon un sketch qui échantillonne à 5 ms verrait la courbe en
 * escalier de 16 ms.
 */
function updatePulses(): void {
  if (!engine || pulseTargets.length === 0) return;
  const now = performance.now();
  for (const { pin, el } of pulseTargets) {
    const wave: AnalogWave = { kind: 'pulse', pin, bpm: Number(el.bpm ?? 72) };
    analogWaves.set(pin, wave);
    engine.setAnalog(pin, evalAnalogWave(wave, engine.simulatedMs?.() ?? now, now));
  }
}

/**
 * Au-delà de cette fréquence (Hz), le traceur n'est plus échantillonné.
 *
 * Une image dure ~16 ms : à 10 Hz on tient encore six points par période, assez
 * pour reconnaître la courbe. Plus haut, les points tomberaient au hasard dans
 * la période et le tracé serait un bruit trompeur.
 */
const GBF_FREQ_TRACABLE = 10;

/**
 * Tension instantanée à la sortie d'un générateur BF, en volts.
 *
 * C'est ce que le MONTAGE voit : l'oscilloscope, le voltmètre, le traceur. Rien
 * à voir avec `updateGbfs`, qui décrit l'onde au moteur pour la conversion ADC
 * et rend une fraction de VREF écrêtée entre 0 et 1 — un GBF réglé à ±5 V sort
 * bel et bien du négatif, et l'oscilloscope doit le tracer.
 *
 * L'heure lue est celle du PROGRAMME (`simulatedMs`) : quand la simulation
 * ralentit, le signal ralentit avec elle, sinon la courbe sauterait.
 */
function gbfVoltsAt(partId: string): number | null {
  const cible = gbfParts.find((g) => g.partId === partId);
  if (!cible) return null;
  const el = cible.el;
  const forme = String(el.forme ?? 'sinus');
  const freq = Math.max(1, Math.min(1_000_000, Number(el.freq ?? 1000)));
  const amplitude = Number(el.amplitude ?? 5);
  const offset = Number(el.offset ?? 0);
  const duty = Number(el.duty ?? 50);
  if (!Number.isFinite(amplitude) || !Number.isFinite(offset)) return null;
  const now = performance.now();
  const t = engine?.simulatedMs?.() ?? now;
  return gbfVoltsInstant({ forme, freq, amplitude, offset, duty }, t);
}

/** Réglages d'un générateur BF, lus une fois puis rejoués à plusieurs instants. */
interface GbfReglages {
  forme: string;
  freq: number;
  amplitude: number;
  offset: number;
  duty: number;
}

/** Réglages COURANTS du dessin d'un générateur, ou `null` s'il n'est pas posé. */
function gbfReglages(partId: string): GbfReglages | null {
  const cible = gbfParts.find((g) => g.partId === partId);
  if (!cible) return null;
  const el = cible.el;
  const amplitude = Number(el.amplitude ?? 5);
  const offset = Number(el.offset ?? 0);
  if (!Number.isFinite(amplitude) || !Number.isFinite(offset)) return null;
  return {
    forme: String(el.forme ?? 'sinus'),
    freq: Math.max(1, Math.min(1_000_000, Number(el.freq ?? 1000))),
    amplitude,
    offset,
    duty: Number(el.duty ?? 50),
  };
}

/** Tension du générateur à un instant PRÉCIS (ms simulées), en volts. */
function gbfVoltsInstant(r: GbfReglages, tMs: number): number {
  const periodMs = 1000 / r.freq;
  const phase = (((tMs % periodMs) + periodMs) % periodMs) / periodMs;
  const norme = gbfWaveform(
    r.forme === 'triangle' || r.forme === 'carre' ? r.forme : 'sinus',
    phase,
    Math.max(0, Math.min(1, r.duty / 100)),
  );
  // `amplitude` est crête-à-crête (sens français) : la moitié de chaque côté du
  // décalage. 5 V d'amplitude sans décalage, c'est −2,5 V à +2,5 V.
  return r.offset + (r.amplitude / 2) * norme;
}

/**
 * Nombre de points rééchantillonnés par image pour un oscilloscope branché sur
 * un générateur BF. L'écran fait 199 colonnes : au-delà de quelques points par
 * colonne, on paierait des tracés que personne ne voit. Le plafond tient deux
 * images dans le tampon de l'appareil (4096 points).
 */
const GBF_POINTS_PAR_IMAGE = 1200;

/**
 * Salve de points d'un oscilloscope branché sur la sortie d'un générateur BF,
 * à plat ([ms, volts, ms, volts…]), depuis le dernier point tracé jusqu'à
 * maintenant.
 *
 * L'intervalle couvert est plafonné à DEUX largeurs d'écran : au-delà, les
 * points sortiraient par le bord gauche sans avoir jamais été affichés, et la
 * recherche du déclenchement n'a besoin que d'un écran de recul. Une image dure
 * ~16 ms, un écran vaut souvent moins — c'est le cas courant, pas l'exception.
 *
 * `charge` rattrape la chute due au montage : l'oscilloscope ne lit pas la
 * tension à vide du générateur s'il est branché derrière une résistance. Le
 * rapport est mesuré sur la lecture RÉELLE de l'image (`lu`), et seulement
 * quand la tension du générateur est assez loin de zéro — sinon on diviserait
 * par presque rien et le gain partirait en vrille au passage par zéro.
 */
function salveGbf(
  scopeId: string,
  gbfId: string,
  maintenant: number,
  el: SimElement,
  lu: number | null,
  bride: boolean,
): number[] | null {
  const r = gbfReglages(gbfId);
  if (!r) return null;
  const secDiv = Number((el as unknown as { secondsDiv?: number }).secondsDiv ?? 0.001);
  const ecranMs = Math.max(0.01, (Number.isFinite(secDiv) ? secDiv : 0.001) * 10 * 1000);
  const aVide = gbfVoltsInstant(r, maintenant);
  let charge = scopeGbfCharge.get(scopeId) ?? 1;
  // La lecture ne mesure la chute du montage que si elle n'est pas ELLE-MÊME
  // écrêtée. Une entrée analogique ne lit ni le négatif ni au-dessus de sa
  // référence : sur un signal à cheval sur zéro, `lu` vaut 0 la moitié du
  // temps, et `0 / aVide` ramenait TOUTE la salve à zéro — écran plat. On
  // n'apprend donc rien d'une lecture collée à une borne, on garde le rapport
  // précédent.
  const vref = isPicoBoard(board) ? 3.3 : 5;
  const ecrete = lu !== null && (lu <= 0.001 || lu >= vref - 0.001);
  if (lu !== null && Number.isFinite(lu) && !ecrete && Math.abs(aVide) > 0.2) {
    charge = lu / aVide;
    scopeGbfCharge.set(scopeId, charge);
  }
  const precedent = scopeGbfDernier.get(scopeId);
  const debut = Math.max(
    maintenant - 2 * ecranMs,
    precedent !== undefined && precedent < maintenant ? precedent : maintenant - ecranMs,
  );
  const duree = maintenant - debut;
  if (!(duree > 0)) return null;
  const n = GBF_POINTS_PAR_IMAGE;
  const salve: number[] = [];
  // ÉCRÊTAGE (demande de Frank, 17/09 : « l'affichage de l'oscillo doit aussi
  // être écrêté »). Il ne vient pas de l'appareil de mesure — un oscilloscope
  // voit le négatif — mais de la CARTE branchée sur le même nœud : ses diodes
  // de protection ramènent l'entrée entre la masse et sa référence. Le sommet
  // du sinus est alors rogné à plat, exactement ce que montre un vrai montage.
  // Générateur seul sur l'écran : aucune bride, la courbe passe sous zéro.
  const bas = 0;
  const haut = vref;
  for (let i = 1; i <= n; i++) {
    const t = debut + (duree * i) / n;
    const v = gbfVoltsInstant(r, t) * charge;
    salve.push(t, bride ? Math.max(bas, Math.min(haut, v)) : v);
  }
  scopeGbfDernier.set(scopeId, maintenant);
  return salve;
}

/**
 * Décrit au moteur le signal de chaque générateur BF câblé sur une entrée
 * analogique, d'après les réglages COURANTS de son dessin.
 *
 * Une valeur de frame n'est posée qu'en BASSE fréquence (voir
 * `GBF_FREQ_TRACABLE`) : c'est elle qui nourrit le traceur. Au-dessus, on s'en
 * abstient — à 1 MHz une période dure 1 µs, la valeur d'une image donnée n'a
 * aucun sens et l'afficher ferait croire à un signal continu. Dans tous les cas
 * c'est le moteur qui évalue l'onde à l'instant exact de la conversion ADC.
 */
function updateGbfs(): void {
  if (!engine || gbfTargets.length === 0) return;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  const now = performance.now();
  for (const { pin, el } of gbfTargets) {
    const forme = String(el.forme ?? 'sinus');
    const onde: AnalogWave = {
      kind: 'gbf',
      pin,
      forme: forme === 'triangle' || forme === 'carre' ? forme : 'sinus',
      freq: Number(el.freq ?? 1000),
      amplitude: Number(el.amplitude ?? 5),
      offset: Number(el.offset ?? 0),
      duty: Number(el.duty ?? 50),
      vcc,
    };
    analogWaves.set(pin, onde);
    // Valeur de la FRAME, posée seulement en BASSE fréquence : c'est elle qui
    // alimente les sondes du traceur (elles écoutent `setAnalog`), sinon un GBF
    // branché sur une entrée analogique ne traçait aucune courbe (retour Frank,
    // .92). Au-delà de quelques hertz on s'en abstient : une image dure ~16 ms,
    // la valeur serait prise au hasard dans la période et le traceur dessinerait
    // un bruit qui ne ressemble en rien au signal. Le moteur, lui, continue
    // d'évaluer l'onde à l'instant exact de la conversion, à toute fréquence.
    if (onde.freq <= GBF_FREQ_TRACABLE) {
      engine.setAnalog(pin, evalAnalogWave(onde, engine.simulatedMs?.() ?? now, now));
    }
  }
  flushAnalogWaves(); // un bouton tourné s'entend tout de suite, pas à l'image d'après
}

/**
 * Confie au moteur toutes les formes d'onde analogiques de la frame.
 *
 * Un moteur qui sait les recevoir (`setAnalogWaves` — le moteur déporté dans un
 * worker) les évalue lui-même au moment de la conversion ADC. Les autres ont déjà
 * reçu la même chose sous forme de fonction (`setAnalogSampler`), qu'ils peuvent
 * appeler directement : rien à envoyer.
 */
function flushAnalogWaves(): void {
  engine?.setAnalogWaves?.([...analogWaves.values()]);
}
function startRenderLoop(): void {
  if (!renderRaf) renderRaf = requestAnimationFrame(renderTick);
}
function stopRenderLoop(): void {
  if (renderRaf) cancelAnimationFrame(renderRaf);
  renderRaf = 0;
}

// Précharge la police LED des écrans LCD dès l'ouverture de la webview (thread
// libre). Un `<text>` SVG dont la police n'est pas encore décodée peut rester
// invisible ; en cours de simulation le décodage est repoussé (thread saturé),
// d'où un texte qui n'apparaît qu'à la pause. On force le chargement tôt et on
// redessine une fois la police prête.
try {
  const fonts = (document as unknown as { fonts?: { load(f: string): Promise<unknown> } }).fonts;
  fonts?.load("20px 'LED Board-7'").then(() => queueRefresh()).catch(() => {});
} catch {
  /* API Font Loading absente : repli sur la police à chasse fixe */
}

/** Valeur courante (Ω) d'une résistance variable nue — curseur du composant en
 *  simulation ; null si l'élément est absent (repli : point de repos des attrs). */
function liveVariableOhms(part: Part): number | null {
  const entree = VARIABLE_RESISTOR_INPUT[part.type];
  if (!entree) return null;
  const el = editor.elementOf(part.id) as unknown as Record<string, unknown> | null;
  const x = Number(el?.[entree.attr] ?? NaN);
  if (!Number.isFinite(x)) return null;
  return variableResistorOhms(part.type, x, part.attrs);
}

/** Tension courante (V) d'une alim de laboratoire (bouton du dessin en direct). */
function psuLiveVolts(psuId: string): number | null {
  const v = Number(editor.elementOf(psuId)?.volts);
  return Number.isFinite(v) ? v : null;
}

/**
 * Une frame de rendu interroge le modèle composant par composant et CHAQUE
 * helper rebâtissait la netlist (et le graphe résistif) pour lui seul : sur un
 * schéma de 60 composants, ~15 ms par frame — tout le budget d'image, dont le
 * moteur avait besoin (d'où le badge « ralenti »). Le schéma ne peut pas changer
 * pendant ce parcours synchrone : on ouvre le cache de frame du modèle, qui ne
 * bâtit alors qu'UNE netlist pour tout le monde. `finally` : un composant qui
 * lève ne doit pas laisser le cache ouvert (netlist périmée à la frame suivante).
 */
/**
 * Boutons tenus pour enfoncés par le modèle. Ce n'est pas exactement l'état
 * visuel : un clic bref est prolongé à MIN_PRESS_MS, comme le niveau envoyé au
 * moteur — sinon le condensateur d'antirebond se rechargerait pendant que le
 * firmware voit encore l'appui.
 */
const heldButtons = new Set<string>();

/** État des contacts manuels, lu sur les composants de l'éditeur. */
const contactState: ManualContactState = {
  pressed: (partId) => heldButtons.has(partId),
  slideSide: (partId) => (Number(editor.elementOf(partId)?.value ?? 0) === 0 ? 1 : 3),
  dipOn: (partId, channel) => !!((editor.elementOf(partId)?.values as number[] | undefined) ?? [])[channel - 1],
  limitPressed: (partId) => Boolean(editor.elementOf(partId)?.switchOn),
};

/**
 * Position du curseur de CHAQUE potentiomètre du schéma, poussée au modèle avant
 * les calculs de la frame : le bouton se tourne dans l'élément, l'attribut
 * `value` du schéma ne bouge pas. Sans cela, un voltmètre posé sur le curseur
 * lirait la position de repos et non celle du moment. Tous les potentiomètres,
 * pas seulement ceux reliés à une entrée analogique (potBindings).
 */
function pushPotFractions(): void {
  const map = new Map<string, number>();
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'potentiometer') continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    const max = Number(el.max ?? 100) || 100;
    const frac = Number(el.value ?? 0) / max;
    if (!Number.isFinite(frac)) continue;
    // Le modèle à glissière est monté à l'envers (curseur vers la masse =
    // lecture forte), comme dans potBindings.
    map.set(part.id, part.type === 'slide-pot' ? 1 - frac : frac);
  }
  setPotFractions(map);
}

/**
 * Ponts commandés de la frame : un transistor saturé et un contact de relais
 * collé sont des interrupteurs FERMÉS dont dépend tout l'aval… alors que leur
 * propre commande dépend des niveaux, donc des mêmes interrupteurs. On tourne
 * en point fixe : deux tours suffisent au cas courant (une carte commande un
 * transistor qui commande un relais), le troisième couvre les cascades. Sans
 * convergence, on garde le dernier état — jamais de boucle sans fin.
 *
 * À appeler DANS la frame du modèle, avant tout autre calcul : setActiveBridges
 * vide les caches de frame quand l'état change.
 */
function resolveBridges(): void {
  if (!engine) return;
  pushPotFractions();
  const read = (name: string): boolean => engine!.readDigital(name);
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  // Rapport cyclique d'une broche qui HACHE : un transistor commandé en PWM ne
  // conduit qu'une fraction du temps, et tout ce qu'il alimente n'en reçoit que
  // la moyenne. Sans ça, un moteur piloté par transistor recevait la tension
  // pleine quelle que soit la consigne du programme.
  const duty = (pin: string): number | null =>
    engine!.pulseActive?.(pin) ? engine!.readPwmDuty?.(pin) ?? null : null;
  // Contacts fermés à la main : ils ne dépendent d'aucun niveau, donc ils sont
  // posés une fois pour toute la résolution et s'ajoutent aux ponts commandés.
  const contacts = manualContacts(editor.diagram, contactState);
  setActiveBridges(contacts);
  setGateDrives([]);
  icFrame = [];
  let signature = `${bridgeSignature(contacts)}#${gateDriveSignature([])}`;
  for (let pass = 0; pass < 3; pass++) {
    const list = [
      ...contacts,
      ...commandedBridges(editor.diagram, read, vcc, psuLiveVolts, liveVariableOhms, duty),
    ];
    // Les circuits intégrés entrent dans le MÊME point fixe : la sortie d'une
    // porte peut commander un transistor, et le contact d'un relais alimenter
    // le boîtier. Trois tours suffisent aux cascades habituelles.
    const states = logicIcStates(editor.diagram, read, vcc, psuLiveVolts, liveVariableOhms, burnedIcs);
    const drives = logicIcDrives(states);
    const next = `${bridgeSignature(list)}#${gateDriveSignature(drives)}`;
    setActiveBridges(list);
    setGateDrives(drives);
    icFrame = states;
    if (next === signature) break;
    signature = next;
  }
}

/** Défauts de câblage des relais signalés une seule fois par changement d'état. */
const relayFaults = new Map<string, RelayFault>();
/** Relais en défaut → composant qui porte actuellement le cadre rouge. */
const relayFaultMarks = new Map<string, string>();
/** Défauts de câblage des moteurs, signalés une seule fois par changement. */
const motorFaults = new Map<string, MotorFault>();
/** Moteur en défaut → composant qui porte actuellement le cadre rouge. */
const motorFaultMarks = new Map<string, string>();
/** Ventilateurs dont la source ne fournit pas le courant (cadre rouge posé). */
const fanStarved = new Set<string>();
/** État de chaque moteur à cette frame : calculé UNE fois (le modèle refait
 *  sinon tout le graphe résistif par composant), relu par le rendu. */
let motorFrame = new Map<string, MotorState>();
/** État des circuits intégrés logiques, calculé par le point fixe de la frame. */
let icFrame: readonly LogicIcState[] = [];
/** Défauts d'alimentation signalés une seule fois par changement d'état. */
const icFaults = new Map<string, IcFault>();

/**
 * Oscilloscopes posés sur une broche de la carte : identifiant de l'appareil et
 * nom de la broche que le moteur date front par front (cf. scopeProbePins).
 */
let scopeProbes: Array<{ partId: string; pin: string }> = [];
/** Tension des deux états de la broche sondée, mesurée sur le montage réel. */
const scopeLevels = new Map<string, { hi: number; lo: number }>();
/** Dernière tension tracée par appareil : c'est le palier que tient la courbe. */
const scopeHeld = new Map<string, number>();

/**
 * Oscilloscopes branchés sur la sortie d'un GÉNÉRATEUR BF (cf. scopeGbfSources).
 * Leur signal n'est pas un créneau de broche mais une onde connue par sa
 * formule : elle est rééchantillonnée à chaque image (`salveGbf`).
 */
let scopeGbfs: Array<{ partId: string; gbfId: string }> = [];
/** Instant (ms simulées) du dernier point tracé, par appareil rééchantillonné. */
const scopeGbfDernier = new Map<string, number>();
/**
 * Rapport entre la tension LUE sur le montage et la tension à vide du
 * générateur, retenu d'une image à l'autre : il rattrape la chute d'un pont
 * diviseur ou d'une résistance de charge. Vaut 1 pour un appareil branché en
 * parallèle direct, le cas courant.
 */
const scopeGbfCharge = new Map<string, number>();

/**
 * Sondes de l'ANALYSEUR LOGIQUE posées sur le schéma, telles que le modèle les
 * résout (broche écoutée, ou pourquoi il n'y en a pas). Elles sont relues au
 * lancement de la simulation ET à chaque changement du schéma : poser une pince
 * sans relancer doit suffire à voir apparaître la voie dans l'onglet.
 */
let logicProbes: LogicProbeVoie[] = [];
/**
 * Dernière capture envoyée à l'onglet, gardée à plat pour l'enregistrement dans
 * le .projix : c'est ce que l'onglet réaffiche quand il est ouvert hors
 * simulation, la consigne étant qu'il ne montre jamais du vide.
 */
let logicCapture: { pin: string; voie: number; nom: string; fronts: number[]; niveauInitial: 0 | 1 | null }[] = [];

/** Nom d'affichage d'une voie : l'étiquette de la pince, sinon sa broche. */
function nomVoie(v: LogicProbeVoie): string {
  if (v.etiquette) return v.etiquette;
  // Sans étiquette, le nom dérive de la broche écoutée — c'est la sonde qui sait
  // où elle est posée, pas l'élève qui doit le retaper.
  // Broche Arduino désignée par son seul numéro : « Pin 9 », pas « 9 » (Frank,
  // 23/09). Un nombre nu se lit comme une valeur, pas comme une patte.
  if (v.pin && /^\d+$/.test(v.pin)) return t('Pin {0}', v.pin);
  return v.pin ?? t('unclipped');
}

/** Déclare les voies à l'onglet de l'analyseur (et au moteur). */
function pousserVoiesLogiques(): void {
  logicProbes = logicProbeVoies(editor.diagram);
  engine?.setLogicProbes?.(logicProbes.filter((v) => v.pin).map((v) => v.pin!));
  colorerSondesReliees();
  majBoutonAnalyseur(); // dernière pince retirée : plus rien à rouvrir
  vscode.postMessage({
    type: 'analyseurVoies',
    voies: logicProbes.map((v) => ({
      voie: v.voie,
      nom: nomVoie(v),
      pin: v.pin ?? '',
      probleme: v.probleme ?? null,
      analogique: v.analogique === true,
      suivi: v.suivi === true,
      inverse: v.inverse === true,
      // Niveau HAUT de la broche écoutée : la tension d'alimentation de la
      // carte (3,3 V sur un Pico, 5 V sur un Uno ou un Mega). L'onglet l'écrit
      // dans la marge de chaque piste, face au niveau haut du créneau.
      // Derrière l'émetteur d'une carte d'interface (paire DMX), ce sont SES
      // tensions : haut ET bas (`voltsBas`, 0 V quand il manque).
      volts: v.niveaux?.haut ?? (isPicoBoard(board) ? 3.3 : 5),
      ...(v.niveaux ? { voltsBas: v.niveaux.bas } : {}),
    })),
  });
}

/**
 * Repeint les sondes BRANCHÉES PAR UN FIL.
 *
 * Une sonde se colore d'elle-même quand on la POSE sur une pastille : l'éditeur
 * lui écrit son `accroche` au lâcher, et l'élément en déduit sa teinte. Mais
 * Frank demande (17/09) que le second geste marche aussi — relier le crochet au
 * point à écouter par un cordon — et dans ce cas rien n'est posé sur rien :
 * `accroche` reste vide et la pince resterait grise alors qu'elle mesure.
 *
 * Le câblage n'est pas une propriété de la sonde mais du schéma : c'est donc
 * ici, où les voies viennent d'être résolues, qu'on le répercute. `logicProbes`
 * porte déjà la réponse — une voie sans `accroche` qui a tout de même une `pin`
 * est, par construction, une sonde branchée par un fil.
 *
 * L'attribut posé (`relie`) ne va PAS dans le schéma enregistré : il se déduit
 * du câblage à chaque ouverture, et l'écrire en dur ferait mentir un .projix
 * dont on aurait retiré le fil.
 */
function colorerSondesReliees(): void {
  for (const v of logicProbes) {
    // `editor.elementOf`, et SURTOUT PAS `document.getElementById(partId)` : le
    // conteneur d'un composant ne porte QUE la classe `.part`, jamais son
    // identifiant de schéma (cf. editor.mts, création du conteneur). La
    // recherche par id rendait donc `null` à tous les coups, et cette fonction
    // ne colorait JAMAIS rien — c'est le « elle ne change pas de couleur même
    // reliée » de Frank (19/09), qui a survécu à deux lots parce que le défaut
    // est muet : aucune erreur, juste une boucle qui ne fait rien.
    const el = editor.elementOf(v.partId);
    if (!el) continue;
    const parFil = !!v.pin && !v.accroche;
    if (parFil) el.setAttribute('relie', '1');
    else el.removeAttribute('relie');
    // Une sonde câblée qui n'avait pas encore de voie doit en recevoir une,
    // exactement comme à la première pose — sinon elle serait branchée mais
    // sans identité, donc grise et sans piste dans l'analyseur.
    if (parFil && !(el.getAttribute('voie') ?? '').trim()) {
      el.setAttribute('voie', String(v.voie));
    }
  }
}

/**
 * Plafond de fronts gardés PAR VOIE pour l'enregistrement dans le .projix. Bien
 * plus bas que ce que l'onglet affiche (60 000) : un .projix est un fichier que
 * l'élève envoie par mail, il ne doit pas peser des mégaoctets parce qu'une
 * pince a écouté une horloge SPI pendant dix secondes. C'est la FIN de la
 * capture qu'on garde — c'est ce que l'élève regardait.
 */
const LOGIC_SAUVE_MAX = 4_000;

/**
 * Relaie une salve de fronts à l'onglet et en garde une trace pour le .projix.
 * Rien n'est calculé ici : le décodage, le zoom et le dessin appartiennent à
 * l'onglet. L'atelier n'est qu'une source.
 */
function verserFrontsAnalyseur(edges: Record<string, number[]>): void {
  if (logicProbes.length === 0) return;
  const salves: Record<string, number[]> = {};
  let quelqueChose = false;
  for (const v of logicProbes) {
    if (!v.pin) continue;
    const log = edges[v.pin];
    if (!log || log.length === 0) continue;
    salves[v.pin] = log;
    quelqueChose = true;
    let garde = logicCapture.find((c) => c.pin === v.pin && c.voie === v.voie);
    if (!garde) {
      garde = { pin: v.pin, voie: v.voie, nom: nomVoie(v), fronts: [], niveauInitial: null };
      logicCapture.push(garde);
    }
    // Le niveau AVANT le premier front se déduit de ce premier front : une
    // broche qui monte était basse. Seule information fiable sur le passé.
    if (garde.fronts.length === 0 && garde.niveauInitial === null && log.length >= 2) {
      garde.niveauInitial = log[1] === 1 ? 0 : 1;
    }
    // Un par un : un `push(...log)` fait de chaque nombre un argument, et une
    // salve dense (DMX, SPI rapide) peut dépasser ce que tient la pile.
    for (const x of log) garde.fronts.push(x);
    if (garde.fronts.length > LOGIC_SAUVE_MAX * 2) {
      const trop = garde.fronts.length - LOGIC_SAUVE_MAX * 2;
      // On coupe sur un nombre PAIR : chaque front occupe deux nombres, couper
      // au milieu décalerait tout le reste d'un cran (les temps deviendraient
      // des niveaux).
      const coupe = trop + (trop % 2);
      garde.niveauInitial = garde.fronts[coupe + 1] === 1 ? 0 : 1;
      garde.fronts.splice(0, coupe);
    }
  }
  if (quelqueChose) vscode.postMessage({ type: 'analyseurFronts', salves });
}

/** Mesures des multimètres à cette frame (calculées UNE fois pour tous). */
let meterFrame = new Map<string, MeterReading>();
/** Multimètres en défaut, signalés une seule fois par changement d'état. */
const meterFaults = new Map<string, string>();

/**
 * Multimètres : une seule passe pour tout le schéma (chaque mesure rebâtit le
 * graphe résistif, c'est trop cher pour le refaire composant par composant).
 * Un ampèremètre qui débite plus d'un ampère n'est plus en train de mesurer :
 * il court-circuite le montage — on le dit, une fois.
 */
function refreshMeters(): void {
  if (!engine) return;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  // Tension MOYENNE d'une broche qui hache (PWM) : c'est ce qu'affiche un vrai
  // multimètre en continu. Sans ça, le chiffre sautait au hasard entre 0 V et la
  // tension de la carte, selon l'instant où l'image était calculée.
  const moyennePwm = (pin: string): number | null =>
    engine!.pulseActive?.(pin) ? (engine!.readPwmDuty?.(pin) ?? 1) * vcc : null;
  const lus = meterReadings(
    editor.diagram,
    vcc,
    (pin) => engine!.readPinDrive?.(pin) ?? 'hiz',
    psuLiveVolts,
    liveVariableOhms,
    moyennePwm,
    gbfVoltsAt,
    sensorVoltsAt
  );
  if (lus.length === 0 && meterFrame.size === 0) return;
  meterFrame = new Map(lus.map((m) => [m.partId, m]));
  // Oscilloscope sur une broche : la FORME de la courbe vient des fronts datés
  // par le moteur, mais leur HAUTEUR dépend du montage — une LED en série, un
  // pont diviseur ou une résistance de rappel ne donnent pas la tension de la
  // carte. On refait donc la mesure deux fois pour la seule broche sondée,
  // broche forcée haute puis forcée basse, et on garde ces deux tensions.
  scopeLevels.clear();
  for (const sonde of scopeProbes) {
    const niveau = (force: PinDrive): number | null => {
      const drive = (pin: string): PinDrive =>
        pin === sonde.pin ? force : engine!.readPinDrive?.(pin) ?? 'hiz';
      const r = meterReadings(
        editor.diagram,
        vcc,
        drive,
        psuLiveVolts,
        liveVariableOhms,
        moyennePwm,
        gbfVoltsAt,
        sensorVoltsAt
      ).find((m) => m.partId === sonde.partId);
      return r && r.value !== null && Number.isFinite(r.value) ? r.value : null;
    };
    const hi = niveau('high');
    const lo = niveau('low');
    if (hi !== null && lo !== null) scopeLevels.set(sonde.partId, { hi, lo });
  }
  for (const m of meterFrame.values()) {
    if ((meterFaults.get(m.partId) ?? '') === m.fault) continue;
    meterFaults.set(m.partId, m.fault);
    if (!m.fault) {
      editor.setFaulty(m.partId, false);
      continue;
    }
    signalerMessage(`${t('The ammeter is short-circuiting the supply')} (${m.partId})`);
    editor.setFaulty(
      m.partId,
      true,
      t('In current mode the multimeter is a plain wire: put it IN SERIES, inside the branch whose current you want. Straight across the supply it shorts it out.')
    );
  }
}


/** Fin de simulation (ou nouveau lancement) : plus de défaut, plus de cadre. */
function clearRelayFaults(): void {
  relayFaults.clear();
  relayFaultMarks.clear();
  motorFaults.clear();
  motorFaultMarks.clear();
  fanStarved.clear();
  motorFrame = new Map();
  icFaults.clear();
  icFrame = [];
  hallTargets = [];
  hallFaults.clear();
  openDrainTargets = [];
  openDrainFaults.clear();
  supplyChecks = [];
  supplyFaults.clear();
  sensorVoltsMap.clear();
  thermalState.clear();
  photoFaults.clear();
  meterFaults.clear();
  meterFrame = new Map();
  burnNotes.clear();
  editor.clearFaults();
}

/**
 * Diode de roue libre : sans elle, la surtension de coupure de la bobine
 * détruirait le transistor de commande — Kablix refuse de faire coller le
 * relais et le dit. Le message n'est affiché qu'au CHANGEMENT de défaut, sinon
 * il repartirait à chaque frame.
 */
function reportRelayFaults(): void {
  if (!engine) return;
  const read = (name: string): boolean => engine!.readDigital(name);
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  for (const st of relayStates(editor.diagram, read, vcc, psuLiveVolts, liveVariableOhms)) {
    courantChargesA += st.boardAmps ?? 0;
    if ((relayFaults.get(st.partId) ?? 'none') === st.fault) continue;
    relayFaults.set(st.partId, st.fault);
    // Chaque message NOMME le composant en cause — le relais, ou la diode de
    // roue libre quand c'est elle qui est montée à l'envers. Sur un schéma à
    // plusieurs relais il fallait sinon deviner lequel reprendre. Le nom seul ne
    // suffisait pas à le retrouver des yeux : un cadre ROUGE le désigne aussi.
    const previous = relayFaultMarks.get(st.partId);
    if (previous !== undefined) {
      editor.setFaulty(previous, false); // défaut corrigé (ou remplacé) : cadre retiré
      relayFaultMarks.delete(st.partId);
    }
    // Le cadre rouge désigne, l'étiquette explique : la barre d'état ne garde
    // que la dernière phrase et se perd de vue sur un grand schéma.
    const blame = (msg: string, id: string, note: string): void => {
      signalerMessage(`${msg} (${id})`);
      editor.setFaulty(id, true, note);
      relayFaultMarks.set(st.partId, id);
    };
    if (st.fault === 'reversed-diode') {
      blame(t('Flyback diode is reversed'), st.faultPartId ?? st.partId, t('Diode reversed'));
    } else if (st.fault === 'no-diode') {
      blame(t('A flyback diode is required'), st.partId, t('A relay coil is an inductor: when the current is cut it sends back a surge that destroys the driving transistor. The flyback diode absorbs it — it is not optional.'));
    } else if (st.fault === 'weak') {
      blame(t('Coil voltage too low: the relay does not pull in'), st.partId, t('Coil voltage too low: this relay does not pull in. Supply the coil at its rated voltage.'));
    } else if (st.fault === 'starved') {
      // Courant demandé et courant fourni, en gras (règle de Frank, 13/12/2026).
      const besoin = mA(st.coilAmps);
      const dispo = mA(st.supplyAmps ?? 0);
      blame(
        t(st.byPin ? 'A board pin cannot power a relay coil' : 'The supply cannot deliver the coil current') + t(': **{0} mA** drawn, **{1} mA** available', besoin, dispo),
        st.partId,
        st.byPin
          ? t('A board pin delivers **{1} mA** at most, far too little for this relay coil, which draws **{0} mA**: the relay does not pull in. Drive the coil through a transistor.', besoin, dispo)
          : t('The supply cannot deliver the coil current: it delivers **{1} mA** at most, the coil draws **{0} mA**. Raise its maximum current, or share fewer coils on the same source.', besoin, dispo)
      );
    }
  }
}

/**
 * Moteurs à courant continu : vitesse, défauts de câblage et casse.
 *
 * L'état est calculé UNE fois par frame (le rendu le relit ensuite) parce que
 * chaque appel refait le graphe résistif du schéma. Deux avaries définitives
 * pour ce run :
 *   - le moteur GRILLE au-delà de 1,5 fois sa tension nominale ;
 *   - son transistor de commande est PERCÉ s'il n'y a pas de diode de roue
 *     libre — un moteur est une bobine, la coupure lui renvoie une surtension.
 * Un MOSFET dont le schéma interne porte déjà sa diode de structure (`nmos-d`)
 * n'a besoin de rien de plus : le modèle ne le compte pas comme fautif.
 */
function reportMotorFaults(): void {
  if (!engine) return;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  // Commande en PWM : c'est le rapport cyclique, pas le niveau instantané, qui
  // fixe la tension moyenne aux bornes du moteur.
  const duty = (mcuPin: string | null): number => {
    if (!mcuPin) return 1;
    if (engine!.pulseActive?.(mcuPin)) return engine!.readPwmDuty?.(mcuPin) ?? 1;
    return engine!.readDigital(mcuPin) ? 1 : 0;
  };
  motorFrame = new Map(
    motorStates(editor.diagram, vcc, duty, psuLiveVolts, liveVariableOhms).map((st) => [st.partId, st])
  );
  for (const st of motorFrame.values()) {
    // Avaries définitives : une fois grillé, un composant le reste jusqu'au
    // prochain lancement (il a été « remplacé »).
    if (st.fault === 'overvolt') burnedMotors.add(st.partId);
    if (st.blownTransistorId) blownDrivers.add(st.blownTransistorId);
    // Alimenté par la carte : son courant sort d'elle (un moteur grillé ne tire plus rien).
    if (!burnedMotors.has(st.partId)) courantChargesA += st.boardAmps ?? 0;
    const motorEl = editor.elementOf(st.partId);
    const motorType = editor.diagram.parts.find((p) => p.id === st.partId)?.type;
    const pump = motorType ? partDef(motorType).custom?.pump : undefined;
    const ruban = motorType ? partDef(motorType).custom?.lightStrip : undefined;
    if (motorEl) {
      if (ruban) markBurned(st.partId, motorEl, burnedMotors.has(st.partId), BURN_NOTE.lightStrip, ruban.burn);
      else if (pump) markBurned(st.partId, motorEl, burnedMotors.has(st.partId), BURN_NOTE.pump, pump.burn);
      else markBurned(st.partId, motorEl, burnedMotors.has(st.partId), BURN_NOTE.motor);
    }
    if ((motorFaults.get(st.partId) ?? 'none') === st.fault) continue;
    // Commande simplement INACTIVE (broche qui clignote, rapport cyclique nul) :
    // le moteur alimenté ne demande rien, mais le montage n'a pas été repris.
    // Le défaut en cours reste affiché, sans repartir à chaque cycle (Frank,
    // 13/12/2026). Il ne tombe que quand le moteur tourne de nouveau, ou que
    // son circuit est ouvert.
    if (st.fault === 'none' && st.powered && st.speed === 0 && st.amps === 0) continue;
    motorFaults.set(st.partId, st.fault);
    // Le cadre rouge désigne, l'étiquette explique (même règle que le relais).
    // Le cadre est retiré dès que le défaut CHANGE — y compris quand il
    // disparaît. La condition `previous !== st.partId` qui traînait ici ne le
    // retirait que s'il était posé sur un AUTRE composant : un défaut porté par
    // le moteur lui-même (`weak`, `starved`) restait donc affiché à VIE, cadre
    // rouge et bulle compris, alors que le moteur tournait de nouveau. C'est
    // exactement ce que Frank voyait en permanence sur mesure-pico : le message
    // « trop peu de tension » posé au passage à rapport cyclique nul ne partait
    // plus. Un composant GRILLÉ garde le sien : c'est `markBurned` qui le tient,
    // pas le défaut de la frame.
    const previous = motorFaultMarks.get(st.partId);
    if (previous !== undefined) {
      if (!burnedMotors.has(previous) && !blownDrivers.has(previous)) {
        editor.setFaulty(previous, false); // défaut corrigé (ou remplacé) : cadre retiré
      }
      motorFaultMarks.delete(st.partId);
    }
    const blame = (msg: string, id: string, note: string): void => {
      signalerMessage(`${msg} (${id})`);
      editor.setFaulty(id, true, note);
      motorFaultMarks.set(st.partId, id);
    };
    if (st.fault === 'reversed-diode') {
      blame(t('Flyback diode is reversed'), st.faultPartId ?? st.partId, t('Diode reversed'));
    } else if (st.fault === 'no-diode') {
      signalerMessage(`${t('A flyback diode is required')} (${st.partId})`);
    } else if (st.fault === 'starved') {
      // Même message que le ventilateur : courant demandé et fourni, en gras.
      const besoin = mA(st.demandAmps ?? st.amps);
      const dispo = mA(st.supplyAmps ?? 0);
      const chiffres = t(': **{0} mA** drawn, **{1} mA** available', besoin, dispo);
      if (ruban) blame(
        t(st.byPin ? 'A board pin cannot power a LED strip' : 'The supply cannot deliver the LED strip current') + chiffres,
        st.partId,
        st.byPin
          ? t('A board pin delivers **{1} mA** at most, far too little for this LED strip, which draws **{0} mA**: it stays off. Power it from a power supply, switched by a transistor.', besoin, dispo)
          : t('The supply delivers **{1} mA** at most, but this LED strip draws **{0} mA**: it stays off. Use a power supply able to deliver it, or a shorter strip.', besoin, dispo)
      );
      else blame(
        t(st.byPin ? 'A board pin cannot power a motor' : 'The supply cannot deliver the motor current') + chiffres,
        st.partId,
        st.byPin
          ? t('A board pin delivers **{1} mA** at most, far too little for this motor, which draws **{0} mA**: it does not turn. Power it from a power supply, switched by a transistor.', besoin, dispo)
          : t('The supply delivers **{1} mA** at most, but this motor draws **{0} mA**: it does not turn. Use a power supply able to deliver it.', besoin, dispo)
      );
    } else if (st.fault === 'saturated') {
      // Ce n'est PAS l'alimentation : elle a du courant à revendre. C'est le
      // transistor de commande qui n'en transmet plus assez — le cadre rouge va
      // donc sur LUI, et l'explication dit quoi reprendre.
      const besoin = mA(st.demandAmps ?? st.amps);
      const dispo = mA(st.supplyAmps ?? st.amps);
      blame(
        t('The driving transistor cannot pass enough current') + t(': **{0} mA** drawn, **{1} mA** available', besoin, dispo),
        st.faultPartId ?? st.partId,
        ruban
          ? t('This transistor saturates: it only passes gain × base current, **{1} mA**, while the LED strip draws **{0} mA**, so it stays off. Lower the base resistor to drive more base current, or use a transistor with more gain.', besoin, dispo)
          : t('This transistor saturates: it only passes gain × base current, **{1} mA**, while the motor draws **{0} mA**, so the motor stays stalled. Lower the base resistor to drive more base current, or use a transistor with more gain.', besoin, dispo)
      );
    } else if (st.fault === 'weak' && ruban) {
      blame(t('LED strip voltage too low: it stays off'), st.partId, t('This LED strip stays off below {0} V. Supply it with {1} V.', ruban.on, partDef(motorType!).attrs?.voltage ?? ''));
    } else if (st.fault === 'overvolt' && ruban) {
      signalerMessage(`${t('LED strip overvoltage: it burned out')} (${st.partId})`, true);
    } else if (st.fault === 'weak' && pump) {
      blame(t('Pump voltage too low: it does not start'), st.partId, t('This pump does not start at {0} V or below: no water flows. Supply it above {0} V, up to {1} V for the full flow.', pump.start, partDef(motorType!).attrs?.voltage ?? ''));
    } else if (st.fault === 'overvolt' && pump) {
      signalerMessage(`${t('Pump overvoltage: it exploded')} (${st.partId})`, true);
    } else if (st.fault === 'weak') {
      blame(t('Motor voltage too low: it does not turn'), st.partId, t('Too little voltage to overcome the motor friction: the rotor stays stalled and the winding heats up. Supply it at its rated voltage, or cut the losses in series with it.'));
    } else if (st.fault === 'overvolt') {
      signalerMessage(`${t('Motor overvoltage: it burned out')} (${st.partId})`, true);
    }
  }
  // Transistors percés : l'explosion et son explication sont posées sur EUX,
  // pas sur le moteur — c'est le transistor qui est mort.
  for (const id of blownDrivers) {
    const el = editor.elementOf(id);
    if (el) markBurned(id, el, true, BURN_NOTE.driver);
  }
}

/**
 * Circuits intégrés logiques : alimentation et sorties.
 *
 * L'état vient du point fixe de la frame (`icFrame`). Deux issues hors de la
 * plage d'alimentation de la famille — sous le minimum le boîtier reste muet,
 * au-dessus du maximum il est DÉTRUIT (définitif jusqu'au prochain lancement) —
 * et le même message dans les deux cas, tension mesurée à l'appui.
 *
 * Les sorties sont ensuite renvoyées vers la carte : une porte câblée sur une
 * broche d'entrée doit y imposer son niveau, sinon le programme relit une
 * broche en l'air.
 */
function reportIcFaults(): void {
  if (!engine) return;
  for (const st of icFrame) {
    if (st.fault === 'overvolt') burnedIcs.add(st.partId);
    const el = editor.elementOf(st.partId);
    if (el) markBurned(st.partId, el, burnedIcs.has(st.partId), BURN_NOTE.ic);
    if ((icFaults.get(st.partId) ?? 'none') === st.fault) continue;
    icFaults.set(st.partId, st.fault);
    // « Pas alimenté » n'est pas un défaut : un boîtier posé sur la platine et
    // pas encore câblé n'a rien à se reprocher.
    if (st.fault === 'unpowered') {
      if (!burnedIcs.has(st.partId)) editor.setFaulty(st.partId, false);
      continue;
    }
    if (st.fault === 'none') {
      if (!burnedIcs.has(st.partId)) editor.setFaulty(st.partId, false);
      continue;
    }
    // La tension mesurée et la plage admise disent tout de suite ce qui cloche.
    const detail = `${st.marking} ${st.range.min}–${st.range.max} V, ${st.volts.toFixed(1)} V`;
    signalerMessage(`${t('Incompatible supply voltage')} — ${detail} (${st.partId})`, st.fault === 'overvolt');
    if (st.fault === 'undervolt') {
      editor.setFaulty(st.partId, true, t('Incompatible supply voltage: this chip is fed below the minimum of its family, so it does nothing. Check the supply against the family printed on the package.'));
    }
  }
}

function refreshVisuals(): void {
  if (!engine) return;
  const t0 = performance.now();
  beginModelFrame(editor.diagram);
  try {
    resolveBridges();
    refreshVisualsInner();
  } finally {
    endModelFrame();
    refreshAccum += performance.now() - t0;
    refreshCount++;
  }
}

/**
 * Transitoire des condensateurs, une fois par frame de rendu.
 *
 * Le modèle donne pour chaque condensateur sa source de Thévenin (tension
 * d'équilibre + constante de temps RC). La charge suit la solution EXACTE de
 * l'exponentielle sur l'intervalle écoulé — v += (V∞ − v)·(1 − e^(−Δt/RC)) — donc
 * le pas de temps n'introduit aucune erreur, même avec des frames irrégulières :
 * la charge est pleine à 5·RC quelle que soit la cadence d'affichage.
 *
 * Δt est mesuré en temps SIMULÉ (`simulatedMs`) : au ralenti comme à pleine
 * vitesse, le condensateur se charge à la même heure que le programme.
 *
 * La tension obtenue est renvoyée au moteur sur les broches qui observent le
 * nœud : `setAnalog` (lecture ADC) et `setInput` avec l'hystérésis d'une entrée
 * logique (bascule à 0,6·Vcc en montant, 0,3·Vcc en descendant).
 *
 * `setAnalog` seul ne suffirait pas : un sketch qui échantillonne toutes les
 * 50 ms de temps SIMULÉ lirait plusieurs fois la même valeur (celle de la
 * dernière frame, ~16 ms de temps RÉEL) puis un saut — l'exponentielle
 * apparaîtrait en escalier. On pose donc aussi un échantillonneur appelé par
 * l'ADC lui-même, qui rend la valeur exacte à l'instant de la conversion.
 */
function stepCapacitors(): void {
  if (!engine) return;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  const nodes = capacitorNodes(
    editor.diagram,
    vcc,
    (pin) => engine!.readPinDrive?.(pin) ?? 'hiz',
    psuLiveVolts,
    liveVariableOhms
  );
  if (nodes.length === 0) {
    capLastMs = null;
    clearCapSamplers();
    return;
  }
  const now = engine.simulatedMs?.() ?? performance.now();
  const dt = capLastMs === null ? 0 : Math.max(0, (now - capLastMs) / 1000);
  capLastMs = now;
  const observed = new Set<string>();
  // Les mêmes nœuds sans les sorties du programme, calculés seulement si un
  // condensateur attend encore sa tension de départ.
  let repos: CapacitorNode[] | null = null;
  for (const node of nodes) {
    let depart = capVolts.get(node.partId);
    if (depart === undefined && Number.isFinite(node.tau)) {
      repos ??= capacitorNodes(
        editor.diagram,
        vcc,
        (pin) => {
          const d = engine!.readPinDrive?.(pin) ?? 'hiz';
          return d === 'high' || d === 'low' ? 'hiz' : d;
        },
        psuLiveVolts,
        liveVariableOhms
      );
      depart = capacitorStartVolts(node, repos.find((n) => n.partId === node.partId)) ?? undefined;
    }
    const jamaisAlimente = depart === undefined;
    let v = depart ?? 0;
    if (node.tau === 0) {
      v = node.target; // aucune résistance : le nœud suit la source instantanément
    } else if (Number.isFinite(node.tau) && dt > 0) {
      v += (node.target - v) * (1 - Math.exp(-dt / node.tau));
    }
    // Nœud flottant (tau infini) : la charge reste où elle est.
    if (!jamaisAlimente) capVolts.set(node.partId, v);
    const el = editor.elementOf(node.partId);
    if (v > node.vmax && !burnedCaps.has(node.partId)) burnedCaps.add(node.partId);
    if (el) markBurned(node.partId, el, burnedCaps.has(node.partId), BURN_NOTE.cap);
    for (const pin of node.mcuPins) {
      observed.add(pin);
      // Point de départ de l'exponentielle, relu par l'échantillonneur ADC.
      capPinState.set(pin, { v0: v, target: node.target, tau: node.tau, t0: now, vcc });
      analogWaves.set(pin, { kind: 'rc', pin, v0: v, target: node.target, tau: node.tau, t0: now, vcc });
      if (!capSamplers.has(pin)) {
        const sampler = (): number => capVoltsAt(pin) / vcc;
        capSamplers.set(pin, sampler);
        // Un moteur qui sait recevoir la forme d'onde la rejoue lui-même : lui
        // poser en plus la fonction ferait calculer deux fois la même chose, et
        // depuis le mauvais fil.
        if (!engine.setAnalogWaves) engine.setAnalogSampler?.(pin, sampler);
      }
      // Valeur de la frame : sert aux moteurs sans échantillonneur et alimente
      // les sondes du traceur (elles écoutent setAnalog).
      engine.setAnalog(pin, Math.max(0, Math.min(1, v / vcc)));
      // Hystérésis d'entrée logique : le seuil dépend de l'état précédent, sinon
      // une charge lente ferait osciller l'entrée autour du point de bascule.
      // Nœud qu'aucune source n'a encore atteint (avant `pinMode`) : l'entrée
      // garde le niveau de repos posé par le câblage du bouton.
      if (jamaisAlimente) continue;
      const niveau = inputLevel(v, vcc, capLevels.get(pin) ?? false);
      capLevels.set(pin, niveau);
      engine.setInput(pin, niveau);
    }
  }
  // Broches qui n'observent plus de condensateur (fil retiré, nœud flottant) :
  // elles redeviennent de simples entrées analogiques.
  for (const pin of [...capSamplers.keys()]) {
    if (!observed.has(pin)) {
      capSamplers.delete(pin);
      capPinState.delete(pin);
      analogWaves.delete(pin);
      engine.setAnalogSampler?.(pin, null);
    }
  }
}

/**
 * Tension (V) du condensateur observé par `pin` à l'instant PRÉCIS de l'appel :
 * la solution exacte v(t) = V∞ + (v0 − V∞)·e^(−Δt/RC) prolongée depuis la
 * dernière frame. Appelée par l'ADC du moteur, donc en plein milieu du
 * programme simulé : c'est ce qui rend la courbe de charge continue.
 */
function capVoltsAt(pin: string): number {
  const st = capPinState.get(pin);
  if (!st) return 0;
  const now = engine?.simulatedMs?.() ?? st.t0;
  return evalAnalogWave({ kind: 'rc', pin, ...st }, now, now) * st.vcc;
}

/** Retire tous les échantillonneurs RC posés sur le moteur. */
function clearCapSamplers(): void {
  for (const pin of capSamplers.keys()) {
    engine?.setAnalogSampler?.(pin, null);
    analogWaves.delete(pin);
  }
  capSamplers.clear();
  capPinState.clear();
}

/** Les résistances redeviennent froides (arrêt ou nouveau lancement). */
function refroidirResistances(): void {
  for (const part of editor.diagram.parts) {
    const el = editor.elementOf(part.id);
    if (el && 'heat' in el) el.heat = 0;
  }
}

/**
 * Résistances qui chauffent au-delà de leur boîtier. Une résistance ne « voit »
 * pas la tension d'alimentation, elle voit le courant qui la traverse : c'est
 * R·I² qu'il faut comparer à sa puissance nominale (¼ W pour la petite à
 * anneaux, 10 W pour les deux boîtiers de puissance).
 *
 * Le calcul vit dans le modèle (`resistorPowers`) et emploie la méthode de
 * l'ampèremètre : on OUVRE la résistance, on prend le générateur équivalent de
 * Thévenin à chacune de ses deux pattes, et le courant tombe. En PWM, c'est la
 * PUISSANCE qui est moyennée sur le rapport cyclique, pas le courant — R·I²
 * n'est pas linéaire, moyenner le courant sous-estimerait l'échauffement.
 *
 * Avarie définitive pour ce run, comme les autres : une résistance grillée le
 * reste jusqu'au prochain lancement (elle a été « remplacée »).
 */
function reportResistorFaults(): void {
  if (!engine) return;
  const vcc = isPicoBoard(board) ? 3.3 : 5;
  const powers = resistorPowers(
    editor.diagram,
    vcc,
    (pin) => engine!.readPinDrive?.(pin) ?? 'hiz',
    psuLiveVolts,
    liveVariableOhms
  );
  for (const p of powers) {
    if (p.over) burnedResistors.add(p.partId);
    const el = editor.elementOf(p.partId);
    if (el) {
      el.heat = p.heat; // coloration progressive avant la destruction
      markBurned(p.partId, el, burnedResistors.has(p.partId), BURN_NOTE.resistor);
    }
  }
}

/**
 * Détruit la carte dont une broche reçoit plus qu'elle ne supporte.
 *
 * Demande de Frank (17/09) : « au-delà de 5 V en entrée les cartes pico doivent
 * griller (explosion + explication) ». C'est une erreur de câblage qui coûte
 * une vraie carte en salle — la simuler est précisément ce que l'atelier doit
 * apprendre.
 *
 * On juge sur le SOMMET du signal, pas sur sa valeur à l'instant du rendu : un
 * sinus à 8 V crête ne dépasse la limite qu'une fraction de sa période, mais il
 * la dépasse à CHAQUE période, et c'est la pointe qui perce le silicium. Prendre
 * la valeur instantanée reviendrait à tirer au sort si la carte survit.
 *
 * Une carte grillée le reste jusqu'au prochain lancement (comme une LED ou un
 * condensateur) : baisser l'amplitude après coup ne la répare pas, pas plus que
 * dans la vraie vie.
 */
function reportBoardOvervoltage(): void {
  for (const st of gbfStress) {
    const gen = gbfParts.find((g) => g.partId === st.gbfId);
    if (!gen) continue;
    const amplitude = Number(gen.el.amplitude ?? 0);
    const offset = Number(gen.el.offset ?? 0);
    if (!Number.isFinite(amplitude) || !Number.isFinite(offset)) continue;
    // Sommet ET creux : une pointe négative perce aussi (diode de masse).
    const haut = offset + amplitude / 2;
    const bas = offset - amplitude / 2;
    if (haut > st.vmax || bas < -0.6) burnedBoards.add(st.boardPartId);
    const el = editor.elementOf(st.boardPartId);
    if (el) {
      markBurned(st.boardPartId, el, burnedBoards.has(st.boardPartId),
        BURN_NOTE.board, st.vmax.toFixed(1));
    }
  }
}

function ledGbfLuminosite(
  r: GbfReglages,
  feed: { ohms: number; reversed: boolean; diodeDrop: number },
  color: string | undefined,
  tMs: number
): { lum: number; surintensite: boolean } {
  return ledGbfBrightness(feed, color, r.freq, (t) => gbfVoltsInstant(r, t), tMs);
}

function refreshVisualsInner(): void {
  if (!engine) return;
  observerFronts();
  courantChargesA = 0;
  stepCapacitors();
  reportBoardOvervoltage();
  reportRelayFaults();
  reportMotorFaults();
  reportIcFaults();
  reportResistorFaults();
  refreshMeters();
  // Sorties de portes câblées sur une broche de carte : le niveau y est injecté
  // à chaque frame, comme le fait un bouton ou un capteur.
  // Fronts datés par le moteur depuis l'image précédente, pour tous les
  // oscilloscopes à la fois (le journal est commun à toutes les broches).
  // Le journal du moteur est COMMUN aux deux instruments et le drainer le vide :
  // un second appel rendrait un journal vide, donc l'oscilloscope ou l'analyseur
  // perdrait ses fronts. On draine UNE fois, et on sert les deux avec la même
  // carte (les clés sont des noms de broche, chacun prend les siennes).
  const scopeEdges =
    scopeProbes.length > 0 || logicProbes.some((v) => v.pin)
      ? engine.drainScopeEdges?.() ?? {}
      : {};
  verserFrontsAnalyseur(scopeEdges);
  for (const b of logicIcMcuInputs(editor.diagram, icFrame)) engine.setInput(b.mcuPin, b.level === 1);
  const read = (name: string): boolean => engine!.readDigital(name);
  const servoTargets = new Map(servoBindings(editor.diagram).map((b) => [b.partId, b.mcuPin]));
  const patteTargets = new Map(patteBindings(editor.diagram).map((b) => [b.partId, b]));
  for (const part of editor.diagram.parts) {
    const def = partDef(part.type);
    const el = editor.elementOf(part.id);
    if (!el) continue;
    // Un composant qui échoue au rendu ne doit jamais figer toute la simulation
    // (le reste des composants continue de se rafraîchir).
    try {
    switch (def.kind) {
      case 'led': {
        // LED alimentée par un GÉNÉRATEUR BF (résistance en série comprise) : sa
        // tension n'a pas de niveau logique, elle se calcule à partir de l'onde.
        const gbfFeed = gbfParts.length > 0 && !def.custom ? ledGbfFeed(editor.diagram, part.id) : null;
        if (gbfFeed) {
          if (!burnedLeds.has(part.id)) {
            const r = gbfReglages(gbfFeed.gbfId);
            if (r) {
              const g = ledGbfLuminosite(r, gbfFeed, part.attrs?.color, engine?.simulatedMs?.() ?? performance.now());
              if (g.surintensite) burnedLeds.add(part.id);
              else ledLumFactor.set(part.id, g.lum);
            } else ledLumFactor.set(part.id, 0);
          }
          if (burnedLeds.has(part.id)) {
            markBurned(part.id, el, true, BURN_NOTE.led);
            el.value = false;
            el.brightness = 0;
            break;
          }
          markBurned(part.id, el, false);
          const lumG = ledLumFactor.get(part.id) ?? 0;
          el.value = lumG > 0;
          el.brightness = lumG;
          break;
        }
        const on = ledOn(editor.diagram, part.id, read);
        // LED pilotée en PWM (variateur de luminosité) : le niveau instantané
        // alterne 0/1 à haute fréquence → la LED « clignote » au rythme du
        // rafraîchissement. On affiche alors le rapport cyclique comme luminosité
        // (comme la LED RGB et le 7 segments).
        const pwmPin = ledMcuPin(editor.diagram, part.id);
        const duty = pwmPin && engine!.pulseActive?.(pwmPin) ? engine!.readPwmDuty?.(pwmPin) : undefined;
        if (def.custom) {
          el.active = on;
          break;
        }
        // Résistance série : trop faible (ou absente) → courant de crête
        // destructeur dès que la LED conduit, elle grille (flamme, définitif
        // jusqu'au prochain lancement) ; trop forte → luminosité réduite,
        // voire nulle. Le duty PWM ne protège pas du courant de crête.
        const conducts = on || (duty !== undefined && duty > 0.001);
        // Transistor haché sur la maille (ruban, LED de puissance) : la LED ne
        // conduit que pendant les impulsions de la base ou de la grille.
        let pont = 1;
        if (conducts && !burnedLeds.has(part.id)) {
          // Tension de la source : celle de l'alim de laboratoire si le chemin
          // de l'anode y aboutit (bouton relu en direct), sinon VCC de la carte.
          const circ = ledPowerCircuit(editor.diagram, part.id, psuLiveVolts);
          pont = circ.duty ?? 1;
          // Une diode en série prélève sa tension de seuil avant la LED.
          const vsrc = circ.supplyVolts ?? (isPicoBoard(board) ? 3.3 : 5);
          const vs = Math.max(0, vsrc - (circ.diodeDrop ?? 0));
          const elec = ledElectrical(circ.ohms, vs, part.attrs?.color);
          if (elec.overCurrent) burnedLeds.add(part.id);
          else ledLumFactor.set(part.id, elec.lum);
          // Alimentée par la carte (pas par une alim de laboratoire) : son
          // courant, au prorata du rapport cyclique, sort de la carte.
          if (circ.supplyVolts === null && !elec.overCurrent) courantChargesA += elec.amps * (duty ?? 1) * pont;
        }
        if (burnedLeds.has(part.id)) {
          markBurned(part.id, el, true, BURN_NOTE.led);
          el.value = false;
          el.brightness = 0;
          break;
        }
        markBurned(part.id, el, false);
        const lum = ledLumFactor.get(part.id) ?? 1;
        if (duty !== undefined) {
          el.value = duty * pont > 0.001 && lum > 0;
          el.brightness = duty * pont * lum;
        } else {
          el.value = on && pont > 0.001 && lum > 0;
          el.brightness = pont * lum;
        }
        break;
      }
      case 'rgb-led': {
        const s = rgbLedState(editor.diagram, part.id, read);
        // Canal piloté en PWM : le niveau instantané fait clignoter la LED au
        // rythme du rafraîchissement. On affiche alors le rapport cyclique
        // mesuré (= luminosité réelle), inversé pour une anode commune.
        const bind = rgbLedTargets.get(part.id);
        const chan = (lit: boolean, pin: string | null | undefined): number => {
          if (!s.comOk || !pin || !engine!.pulseActive?.(pin)) return lit ? 1 : 0;
          const duty = engine!.readPwmDuty?.(pin);
          if (duty === undefined) return lit ? 1 : 0;
          return s.commonAnode ? 1 - duty : duty;
        };
        // Résistance série PAR CANAL (même physique que la LED simple) : un
        // canal qui conduit en sur-courant grille toute la LED (flamme) ;
        // résistance trop forte → canal assombri voire éteint.
        const vs = isPicoBoard(board) ? 3.3 : 5;
        const level = (chanPin: 'R' | 'G' | 'B', color: string, raw: number): number => {
          if (raw <= 0 || burnedLeds.has(part.id)) return raw;
          const elec = ledElectrical(rgbSeriesOhms(editor.diagram, part.id, chanPin), vs, color);
          if (elec.overCurrent) {
            burnedLeds.add(part.id);
            return 0;
          }
          courantChargesA += elec.amps * raw;
          return raw * elec.lum;
        };
        const red = level('R', 'red', chan(s.red, bind?.r));
        const green = level('G', 'green', chan(s.green, bind?.g));
        const blue = level('B', 'blue', chan(s.blue, bind?.b));
        const burned = burnedLeds.has(part.id);
        markBurned(part.id, el, burned, BURN_NOTE.led);
        el.ledRed = burned ? 0 : red;
        el.ledGreen = burned ? 0 : green;
        el.ledBlue = burned ? 0 : blue;
        break;
      }
      case 'buzzer': {
        // Un buzzer piloté par tone()/PWM voit sa broche osciller vite : tester
        // le niveau instantané (buzzerOn) couperait le son entre deux frames. On
        // le considère donc actif si la broche BASCULE (pulseActive) — signal
        // carré — ou, à défaut, s'il y a une tension continue (buzzer actif).
        const pin = buzzerTargets.get(part.id);
        const toggling = pin ? engine.pulseActive?.(pin) ?? false : false;
        const on = toggling || buzzerOn(editor.diagram, part.id, read);
        if (def.custom) el.active = on;
        else el.hasSignal = on;
        if (on) courantChargesA += COURANT_FORFAITAIRE_A.buzzer;
        if (on) {
          // Fréquence d'après la largeur de l'impulsion haute (signal carré de
          // tone()/PWM : période = 2 × largeur haute → f = 1e6 / (2 × largeur)).
          const highUs = pin && toggling ? engine.readPulseUs?.(pin) ?? 0 : 0;
          buzzerAudio.set(part.id, highUs > 0 ? 1e6 / (2 * highUs) : 0);
        } else {
          buzzerAudio.clear(part.id);
        }
        break;
      }
      case 'psu': {
        // Alim de laboratoire : LED « Courant limite » (rouge vif + halo) quand
        // le courant débité — approximation psuLoadAmps, résistances variables
        // au curseur — dépasse le courant max de l'inspecteur. Tension relue en
        // direct sur le bouton du dessin (el.volts).
        const volts = Number(el.volts ?? part.attrs?.voltage ?? 0) || 0;
        const maxAmps = Math.max(0.05, Number(part.attrs?.maxcurrent ?? 1) || 1);
        el.overAmps = psuLoadAmps(editor.diagram, part.id, volts, liveVariableOhms) > maxAmps;
        break;
      }
      case 'meter': {
        // Multimètre : l'écran affiche ce que le modèle a mesuré à cette frame
        // (volts en voltmètre, ampères en ampèremètre). Rien de mesurable —
        // prises en l'air — laisse l'écran à zéro, comme un vrai appareil.
        const m = meterFrame.get(part.id);
        el.reading = m ? m.value : null;
        break;
      }
      case 'scope': {
        // Oscilloscope. Le temps est celui du PROGRAMME (simulatedMs) et non
        // celui de la montre : au ralenti la courbe se dessine plus lentement
        // mais garde la bonne échelle de temps, et l'écran reste lisible.
        //
        // Prise « + » sur une broche de la carte : le moteur a daté CHAQUE
        // bascule, on redessine le créneau exact — palier tenu jusqu'au front,
        // puis saut vertical. Un point par image ne suffisait pas : à 60 par
        // seconde, un signal de quelques centaines de hertz était pris au
        // hasard dans sa période et la courbe sautait (retour de Frank).
        // Ailleurs dans le montage (pont diviseur, condensateur), pas de broche
        // à sonder : un point par image, ces signaux-là sont lents.
        const m = meterFrame.get(part.id);
        const scope = el as unknown as {
          push(tMs: number, volts: number | null): void;
          pushMany(flat: ArrayLike<number>, hold?: boolean): void;
        };
        const maintenant = engine?.simulatedMs?.() ?? performance.now();
        // Un GÉNÉRATEUR sur la prise « + » l'emporte sur la broche MCU du même
        // nœud : la broche subit le signal au lieu de l'émettre, son journal de
        // fronts est vide, et suivre la branche « créneau » laissait l'écran
        // noir dès qu'on branchait la carte en plus (retour de Frank, 17/09).
        const gbfIci = scopeGbfs.some((g) => g.partId === part.id);
        const sonde = gbfIci ? undefined : scopeProbes.find((q) => q.partId === part.id);
        const lv = sonde ? scopeLevels.get(part.id) : undefined;
        if (!sonde || !lv) {
          scopeHeld.delete(part.id);
          // Prise « + » sur la sortie d'un GÉNÉRATEUR BF : pas de front à
          // dater, mais l'onde est connue par sa FORMULE — on la rejoue autant
          // de fois qu'il faut pour remplir l'écran. Sans ça l'appareil n'avait
          // qu'un point par image : à 1 kHz, seize périodes s'écoulaient entre
          // deux points et la courbe n'avait plus aucun rapport avec le signal
          // (retour de Frank, .93).
          const gen = scopeGbfs.find((g) => g.partId === part.id);
          // Une carte sur le même nœud BRIDE le signal (diodes de protection) :
          // c'est `scopeProbes` qui dit qu'une broche MCU y est raccordée.
          const bride = scopeProbes.some((q) => q.partId === part.id);
          const salveG = gen
            ? salveGbf(part.id, gen.gbfId, maintenant, el, m ? m.value : null, bride)
            : null;
          if (salveG) scope.pushMany(salveG, false);
          else scope.push(maintenant, m ? m.value : null);
          break;
        }
        const log = scopeEdges[sonde.pin] ?? [];
        let tenu = scopeHeld.get(part.id);
        if (tenu === undefined) tenu = engine!.readDigital(sonde.pin) ? lv.hi : lv.lo;
        const salve: number[] = [];
        for (let k = 0; k + 1 < log.length; k += 2) {
          const t = log[k];
          const v = log[k + 1] === 1 ? lv.hi : lv.lo;
          // Deux points au MÊME instant : le palier finit, le saut commence.
          // Sans le premier, la courbe monterait en pente douce d'un front au
          // suivant — un créneau y devenait un triangle.
          salve.push(t, tenu, t, v);
          tenu = v;
        }
        // Le palier court jusqu'à maintenant, sinon la trace s'arrêterait au
        // dernier front et l'écran paraîtrait figé entre deux basculements.
        salve.push(maintenant, tenu);
        scopeHeld.set(part.id, tenu);
        scope.pushMany(salve);
        break;
      }
      case '7segment': {
        const digits = Math.max(1, Number(part.attrs?.digits ?? 1) || 1);
        const commonAnode = part.attrs?.common === 'anode';
        let vals: number[];
        // Segments réellement CONDUCTEURS à cet instant (avant tout lissage
        // d'affichage) : sert au calcul de sur-courant/grillage, qui est
        // électrique et INSTANTANÉ — il ne doit pas attendre le settle/latch
        // d'affichage, sinon l'explosion apparaît en retard (retour Frank).
        let conducting: number[];
        if (digits <= 1) {
          // Un segment piloté en PWM (variateur de luminosité, bit-banging
          // MicroPython inclus) bascule trop vite/irrégulièrement pour que le
          // niveau instantané soit fiable : on se base sur le rapport cyclique
          // mesuré (moyenne stable) dès qu'une broche de segment pulse.
          const segPins = sevenSegTargets.get(part.id);
          const readSeg = (seg: string, instant: number): number => {
            const pin = segPins?.[seg];
            if (!pin || !engine!.pulseActive?.(pin)) return instant;
            const duty = engine!.readPwmDuty?.(pin);
            if (duty === undefined) return instant;
            const lit = commonAnode ? 1 - duty : duty;
            return lit >= 0.5 ? 1 : 0;
          };
          const instant = sevenSegmentState(editor.diagram, part.id, read);
          const SEGS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'DP'];
          const next = SEGS.map((seg, i) => readSeg(seg, instant[i]));
          // CONDUCTION électrique (pour le grillage) : un segment grille dès qu'il
          // CONDUIT, même à faible rapport cyclique — comme la LED simple
          // (`duty > 0.001`). Le seuil d'affichage 0.5 de `readSeg` est fait pour
          // le RENDU (allumé/éteint) : l'utiliser pour le grillage retardait
          // l'explosion jusqu'à ce que le duty franchisse 50 % (retour Frank).
          conducting = SEGS.map((seg, i) => {
            const pin = segPins?.[seg];
            if (pin && engine!.pulseActive?.(pin)) {
              const duty = engine!.readPwmDuty?.(pin);
              if (duty !== undefined) {
                const on = commonAnode ? 1 - duty : duty;
                return on > 0.001 ? 1 : 0;
              }
            }
            return instant[i]; // pas de PWM : niveau logique instantané
          });
          const now = performance.now();
          let stable = sevenSegStable.get(part.id);
          if (!stable) {
            stable = { shown: next, pending: next, pendingSince: now };
            sevenSegStable.set(part.id, stable);
          } else {
            if (next.some((v, i) => v !== stable!.pending[i])) {
              stable.pending = next; // nouvel état candidat : le chrono repart
              stable.pendingSince = now;
            } else if (
              now - stable.pendingSince >= SEVEN_SEG_SETTLE_MS &&
              next.some((v, i) => v !== stable!.shown[i])
            ) {
              stable.shown = next; // resté identique assez longtemps : publié
            }
          }
          vals = stable.shown.slice();
        } else {
          // Multiplexage : le latch est alimenté à HAUTE FRÉQUENCE (à chaque front
          // GPIO) par sampleSevenSegLatches — chaque chiffre bref est capté. Ici,
          // au rendu, on lit simplement le latch complet. `conducting` (état
          // INSTANTANÉ du chiffre actif, pour le grillage électrique) reste calculé
          // à la volée par sevenSegmentDigit.
          let latch = sevenSegLatch.get(part.id);
          if (!latch || latch.length !== digits * 8) {
            latch = new Array(digits * 8).fill(0);
            sevenSegLatch.set(part.id, latch);
          }
          conducting = new Array(digits * 8).fill(0);
          for (let d = 0; d < digits; d++) {
            const { active, values } = sevenSegmentDigit(
              editor.diagram, part.id, read, `DIG${d + 1}`, commonAnode
            );
            if (active) for (let s = 0; s < 8; s++) {
              conducting[d * 8 + s] = values[s]; // segment piloté MAINTENANT
            }
          }
          vals = latch.slice();
        }
        // Résistance série par broche de segment (même physique que la LED) :
        // un segment allumé en sur-courant grille tout l'afficheur (flamme) ;
        // résistance trop forte → segment assombri (valeur fractionnaire,
        // rendue par color-mix dans le fork) voire éteint.
        if (!burnedLeds.has(part.id)) {
          const vs = isPicoBoard(board) ? 3.3 : 5;
          const lumBySeg = new Map<string, number>();
          // Grillage/luminosité calculés sur l'état CONDUCTEUR INSTANTANÉ (pas
          // sur `vals` lissé) : le sur-courant est électrique et immédiat, donc
          // l'explosion apparaît sans le retard du settle/latch d'affichage.
          for (let i = 0; i < conducting.length; i++) {
            if (!conducting[i]) continue;
            const segPin = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'DP'][i % 8];
            let lum = lumBySeg.get(segPin);
            if (lum === undefined) {
              const elec = ledElectrical(
                sevenSegSeriesOhms(editor.diagram, part.id, segPin, commonAnode), vs, 'red'
              );
              if (elec.overCurrent) {
                burnedLeds.add(part.id);
                break;
              }
              lum = elec.lum;
              lumBySeg.set(segPin, lum);
            }
          }
          // La luminosité (assombrissement par résistance forte) s'applique, elle,
          // à l'affichage lissé.
          if (!burnedLeds.has(part.id)) {
            for (let i = 0; i < vals.length; i++) {
              if (!vals[i]) continue;
              const segPin = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'DP'][i % 8];
              const lum = lumBySeg.get(segPin);
              if (lum !== undefined) vals[i] = vals[i] * lum;
            }
          }
        }
        const seg7Burned = burnedLeds.has(part.id);
        markBurned(part.id, el, seg7Burned, BURN_NOTE.led);
        // Grillé : NE PLUS réassigner `values` (une array neuve à chaque tick
        // re-rendrait le composant en boucle et RELANCERAIT l'animation de
        // l'explosion depuis son 1er keyframe → figée minuscule). On l'éteint
        // une seule fois, puis on laisse le composant stable (comme la LED).
        if (seg7Burned) {
          if ((el.values as number[] | undefined)?.some((v) => v)) {
            el.values = vals.map(() => 0);
          }
        } else {
          el.values = vals;
        }
        break;
      }
      case 'led-bar': {
        const vals = ledBarState(editor.diagram, part.id, read);
        // Même physique que la LED simple, LED par LED de la barre : une seule
        // en sur-courant grille toute la barre.
        if (!burnedLeds.has(part.id)) {
          const vs = isPicoBoard(board) ? 3.3 : 5;
          for (let i = 0; i < vals.length; i++) {
            if (!vals[i]) continue;
            const elec = ledElectrical(
              ledBarSeriesOhms(editor.diagram, part.id, i), vs, part.attrs?.color ?? 'red'
            );
            if (elec.overCurrent) {
              burnedLeds.add(part.id);
              break;
            }
            vals[i] = vals[i] * elec.lum;
          }
        }
        const barBurned = burnedLeds.has(part.id);
        markBurned(part.id, el, barBurned, BURN_NOTE.led);
        // Grillé : idem 7 seg — on éteint une seule fois puis on laisse stable,
        // sinon une array neuve à chaque tick relance l'animation d'explosion.
        if (barBurned) {
          if ((el.values as number[] | undefined)?.some((v) => v)) {
            el.values = vals.map(() => 0);
          }
        } else {
          el.values = vals;
        }
        break;
      }
      case 'servo': {
        // Angle réel d'après la largeur d'impulsion mesurée, interpolée entre
        // les impulsions 0°/180° du composant (défaut 500-2500 µs, datasheet
        // SG90 ; réglables dans l'inspecteur — lib Servo Arduino : 544-2400).
        // Repli sur 0/90° si la mesure n'est pas disponible (broche non encore
        // pilotée, moteur sans mesure d'impulsion).
        const pin = servoTargets.get(part.id);
        if (!pin) break;
        const us = engine.readPulseUs?.(pin) ?? 0;
        let angle: number;
        if (us > 0) {
          angle = servoAngleUs(us, part.attrs);
        } else {
          angle = engine.readDigital(pin) ? 90 : 0;
        }
        // En mouvement (angle différent du dernier relevé) : le moteur tire
        // bien plus qu'à l'arrêt, asservissement seul.
        const precedent = servoAnglePrecedent.get(part.id);
        courantChargesA +=
          precedent !== undefined && Math.abs(angle - precedent) > 0.5
            ? COURANT_FORFAITAIRE_A.servoMouvement
            : COURANT_FORFAITAIRE_A.servoRepos;
        servoAnglePrecedent.set(part.id, angle);
        el.angle = angle;
        break;
      }
      case 'patte': {
        // 2 articulations indépendantes (coxa, patella) : même mesure d'impulsion
        // que le servo simple, appliquée séparément à chacune.
        const bind = patteTargets.get(part.id);
        if (!bind) break;
        const angleFor = (pin: string | null): number | undefined => {
          if (!pin) return undefined;
          const us = engine!.readPulseUs?.(pin) ?? 0;
          if (us > 0) return servoAngleUs(us, part.attrs);
          return engine!.readDigital(pin) ? 90 : 0;
        };
        const coxa = angleFor(bind.coxa);
        const patella = angleFor(bind.patella);
        if (coxa !== undefined) el.coxaAngle = coxa;
        if (patella !== undefined) el.patellaAngle = patella;
        break;
      }
      case 'fan': {
        // Physique stricte : le ventilateur ne tourne que si la source atteinte
        // peut fournir son courant nominal sous une tension suffisante. Une
        // broche de carte (40 mA) est très loin du compte pour un moteur de
        // 850 mA : il faut une alimentation, comme sur la table de câblage.
        const circ = fanCircuit(
          editor.diagram,
          part.id,
          isPicoBoard(board) ? 3.3 : 5,
          psuLiveVolts,
          liveVariableOhms
        );
        // Commande en PWM : c'est le rapport cyclique, pas le niveau instantané,
        // qui fixe la tension moyenne aux bornes du moteur.
        const lu =
          circ?.mcuPin && engine.pulseActive?.(circ.mcuPin)
            ? engine.readPwmDuty?.(circ.mcuPin) ?? 1
            : circ?.mcuPin
              ? engine.readDigital(circ.mcuPin)
                ? 1
                : 0
              : 1;
        // Montage en puits (rail → ventilateur → broche) : alimenté broche BASSE.
        const duty = circ?.mcuSink ? 1 - lu : lu;
        const rated = Number(part.attrs?.voltage) || 5;
        const amps = Number(part.attrs?.current) || 0.85;
        const st = fanSpeed(circ, rated, amps, duty);
        if (circ?.byBoard) courantChargesA += Math.min(st.amps, circ.supplyAmps);
        el.speed = st.speed * FAN_NOMINAL_TURNS_PER_S;
        // Source trop faible : erreur dite à l'élève, cadre rouge sur le
        // ventilateur. Le cadre reste tant que le montage n'est pas repris : une
        // broche qui repasse à l'état inactif (clignotement) ne le corrige pas,
        // et le message ne repart pas à chaque cycle.
        if (st.starved && !fanStarved.has(part.id)) {
          fanStarved.add(part.id);
          const besoin = mA(st.amps);
          const dispo = mA(circ?.supplyAmps ?? 0);
          const parBroche = circ?.mcuPin != null;
          signalerMessage(`${t(parBroche ? 'A board pin cannot power a fan' : 'The supply cannot deliver the fan current')}${t(': **{0} mA** drawn, **{1} mA** available', besoin, dispo)} (${part.id})`);
          editor.setFaulty(
            part.id,
            true,
            parBroche
              ? t('A board pin delivers **{1} mA** at most, far too little for this fan, which draws **{0} mA**: it does not turn. Power it from a power supply, switched by a transistor.', besoin, dispo)
              : t('The supply delivers **{1} mA** at most, but this fan draws **{0} mA**: it does not turn. Use a power supply able to deliver it.', besoin, dispo)
          );
        } else if (fanStarved.has(part.id) && (!circ || st.speed > 0)) {
          fanStarved.delete(part.id);
          editor.setFaulty(part.id, false);
        }
        break;
      }
      case 'motor': {
        // Tout est déjà calculé pour la frame (vitesse, défauts, casse) par
        // reportMotorFaults : ici on ne fait que montrer le régime. Un moteur
        // grillé est figé — l'explosion a remplacé la rotation.
        const st = motorFrame.get(part.id);
        const speed = st && !burnedMotors.has(part.id) ? st.speed : 0;
        // Une pompe montre son DÉBIT (l'eau dans les tuyaux), pas une rotation.
        if (partDef(part.type).custom?.pump) el.flow = speed;
        else if (partDef(part.type).custom?.lightStrip) el.lit = speed > 0;
        else el.speed = speed * MOTOR_NOMINAL_TURNS_PER_S;
        break;
      }
      case 'i2c-lcd': {
        // Texte décodé affiché sur le LCD. En I²C : Lcd1602Device (bus décodé) ;
        // en parallèle (pins=full) : readLcdParallel (RS/E/données décodés par le
        // moteur). Composant perso (kablix-custom-part) → setLcd superpose le texte
        // sur le dessin. Élément kablix-lcd1602 → on alimente directement son
        // écran natif (text).
        const parallel = (part.attrs?.pins ?? 'i2c') === 'full';
        const dev = i2cDevices.get(part.id);
        const lines = parallel
          ? engine.readLcdParallel?.(part.id) ?? null
          : dev instanceof Lcd1602Device
            ? dev.text
            : null;
        if (lines) {
          courantChargesA += COURANT_FORFAITAIRE_A.ecran;
          // `bind(el)` : méthode extraite sans son `this` (même piège que setPixel).
          const setLcd = (
            el.setLcd as
              | ((lines: string[], rect: { x: number; y: number; w: number; h: number }) => void)
              | undefined
          )?.bind(el);
          if (setLcd) {
            setLcd(lines, lcdScreenRect(part, def.custom?.svg));
          } else {
            (el as unknown as { text?: string }).text = lines.join('\n');
          }
          const light = lcdLights.get(part.id);
          if (light) {
            // Fond jamais tout à fait noir : écran non éclairé, encore visible.
            const ms = engine.simulatedMs?.() ?? performance.now();
            const rgb = backlightAt(light.light(), ms).map((v) => Math.round(44 + (v * 211) / 255));
            (el as unknown as { backlight?: string }).backlight = `rgb(${rgb.join(', ')})`;
          }
        }
        break;
      }
      case 'i2c-oled': {
        // Tampon GDDRAM décodé → image de l'écran OLED (blanc sur noir). Composant
        // unique I²C/SPI (attrs.pins, cf. catalog.mts) : en mode spi le périphérique
        // simulé est dans spiOledDevices, pas i2cDevices.
        const dev = part.attrs?.pins === 'spi' ? spiOledDevices.get(part.id) : i2cDevices.get(part.id);
        if (dev instanceof Ssd1306Device) {
          courantChargesA += COURANT_FORFAITAIRE_A.ecran;
          renderOled(el as unknown as { imageData?: ImageData; redraw?: () => void }, dev);
        }
        break;
      }
      case 'spi-oled': {
        // Écran OLED SPI : tampon décodé du bus SPI → image.
        const dev = spiOledDevices.get(part.id);
        if (dev) {
          courantChargesA += COURANT_FORFAITAIRE_A.ecran;
          renderOled(el as unknown as { imageData?: ImageData; redraw?: () => void }, dev);
        }
        break;
      }
      case 'spi-tft': {
        // Écran TFT couleur ILI9341 : image RGBA → canvas de l'élément (dessin natif).
        const dev = spiTftDevices.get(part.id);
        if (dev) {
          courantChargesA += COURANT_FORFAITAIRE_A.ecran;
          renderTft(el as unknown as { canvas?: HTMLCanvasElement | null }, dev);
        }
        break;
      }
      case 'spi-sd':
        break; // carte SD : pas de rendu (répondeur de protocole seulement)
      case 'neopixel': {
        // Couleurs décodées de la chaîne WS2812 → LED de l'élément. En série,
        // chacun prend sa TRANCHE dans la trame commune (rang de sa 1re LED).
        const t = neopixelTargets.get(part.id);
        const all = t ? engine.readNeopixel?.(t.pin) ?? [] : [];
        const colors = t ? all.slice(t.offset, t.offset + t.count) : [];
        // Chaque LED tire au prorata de sa luminosité (255 = plein courant).
        for (const c of colors) courantChargesA += COURANT_FORFAITAIRE_A.neopixelParLed * (Math.max(c.r, c.g, c.b) / 255);
        renderNeopixel(part.type, el, colors, part.attrs);
        break;
      }
      case 'mcu':
        // LED embarquée : GP25 sur les Pico, D13 (`LED_BUILTIN`) sur les
        // cartes AVR — plus la LED verte « ON », allumée dès que la carte tourne
        // (v203 : les cartes Arduino n'avaient AUCUNE LED animée, un blink sans
        // LED câblée ne montrait donc rien du tout).
        if (def.board && isPicoBoard(def.board)) {
          el.ledPower = engine.readDigital('GP25');
        } else {
          el.led13 = engine.readDigital('13');
          el.ledPower = true;
        }
        break;
    }
    // Capteurs actifs sans rendu propre dans ce commutateur (le fork du
    // composant fait son propre rendu) : ils tirent quand même leur courant du
    // rail de la carte tant qu'ils sont câblés — comparateur/puce du module
    // toujours sous tension, pas seulement pendant une mesure.
    if (
      def.kind === 'ultrasonic' ||
      def.kind === 'hall' ||
      def.kind === 'ao-do-sensor' ||
      def.kind === 'onewire-temp' ||
      def.kind === 'i2c-pwm'
    ) {
      courantChargesA += COURANT_FORFAITAIRE_A.capteurActif;
    }
    } catch (err) {
      console.error('refreshVisuals', part.type, err);
    }
    // Projecteur DMX512 : ses quatre canaux à partir de son adresse (rouge,
    // vert, bleu, effets) colorent le groupe « LED » du dessin. Le composant
    // vient de la bibliothèque (.kompix) : c'est le montage, pas l'élément, qui
    // lui donne un sens — d'où le pilotage ici plutôt que dans un fork.
    const dmx = dmxTargets.get(part.id);
    if (dmx && el && 'setGroupColor' in el) {
      const u = engine.readDmx?.(dmx.pin) ?? null;
      const canal = (i: number): number => u?.[dmx.address + i] ?? 0;
      const [r, g, b] = spotLight(canal(0), canal(1), canal(2), canal(3), engine.simulatedMs?.() ?? 0);
      const glow = Math.max(r, g, b) / 255;
      (el as unknown as { setGroupColor(id: string, color: string | null, glow?: number): void })
        .setGroupColor('LED', glow > 0 ? `rgb(${r},${g},${b})` : null, glow);
    }
    // Branchement du behavior embarqué (si présent et pas encore attaché).
    if (def.custom && el && !elementsWithBehavior.has(el)) {
      const module = getBehaviorModule(part.type);
      if (module && 'injectBehavior' in el) {
        const readPin = (name: string): 0 | 1 => engine!.readDigital(name) ? 1 : 0;
        const writePin = (name: string, value: 0 | 1): void => engine!.setInput(name, value === 1);
        // init() est du code tiers : marquer l'élément AVANT de l'appeler, sinon
        // un init fautif serait retenté à chaque image.
        elementsWithBehavior.add(el);
        try {
          (el as any).injectBehavior(module, readPin, writePin);
        } catch (err) {
          console.error('behavior init', part.type, err);
        }
      }
    }
  }
  // Seconde passe : les sorties PCA9685 priment sur l'état « hors-net » des cibles.
  applyPca9685();
  applyAraignee();
  majConsommation();
}

/**
 * Courant de la carte et charge consommée, tracés au traceur (feuille de
 * route n° 1). Deux courbes « silencieuses » : elles n'ouvrent pas le panneau
 * toutes seules — chaque lancement le ferait sinon —, elles attendent qu'on le
 * regarde. Arrondies au dixième de mA et au millième de mAh : le tracé en
 * escalier n'ajoute alors un point que quand la valeur bouge vraiment.
 */
function majConsommation(): void {
  if (!engine?.simulatedMs) return;
  const m = compteurConso.pas(board, engine.simulatedMs(), engine.sleepMs?.() ?? 0, courantChargesA);
  const simMs = engine.simulatedMs();
  consoMoyenneA = simMs > 0 ? (m.chargeAh * 3_600_000) / simMs : null;
  // Sans carte posée sur le schéma, il n'y a rien à mesurer : le moteur tourne
  // à vide (simulation sans code) sur un Uno par défaut, dont le courant ne doit
  // ni se tracer ni vider la pile posée seule (Frank, 03/10).
  const carte = editor.diagram.parts.some((p) => partDef(p.type).kind === 'mcu');
  if (carte) {
    plotter.probe(t('Board current'), Math.round(m.courantA * 10_000) / 10, 'mA', true);
    plotter.probe(t('Charge used'), Math.round(m.chargeAh * 1_000_000) / 1000, 'mAh', true, 'line');
  }
  majBatteries(m.courantA, m.dtMs);
  majBatterieAraignee(m.dtMs);
}

/**
 * Batteries (feuille de route n° 2) : chacune se vide de ce qu'elle débite —
 * ses charges directes (psuLoadAmps), plus la carte entière quand c'est elle qui
 * l'alimente (VIN, 5V, VSYS, VBUS). La jauge du dessin suit la charge, le
 * traceur montre la charge et l'autonomie au courant du moment. Vide alors
 * qu'elle fait tourner la carte : la carte s'éteint, la simulation s'arrête et
 * dit au bout de combien de temps de programme.
 */
function refusAlimentation(): string | null {
  const alim = alimentationDeLaCarte(editor.diagram);
  const plage = alim ? PLAGES_ENTREE[alim.broche] : undefined;
  if (!alim || !plage) return null;
  const part = editor.diagram.parts.find((p) => p.id === alim.psuId);
  if (!part) return null;
  const def = partDef(part.type);
  // Seules les batteries (capacité) sont contrôlées, comme dans majBatteries :
  // l'alim de laboratoire se règle à la main pendant la simulation.
  // Attributs par défaut du composant sous ceux de l'instance.
  const attrs = { ...def.attrs, ...part.attrs };
  if (attrs.capacity === undefined && attrs[`${PARAM_ATTR_PREFIX}capacity`] === undefined) return null;
  const battery = def.custom?.battery;
  const volts = battery ? tensionBatterie(battery, 1) : Number(attrs.voltage ?? 5) || 5;
  if (volts >= plage.min && volts <= plage.max) return null;
  // Sur-tension sur une entrée SANS régulateur protecteur (VSYS/VBUS) : pas de
  // refus ici, la carte démarre et grille — majBatteries() s'en charge (Frank,
  // todo : « la pile 9 V devrait détruire la carte », pas juste l'empêcher
  // de démarrer comme sur VIN/5V, protégées par leur régulateur).
  if (volts > plage.max && ENTREES_NON_PROTEGEES.has(alim.broche)) return null;
  const nombre = (v: number): string => v.toLocaleString(locale(), { maximumFractionDigits: 1 });
  return t('The board does not start: {0} gives {1} V on {2}, which needs {3} to {4} V.',
    part.id, nombre(volts), alim.broche, nombre(plage.min), nombre(plage.max));
}

// Power bank : `capacity` (mAh) est l'étiquette commerciale, celle de la
// cellule Li-ion interne à 3,7 V — pas la capacité utile en 5 V. Le
// convertisseur boost qui régule la sortie a un rendement (Frank : 85 %) ;
// la capacité utile en Ah à 5 V se réduit d'autant (conservation de l'énergie).
const RENDEMENT_BOOST_POWERBANK = 0.85;
const TENSION_CELLULE_LIION = 3.7;

// Batterie IMPLICITE de l'araignée (v2026.9.8) : le robot reste `pinless`,
// rien à câbler, mais elle se décharge pour de vrai, comme un Power bank
// standard (mêmes défauts 5000 mAh / 5 V / boost 85 %) — jamais reliée au
// reste du schéma (pas d'`alimentationDeLaCarte`, pas de coupure du montage).
// Courant forfaitaire (pas de modèle par charge, cf. todo « tous les
// composants participent-ils » ⏳) : Pico W éveillée (23 mA) + PCA9685
// (~10 mA) + 8 servos SG90 dont la moitié en mouvement en moyenne (~150 mA
// pièce) ≈ 0,5 A en fonctionnement.
const ARAIGNEE_CAPACITY_MAH = 5000;
const ARAIGNEE_VOLTAGE = 5;
const ARAIGNEE_COURANT_A = 0.5;

/** Temps de lecture imposé avant de pouvoir fermer la mise en garde, en secondes. */
const MISE_EN_GARDE_LECTURE_S = 15;
/**
 * Piles explosées et signature des fils au moment de l'explosion. Elles restent
 * « grillées » à l'écran, arrêt compris, pour qu'on voie ce qui s'est passé ;
 * dès qu'on touche aux fils ou qu'on supprime la pile, le marquage s'efface et
 * on peut recâbler (Frank, 03/10 : « une fois la pile explosée on ne peut plus
 * la recabler »).
 */
const pilesExplosees = new Set<string>();
let filsALExplosion = '';
const signatureFils = (): string =>
  JSON.stringify(editor.diagram.wires.map((w) => [w.id, w.a, w.b]))
  + editor.diagram.parts.map((p) => p.id).join(',');

function effacerPilesExplosees(): void {
  for (const id of pilesExplosees) {
    const el = editor.elementOf(id);
    if (el) markBurned(id, el as unknown as Record<string, unknown>, false);
    else editor.setBurned(id, false);
    editor.setFaulty(id, false);
    burnNotes.delete(id);
  }
  pilesExplosees.clear();
}

let miseEnGardeTimer: ReturnType<typeof setInterval> | undefined;
/** Garde le clavier hors du montage tant que la mise en garde est ouverte. */
const bloquerClavier = (e: KeyboardEvent): void => {
  if (e.key === 'Tab') return;
  e.preventDefault();
  e.stopPropagation();
};

/**
 * Page de mise en garde « piles et batteries », ouverte à CHAQUE court-circuit
 * de pile (Frank, 02/10). Modale : elle recouvre le montage et son bouton ne
 * s'active qu'après `MISE_EN_GARDE_LECTURE_S` secondes de lecture.
 */
function ouvrirMiseEnGardePiles(batterieId: string): void {
  const fenetre = document.getElementById('battery-warning');
  const cause = document.getElementById('battery-warning-cause');
  const bouton = document.getElementById('battery-warning-close') as HTMLButtonElement | null;
  if (!fenetre || !cause || !bouton) return;
  cause.textContent = t('{0} was short-circuited: its + is wired straight to its −.', batterieId);
  fenetre.hidden = false;
  document.addEventListener('keydown', bloquerClavier, true);
  clearInterval(miseEnGardeTimer);
  let reste = MISE_EN_GARDE_LECTURE_S;
  const majBouton = (): void => {
    bouton.disabled = reste > 0;
    bouton.textContent = reste > 0 ? t('Please read ({0} s)', reste) : t('I have read this');
  };
  majBouton();
  miseEnGardeTimer = setInterval(() => {
    reste -= 1;
    majBouton();
    if (reste <= 0) {
      clearInterval(miseEnGardeTimer);
      bouton.focus();
    }
  }, 1000);
  bouton.onclick = () => {
    if (reste > 0) return;
    fenetre.hidden = true;
    document.removeEventListener('keydown', bloquerClavier, true);
  };
}

function majBatteries(courantCarteA: number, dtMs: number): void {
  const alim = alimentationDeLaCarte(editor.diagram);
  const nombre = (v: number): string => v.toLocaleString(locale(), { maximumFractionDigits: 1 });
  for (const part of editor.diagram.parts) {
    const def = partDef(part.type);
    if (def.kind !== 'psu') continue;
    // Une BATTERIE a une capacité : Power bank (`capacity`), pile de
    // bibliothèque (paramètre `prm_capacity`). L'alim de laboratoire n'en a pas.
    const attrs = { ...def.attrs, ...part.attrs };
    const capacite = attrs.capacity ?? attrs[`${PARAM_ATTR_PREFIX}capacity`];
    if (capacite === undefined) continue;
    const battery = def.custom?.battery;
    const nominale = Number(attrs.voltage ?? 5) || 5;
    // Power bank : capacité déclarée côté cellule 3,7 V → capacité utile en Ah
    // à la tension de sortie, réduite par le rendement du boost.
    const capaciteAh = part.type === 'powerbank'
      ? Math.max(0.001,
        (Number(capacite) / 1000 * TENSION_CELLULE_LIION * RENDEMENT_BOOST_POWERBANK) / nominale || 0.001)
      : Math.max(0.001, Number(capacite) / 1000 || 0.001);
    // Tension au début de la tranche : une pile baisse avec sa charge, le
    // Power bank tient ses 5 V régulés jusqu'au bout.
    const avantAh = chargesBatteries.get(part.id) ?? capaciteAh;
    const volts = avantAh <= 0 ? 0 : battery ? tensionBatterie(battery, avantAh / capaciteAh) : nominale;
    // Court-circuit : la pile explose, la simulation s'arrête, la mise en garde
    // s'ouvre (Frank, 02/10). Comme pour la carte détruite, le marquage « grillé »
    // vient APRÈS stopRun, qui remet les composants à neuf.
    if (avantAh > 0 && psuCourtCircuit(editor.diagram, part.id, liveVariableOhms)) {
      const batterieId = part.id;
      stopRun();
      const el = editor.elementOf(batterieId);
      if (el) markBurned(batterieId, el, true, BURN_NOTE.batteryShort);
      pilesExplosees.add(batterieId);
      filsALExplosion = signatureFils();
      ouvrirMiseEnGardePiles(batterieId);
      return;
    }
    const alimenteLaCarte = alim?.psuId === part.id;
    const courantA = (volts > 0 ? psuLoadAmps(editor.diagram, part.id, volts, liveVariableOhms) : 0)
      + (alimenteLaCarte ? courantCarteA : 0);
    const restantAh = decharger(avantAh, courantA, dtMs);
    chargesBatteries.set(part.id, restantAh);
    const sortie = restantAh <= 0 ? 0 : battery ? tensionBatterie(battery, restantAh / capaciteAh) : nominale;
    const el = editor.elementOf(part.id) as unknown as { charge?: number; volts?: number } | null;
    if (el) {
      el.charge = restantAh / capaciteAh;
      // Tension de sortie relue par tout le modèle (psuLiveVolts) : vide, elle
      // tombe à 0 et ce que la batterie alimente directement s'éteint avec elle.
      el.volts = battery || restantAh <= 0 ? sortie : undefined;
    }
    plotter.probe(t('{0}: charge', part.id), Math.round((restantAh / capaciteAh) * 1000) / 10, '%', true, 'line');
    if (battery) plotter.probe(t('{0}: voltage', part.id), Math.round(sortie * 100) / 100, 'V', true, 'line');
    let lisseur = lisseursBatteries.get(part.id);
    if (!lisseur) lisseursBatteries.set(part.id, (lisseur = new LisseurCourant()));
    const h = autonomieH(restantAh, lisseur.pas(courantA, dtMs));
    if (Number.isFinite(h)) plotter.probe(t('{0}: battery life', part.id), Math.round(h * 100) / 100, 'h', true, 'line');
    // Alerte charge basse : une seule fois par franchissement du seuil, la
    // batterie vide (restantAh <= 0) a déjà son propre message plus bas.
    if (restantAh > 0 && restantAh / capaciteAh < 0.15) {
      if (!alerteesChargeBasse.has(part.id)) {
        alerteesChargeBasse.add(part.id);
        signalerMessage(t('{0}: battery is running low ({1} %)', part.id, Math.round((restantAh / capaciteAh) * 1000) / 10));
      }
    } else {
      alerteesChargeBasse.delete(part.id);
    }
    if (!alimenteLaCarte || !engine) continue;
    if (restantAh <= 0) {
      const duree = formatDureeProgramme(engine.simulatedMs?.() ?? 0);
      stopRun();
      setStatus(t('{0} is empty: the board switched off after {1} of program.', part.id, duree));
      return;
    }
    // L'entrée de la carte a sa plage : une CR2032 (3 V) ne fait pas tourner
    // une Uno, une LiPo (4,2 V) ne passe pas le régulateur de VIN, une pile de
    // 9 V grillerait le VSYS d'une Pico — la carte refuse de démarrer. Une pile
    // qui s'use peut aussi passer SOUS le seuil en cours de route : la carte
    // s'éteint alors (4 × AA sur VIN, sous 6,2 V).
    const plage = PLAGES_ENTREE[alim!.broche];
    if (!plage) continue;
    if (sortie >= plage.min && sortie <= plage.max) {
      carteDemarree = true;
      continue;
    }
    // Sur-tension : contrairement au sous-tension (la carte refuse juste de
    // démarrer, ou s'éteint proprement une fois lancée), une entrée SANS
    // régulateur (VSYS/VBUS d'une Pico) laisse passer le surplus jusqu'au
    // silicium — une pile 9 V dessus grille la carte pour de bon, comme en
    // salle de TP (Frank, todo : « devrait la détruire »).
    if (sortie > plage.max) {
      burnedBoards.add(alim!.boardPartId);
      // La carte est morte : la simulation s'arrête. C'est `stopRun` qui remet
      // les composants à neuf (resetVisuals) et vide les cadres de défaut : le
      // marquage « grillé » se pose donc APRÈS, sur la carte redessinée — sans
      // quoi ni l'explosion ni l'explication n'apparaissaient (Frank, 02/10 :
      // « montrer l'explosion, le message sur le montage, pas dans la barre
      // d'état »). Il tient jusqu'au prochain lancement.
      const boardId = alim!.boardPartId;
      stopRun();
      const boardEl = editor.elementOf(boardId);
      if (boardEl) {
        markBurned(boardId, boardEl, true, BURN_NOTE.boardBattery,
          part.id, nombre(sortie), alim!.broche, nombre(plage.max));
      }
      return;
    }
    const msg = !carteDemarree
      ? t('The board does not start: {0} gives {1} V on {2}, which needs {3} to {4} V.',
        part.id, nombre(sortie), alim!.broche, nombre(plage.min), nombre(plage.max))
      : t('{0} dropped to {1} V: the board switched off after {2} of program ({3} needs at least {4} V).',
        part.id, nombre(sortie), formatDureeProgramme(engine.simulatedMs?.() ?? 0), alim!.broche, nombre(plage.min));
    stopRun();
    setStatus(msg);
    return;
  }
}

/**
 * Batterie implicite de l'araignée : se décharge de sa propre consommation
 * forfaitaire (constantes ARAIGNEE_*), jamais reliée au reste du schéma —
 * pas de `alimentationDeLaCarte`, pas de coupure du montage quand elle est
 * vide. Même jauge/tension/autonomie sondées au traceur que les vraies PSU.
 */
function majBatterieAraignee(dtMs: number): void {
  const capaciteAh = Math.max(0.001,
    (ARAIGNEE_CAPACITY_MAH / 1000 * TENSION_CELLULE_LIION * RENDEMENT_BOOST_POWERBANK) / ARAIGNEE_VOLTAGE);
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'araignee') continue;
    const avantAh = chargesBatteries.get(part.id) ?? capaciteAh;
    const restantAh = decharger(avantAh, avantAh > 0 ? ARAIGNEE_COURANT_A : 0, dtMs);
    chargesBatteries.set(part.id, restantAh);
    plotter.probe(t('{0}: charge', part.id), Math.round((restantAh / capaciteAh) * 1000) / 10, '%', true, 'line');
    const h = autonomieH(restantAh, ARAIGNEE_COURANT_A);
    if (Number.isFinite(h)) plotter.probe(t('{0}: battery life', part.id), Math.round(h * 100) / 100, 'h', true, 'line');
    if (restantAh > 0 && restantAh / capaciteAh < 0.15) {
      if (!alerteesChargeBasse.has(part.id)) {
        alerteesChargeBasse.add(part.id);
        signalerMessage(t('{0}: battery is running low ({1} %)', part.id, Math.round((restantAh / capaciteAh) * 1000) / 10));
      }
    } else {
      alerteesChargeBasse.delete(part.id);
    }
  }
}

/** Durée de programme lisible : « 12,4 s », « 3 min 20 s », « 2 h 05 min ». */
function formatDureeProgramme(ms: number): string {
  const s = ms / 1000;
  if (s < 60) return `${s.toLocaleString(locale(), { maximumFractionDigits: 1 })} s`;
  const min = Math.floor(s / 60);
  if (min < 60) return `${min} min ${String(Math.round(s % 60)).padStart(2, '0')} s`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`;
}

/**
 * Durée d'appui minimale (ms). Un clic très bref émet press puis release dans la
 * même frame : le balayage du firmware (clavier, anti-rebond d'un BP) peut le
 * manquer. On prolonge donc tout appui à au moins cette durée.
 */
const MIN_PRESS_MS = 150;

/**
 * Enrobe une paire enfoncer/relâcher pour garantir `MIN_PRESS_MS` : un relâcher
 * trop précoce est différé. Un nouvel appui annule le relâcher en attente.
 */
function minHoldPress(
  onDown: () => void,
  onUp: () => void
): { press: () => void; release: () => void; cancel: () => void } {
  let downAt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const clear = (): void => {
    if (timer) {
      clearTimeout(timer);
      timer = undefined;
    }
  };
  return {
    press: () => {
      clear();
      downAt = performance.now();
      onDown();
    },
    release: () => {
      const wait = Math.max(0, MIN_PRESS_MS - (performance.now() - downAt));
      if (wait === 0) {
        onUp();
        return;
      }
      timer = setTimeout(() => {
        timer = undefined;
        onUp();
      }, wait);
    },
    cancel: clear,
  };
}

// --- Liaison des entrées (boutons, potentiomètres) ---------------------------
/** Retire les écouteurs posés par `bindInputs` ; un retrait qui lève n'arrête pas les suivants. */
function retirerEntrees(): void {
  for (const remove of inputRemovers) {
    try {
      remove();
    } catch (err) {
      console.error('Kablix : retrait d\'écouteur', err);
    }
  }
  inputRemovers = [];
}

function bindInputs(nouvelleMesure = false): void {
  retirerEntrees();
  if (!engine) return;

  // Broches à mesurer en largeur d'impulsion : servo (angle réel) + buzzer
  // (fréquence du son). Une seule liste pour le moniteur du moteur.
  const buzzers = buzzerBindings(editor.diagram);
  buzzerTargets = new Map(buzzers.map((b) => [b.partId, b.mcuPin]));
  // LED RGB : les canaux sont aussi surveillés pour mesurer le rapport cyclique
  // (PWM) — sinon la LED clignoterait au rythme de l'échantillonnage.
  const rgbLeds = rgbLedBindings(editor.diagram);
  rgbLedTargets = new Map(rgbLeds.map((b) => [b.partId, { r: b.r, g: b.g, b: b.b }]));
  const sevenSegs = sevenSegmentBindings(editor.diagram);
  sevenSegTargets = new Map(sevenSegs.map((b) => [b.partId, b.segments]));
  // Multiplexés (≥ 2 chiffres) : broches résolues une fois pour l'échantillonnage
  // haute fréquence du latch (cf. sampleSevenSegLatches).
  sevenSegMux = sevenSegmentMuxBindings(editor.diagram);
  sevenSegLatch = new Map();
  // Moteur déporté : l'échantillonnage part AVEC les broches. Vu de la page,
  // `onUpdate` ne tombe qu'à chaque instantané (4 ms) alors qu'un chiffre n'est
  // éclairé que ~2 ms — la moitié des chiffres serait manquée.
  engine.setSevenSeg?.(sevenSegMux);
  // Broches mesurées en rapport cyclique : servo, buzzer, ventilateur, moteur,
  // LED (simple et RGB), 7 segments. La liste est bâtie par le modèle — un
  // composant absent de cette liste clignote au lieu de varier (cf.
  // pulseMonitorPins).
  engine.setPulseMonitors?.(
    pulseMonitorPins(editor.diagram, isPicoBoard(board) ? 3.3 : 5)
  );
  // Résistances extérieures contraires au rappel interne (10 kΩ à la masse et PULL_UP).
  engine.setNiveauxRappels?.(
    niveauxRappels(editor.diagram, isPicoBoard(board) ? 3.3 : 5, psuLiveVolts)
  );
  // Oscilloscopes : le moteur date front par front la broche que chacun regarde.
  scopeProbes = scopeProbePins(editor.diagram);
  scopeLevels.clear();
  scopeHeld.clear();
  engine.setScopeProbes?.(scopeProbes.map((q) => q.pin));
  // Oscilloscopes branchés sur un générateur BF : pas de front à dater, mais une
  // onde dont on a la formule — elle sera rééchantillonnée par image.
  scopeGbfs = scopeGbfSources(editor.diagram);
  scopeGbfDernier.clear();
  scopeGbfCharge.clear();
  // Générateurs câblés DROIT sur une broche : de quoi décider, image par image,
  // si l'amplitude réglée dépasse ce que la carte encaisse.
  gbfStress = gbfBoardStress(editor.diagram);
  // Analyseur logique : même chaîne de fronts datés, un plafond de journal plus
  // profond (une trame DMX fait déjà 10 000 fronts à elle seule). La capture
  // précédente est effacée : un nouveau lancement est une nouvelle mesure.
  // Un simple recâblage EN COURS de simulation (réglage de l'oscilloscope, mode
  // du multimètre, fil déplacé) garde la mesure : seul le lancement l'efface.
  if (nouvelleMesure) logicCapture = [];
  pousserVoiesLogiques();
  if (nouvelleMesure) vscode.postMessage({ type: 'analyseurDepart' });

  // Capteurs ultrason : distance ET température de l'air choisies EN SIMULATION
  // par les deux curseurs du composant (distance bornée par distancemin/distancemax
  // de l'inspecteur, température partant de l'attribut `temperature`). Chaque objet
  // sensor est muté en direct sur l'événement `input` — le moteur relit
  // `distanceCm`/`temperatureC` à chaque impulsion TRIG (même référence de tableau).
  const ultraSensors = ultrasonicBindings(editor.diagram).map((b) => {
    const part = editor.diagram.parts.find((p) => p.id === b.partId);
    const min = Number(part?.attrs?.distancemin ?? 2);
    const max = Number(part?.attrs?.distancemax ?? 400);
    const el = editor.elementOf(b.partId);
    // Distance de départ : valeur courante du composant, sinon milieu de la plage.
    const cur = el && Number.isFinite(Number(el.distance)) ? Number(el.distance) : (min + max) / 2;
    const temp = clampAirTemp(Number(part?.attrs?.temperature ?? DEFAULT_AIR_TEMP_C));
    const sensor = { trig: b.trig, echo: b.echo, distanceCm: cur, temperatureC: temp };
    if (el) {
      el.distance = cur; // synchronise le curseur avec la distance de départ
      el.temperature = temp; // idem pour le curseur de température
      const apply = () => {
        sensor.distanceCm = Number(el.distance ?? cur);
        sensor.temperatureC = clampAirTemp(Number(el.temperature ?? temp));
        // Muter l'objet suffit au moteur qui tourne DANS la page — il tient la
        // même référence. Sur son propre fil, il n'en a qu'une copie : il faut
        // lui repasser la liste, sinon la distance reste bloquée sur celle du
        // départ (20 cm lus à l'écran, curseur ignoré).
        engine?.setUltrasonic?.(ultraSensors);
      };
      el.addEventListener('input', apply);
      inputRemovers.push(() => el.removeEventListener('input', apply));
    }
    return sensor;
  });
  engine.setUltrasonic?.(ultraSensors);

  // Claviers matriciels : une touche enfoncée relie sa ligne et sa colonne. On
  // suit les touches enfoncées via les événements de l'élément (button-press /
  // button-release) ; le moteur tire à LOW le côté non piloté du contact, quel que
  // soit le sens du balayage (ligne pilotée ou colonne pilotée).
  const keypads: KeypadConfig[] = [];
  for (const b of keypadBindings(editor.diagram)) {
    const el = editor.elementOf(b.partId);
    const pressed = new Set<string>();
    if (el) {
      // Maintien minimal par touche : un appui bref est prolongé pour être vu par
      // le balayage du firmware (sinon une touche pressée/relâchée dans la même
      // frame n'est jamais détectée).
      const downAt = new Map<string, number>();
      const releaseTimers = new Map<string, ReturnType<typeof setTimeout>>();
      // Verrouillage Ctrl+clic (comme le bouton poussoir) : la touche reste
      // enfoncée jusqu'au prochain clic normal. L'élément Wokwi du clavier ne gère
      // pas le Ctrl natif, on le reproduit ici. `ctrlAtPress` retient l'état Ctrl
      // au moment de l'appui (les événements de l'élément ne le portent pas).
      const locked = new Set<string>();
      const ctrlAtPress = new Map<string, boolean>();
      let ctrlHeld = false;
      const onPointerDown = (ev: PointerEvent): void => {
        ctrlHeld = ev.ctrlKey || ev.metaKey;
      };
      el.addEventListener('pointerdown', onPointerDown, true); // capture : avant le mousedown de l'élément
      // Affiche/retire le rendu « enfoncé » d'une touche verrouillée (par son texte).
      const setVisual = (keyText: string | undefined, on: boolean): void => {
        if (!keyText) return;
        const node = el.shadowRoot?.querySelector(`[data-key-name="${keyText.toUpperCase()}"]`);
        node?.classList.toggle('pressed', on);
      };
      const applyKeys = (e: Event, add: boolean): void => {
        const d = (e as CustomEvent).detail as { row?: number; column?: number; key?: string };
        if (typeof d?.row !== 'number' || typeof d?.column !== 'number') return;
        const key = `${d.row},${d.column}`;
        const tm = releaseTimers.get(key);
        if (tm) {
          clearTimeout(tm);
          releaseTimers.delete(key);
        }
        if (add) {
          ctrlAtPress.set(key, ctrlHeld);
          downAt.set(key, performance.now());
          pressed.add(key); // partagé par référence avec le moteur
          return;
        }
        // Relâchement.
        if (ctrlAtPress.get(key)) {
          // Cycle Ctrl+clic → bascule le verrou de la touche.
          if (locked.has(key)) {
            locked.delete(key);
            pressed.delete(key);
            setVisual(d.key, false);
          } else {
            locked.add(key);
            pressed.add(key);
            setVisual(d.key, true); // reste visuellement enfoncée
          }
          return;
        }
        if (locked.has(key)) {
          // Clic normal sur une touche verrouillée → la libère.
          locked.delete(key);
          pressed.delete(key);
          setVisual(d.key, false);
          return;
        }
        // Relâchement normal, avec maintien minimal.
        const wait = Math.max(0, MIN_PRESS_MS - (performance.now() - (downAt.get(key) ?? 0)));
        if (wait === 0) {
          pressed.delete(key);
        } else {
          releaseTimers.set(
            key,
            setTimeout(() => {
              pressed.delete(key);
              releaseTimers.delete(key);
              engine?.syncKeypads?.();
            }, wait)
          );
        }
      };
      // `pressed` est partagé par référence, mais le moteur ne le relit qu'à un
      // front GPIO : en pause / pas à pas, ou si la ligne est déjà basse, la touche
      // n'était jamais vue. On force donc la réévaluation à chaque appui/relâchement.
      const update = (e: Event, add: boolean): void => {
        applyKeys(e, add);
        engine?.syncKeypads?.();
      };
      const onPress = (e: Event): void => update(e, true);
      const onRelease = (e: Event): void => update(e, false);
      el.addEventListener('button-press', onPress);
      el.addEventListener('button-release', onRelease);
      inputRemovers.push(() => {
        for (const tm of releaseTimers.values()) clearTimeout(tm);
        releaseTimers.clear();
        locked.clear();
        // Retire tout rendu « enfoncé » résiduel des touches verrouillées.
        el.shadowRoot?.querySelectorAll('.pressed').forEach((n) => n.classList.remove('pressed'));
        el.removeEventListener('pointerdown', onPointerDown, true);
        el.removeEventListener('button-press', onPress);
        el.removeEventListener('button-release', onRelease);
      });
    }
    keypads.push({ rows: b.rows, cols: b.cols, pressed });
  }
  engine.setKeypads?.(keypads);

  // Capteurs DHT22 (1-wire) : température/humidité réglées EN SIMULATION par les
  // deux curseurs du composant. On (re)pousse la liste au moteur à chaque
  // changement (`input`) pour un pilotage en direct.
  {
    const dhtBindings = dht22Bindings(editor.diagram);
    const dhtEls = dhtBindings.map((b) => {
      const el = editor.elementOf(b.partId);
      const part = editor.diagram.parts.find((p) => p.id === b.partId);
      if (el) {
        // Init depuis les attributs éventuels, sinon valeurs par défaut du composant.
        if (part?.attrs?.temperature) el.temperature = Number(part.attrs.temperature);
        if (part?.attrs?.humidity) el.humidity = Number(part.attrs.humidity);
      }
      return { pin: b.pin, el, model: b.model ?? 'dht22' };
    });
    const pushDht = () =>
      engine?.setDht22?.(
        dhtEls.map(({ pin, el, model }) => ({
          pin,
          temperatureC: Number(el?.temperature ?? 22),
          humidity: Number(el?.humidity ?? 50),
          model,
        }))
      );
    pushDht();
    for (const { el } of dhtEls) {
      if (!el) continue;
      el.addEventListener('input', pushDht);
      inputRemovers.push(() => el.removeEventListener('input', pushDht));
    }
  }

  // Capteurs DS18B20 (vrai 1-Wire Dallas) : température réglée EN SIMULATION par
  // le curseur du composant. Contrairement aux capteurs analogiques, la valeur ne
  // part PAS en `setAnalog` — elle nourrit l'automate de protocole, qui la code
  // en scratchpad quand le programme lui demande une conversion.
  {
    const dsBindings = ds18b20Bindings(editor.diagram);
    const dsEls = dsBindings.map((b) => ({
      id: b.partId,
      pin: b.pin,
      el: editor.elementOf(b.partId),
      ctrl: partDef(
        editor.diagram.parts.find((p) => p.id === b.partId)?.type ?? ''
      ).custom?.control,
    }));
    const pushDs = () =>
      engine?.setDs18b20?.(
        dsEls.map(({ id, pin, el, ctrl }) => ({
          id,
          pin,
          // `controlValue` porte la position du curseur ; à défaut (composant
          // sans contrôle, schéma ouvert hors simulation) on prend le milieu de
          // course déclaré, sinon 25 °C.
          temperatureC: Number(
            el?.controlValue ?? (ctrl ? ((ctrl.min ?? -55) + (ctrl.max ?? 125)) / 2 : 25)
          ),
        }))
      );
    pushDs();
    for (const { el } of dsEls) {
      if (!el) continue;
      el.addEventListener('input', pushDs);
      inputRemovers.push(() => el.removeEventListener('input', pushDs));
    }
  }

  // Chaînes NeoPixel (WS2812) : broche DIN décodée par le moteur. Les composants
  // câblés en série (DOUT → DIN) partagent UN décodeur — donc une entrée par
  // broche, longue de toute la chaîne — et chacun lit sa tranche de couleurs.
  const nps = neopixelBindings(editor.diagram);
  neopixelTargets = new Map(nps.map((b) => [b.partId, { pin: b.mcuPin, offset: b.offset, count: b.count }]));
  const perPin = new Map<string, NeopixelStripSpec>();
  for (const b of nps) {
    const cur = perPin.get(b.mcuPin);
    perPin.set(b.mcuPin, {
      pin: b.mcuPin,
      count: Math.max(cur?.count ?? 0, b.offset + b.count),
      // La tête de chaîne fixe l'ordre des couleurs ; la pause la plus longue l'emporte.
      order: cur ? cur.order : b.order,
      resetUs: Math.max(cur?.resetUs ?? 0, b.resetUs ?? 0) || undefined,
    });
  }
  const strips: NeopixelStripSpec[] = [...perPin.values()];
  // Rubans SPI : décodés par le bus matériel, lus sous un nom synthétique.
  for (const s of spiStripBindings(editor.diagram)) {
    const pin = `spi:${s.partId}`;
    neopixelTargets.set(s.partId, { pin, offset: 0, count: s.count });
    strips.push({ pin, count: s.count, order: s.order, spi: s.protocol });
  }
  engine.setNeopixels?.(strips);

  // Lignes DMX512 : le moteur décode les trames émises par l'UART matériel — la
  // couleur d'un projecteur se lit dans les canaux, jamais dans le niveau du fil
  // (250 kbauds = 4 µs par bit). Une seule broche TX peut alimenter plusieurs
  // projecteurs, chacun à son adresse.
  const dmxLinks = dmxBindings(editor.diagram);
  dmxTargets = new Map(dmxLinks.map((b) => [b.partId, { pin: b.mcuPin, address: b.address, channels: b.channels }]));
  engine.setDmx?.([...new Set(dmxLinks.map((b) => b.mcuPin))]);

  // Afficheurs LCD HD44780 en bus parallèle : RS/E/données décodés par le moteur.
  engine.setLcdParallel?.(
    lcdParallelBindings(editor.diagram).map((b) => ({
      id: b.partId,
      rs: b.rs,
      e: b.e,
      data: b.data,
      cols: b.cols,
      rows: b.rows,
    }))
  );

  // TOUS les boutons sont suivis, pas seulement ceux câblés sur une broche :
  // l'appui FERME un contact que le modèle prend en compte (courant, réseaux RC).
  heldButtons.clear();
  const buttonBind = new Map(buttonBindings(editor.diagram).map((b) => [b.partId, b]));
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'pushbutton') continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    // L'entrée suit directement l'état enfoncé du bouton. Montage courant
    // (bouton vers la masse) : appui = LOW, relâché = HIGH. Montage inverse
    // (bouton vers le plus, rappel à la masse) : c'est exactement le contraire —
    // `activeHigh` dit lequel des deux, et le repos est toujours l'inverse de
    // l'appui. Un clic simple est transitoire ; Ctrl+clic maintient le bouton
    // enfoncé (mode « sticky » natif de l'élément : aucun relâchement n'est
    // émis), ce qui permet de le laisser dans cet état pour déboguer.
    const bind = buttonBind.get(part.id);
    const mcuPin = bind?.mcuPin;
    const niveauAppui = bind?.activeHigh === true;
    if (mcuPin) engine.setInput(mcuPin, !niveauAppui); // au repos = l'inverse de l'appui
    // Appui prolongé d'au moins MIN_PRESS_MS : un clic bref reste vu par le firmware.
    const { press, release, cancel } = minHoldPress(
      () => {
        heldButtons.add(part.id);
        if (mcuPin) engine?.setInput(mcuPin, niveauAppui);
        queueRefresh(); // le contact fermé change le circuit dès maintenant
      },
      () => {
        heldButtons.delete(part.id);
        if (mcuPin) engine?.setInput(mcuPin, !niveauAppui);
        queueRefresh();
      }
    );
    el.addEventListener('button-press', press);
    el.addEventListener('button-release', release);
    inputRemovers.push(() => {
      cancel();
      heldButtons.delete(part.id);
      el.removeEventListener('button-press', press);
      el.removeEventListener('button-release', release);
    });
  }

  for (const binding of potBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (!el) continue;
    // Seul le potentiomètre À GLISSIÈRE avait son sens inversé (curseur vers la
    // masse → lecture forte) : on l'inverse. Le rotatif reste tel quel.
    const isSlide = editor.diagram.parts.find((p) => p.id === binding.partId)?.type === 'slide-pot';
    const apply = () => {
      const value = Number(el.value ?? 0);
      const max = Number(el.max ?? 100) || 100;
      const frac = value / max;
      // Sens de base (le modèle à glissière est inversé), puis inversion
      // supplémentaire si l'utilisateur a permuté VCC et GND sur les extrémités.
      let level = isSlide ? 1 - frac : frac;
      if (binding.inverted) level = 1 - level;
      engine?.setAnalog(binding.mcuPin, level);
    };
    apply(); // pousse la position actuelle au démarrage
    el.addEventListener('input', apply);
    inputRemovers.push(() => el.removeEventListener('input', apply));
  }

  // Interrupteur à glissière et fin de course : niveau lu selon la position
  // (voir slideSwitchBindings).
  for (const binding of slideSwitchBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (!el || !binding.levels) continue;
    const levels = binding.levels;
    const apply = () => {
      // value=0 → commun relié au côté 1 ; value=1 → au côté 3. Fin de course :
      // levier au repos → NC (côté 1), appuyé → NO (côté 3).
      const pos = binding.limit ? (el.switchOn ? 1 : 0) : Number(el.value ?? 0) === 0 ? 0 : 1;
      engine?.setInput(binding.mcuPin, levels[pos]);
    };
    apply();
    el.addEventListener('input', apply);
    inputRemovers.push(() => el.removeEventListener('input', apply));
  }

  // DIP switch : chaque canal fermé tire sa broche à LOW.
  for (const binding of dipSwitchBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (!el || binding.channel === undefined) continue;
    const apply = () => {
      const values = (el.values as number[]) ?? [];
      engine?.setInput(binding.mcuPin, !values[binding.channel! - 1]);
    };
    apply();
    el.addEventListener('switch-change', apply);
    inputRemovers.push(() => el.removeEventListener('switch-change', apply));
  }

  // Joystick analogique : axes en 0..1 (repos à 0,5) + bouton SEL actif bas.
  for (const binding of joystickBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (!el) continue;
    const apply = () => {
      if (binding.vert) engine?.setAnalog(binding.vert, (Number(el.yValue ?? 0) + 1) / 2);
      if (binding.horz) engine?.setAnalog(binding.horz, (Number(el.xValue ?? 0) + 1) / 2);
    };
    apply();
    el.addEventListener('input', apply);
    inputRemovers.push(() => el.removeEventListener('input', apply));
    if (binding.sel) {
      const selPin = binding.sel;
      engine.setInput(selPin, true);
      const { press, release, cancel } = minHoldPress(
        () => engine?.setInput(selPin, false),
        () => engine?.setInput(selPin, true)
      );
      el.addEventListener('button-press', press);
      el.addEventListener('button-release', release);
      inputRemovers.push(() => {
        cancel();
        el.removeEventListener('button-press', press);
        el.removeEventListener('button-release', release);
      });
    }
  }

  // Sources numériques :
  //   - inclinaison (tilt) : état piloté par le bouton de simulation (el.tilted),
  //     relu sur l'événement `input` ;
  //   - PIR : état = survol souris / Ctrl+clic (el.motion), relu à chaque frame ;
  //   - autres : état depuis l'attribut.
  motionTargets = [];
  for (const binding of digitalSourceBindings(editor.diagram)) {
    const part = editor.diagram.parts.find((p) => p.id === binding.partId);
    if (part?.type === 'tilt') {
      const el = editor.elementOf(binding.partId);
      const pin = binding.mcuPin;
      const apply = () => engine?.setInput(pin, Boolean(el?.tilted));
      apply();
      if (el) {
        el.addEventListener('input', apply);
        inputRemovers.push(() => el.removeEventListener('input', apply));
      }
    } else if (part?.type === 'pir') {
      const el = editor.elementOf(binding.partId);
      if (el) {
        engine.setInput(binding.mcuPin, Boolean(el.motion));
        motionTargets.push({ pin: binding.mcuPin, el, last: Boolean(el.motion) });
      }
    } else if (part && partDef(part.type).custom?.control?.type === 'switch') {
      // Composant personnalisé à interrupteur de simulation : état initial depuis
      // l'inspecteur, puis piloté en direct par l'interrupteur du composant.
      // Sortie à collecteur ouvert : on pose seulement l'état de départ, la sortie
      // elle-même est écrite par updateOpenDrain (alimentation, rappel au plus).
      const el = editor.elementOf(binding.partId);
      const pin = binding.mcuPin;
      const openDrain = Boolean(partDef(part.type).custom?.openDrain);
      if (el) {
        el.switchOn = part.attrs?.state === '1';
        if (!openDrain) {
          const apply = () => engine?.setInput(pin, Boolean(el.switchOn));
          apply();
          el.addEventListener('input', apply);
          inputRemovers.push(() => el.removeEventListener('input', apply));
        }
      }
    } else {
      engine.setInput(binding.mcuPin, part?.attrs?.state === '1');
    }
  }
  // Capteurs à effet Hall : le câblage (alimentation, rappel au plus) est résolu
  // ici une fois pour toutes — le schéma est figé pendant la simulation — mais
  // l'état (aimant, rappel interne) est relu à chaque frame (updateHall).
  hallTargets = [];
  hallFaults.clear();
  for (const binding of hallBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (el) hallTargets.push({ binding, el });
  }
  updateHall();
  // Idem pour les sorties à collecteur ouvert venues de la bibliothèque .kompix.
  openDrainTargets = [];
  openDrainFaults.clear();
  supplyChecks = [];
  supplyFaults.clear();
  supplyLastMs = 0;
  sensorVoltsMap.clear();
  thermalState.clear();
  thermalLastMs = 0;
  for (const binding of customOpenDrainBindings(editor.diagram)) {
    const el = editor.elementOf(binding.partId);
    if (el) openDrainTargets.push({ binding, el });
  }
  updateOpenDrain();

  pulseTargets = [];
  gbfTargets = [];
  // Les GBF se recensent sur les COMPOSANTS, pas sur les liaisons analogiques :
  // un générateur branché sur un oscilloscope n'a aucune entrée ADC en face,
  // mais il impose tout de même sa tension au montage.
  gbfParts = [];
  for (const part of editor.diagram.parts) {
    if (part.type !== 'gbf') continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    gbfParts.push({ partId: part.id, el });
    // Les boutons du dessin repoussent l'onde tout de suite : tourner un bouton
    // doit s'entendre sur le signal sans attendre l'image suivante. L'écoute est
    // posée ICI — sur le composant — et non sur la liaison ADC : sinon un GBF
    // branché sur un oscilloscope ne réagissait pas à ses propres boutons.
    const apply = (): void => updateGbfs();
    el.addEventListener('input', apply);
    inputRemovers.push(() => el.removeEventListener('input', apply));
  }
  // Capteur à tension propre (LM35A) NON relié à la carte : il n'a pas de liaison ADC,
  // mais sa sortie doit tout de même alimenter le montage (voltmètre, résistance).
  // Liaison sans broche (mcuPin vide) : le curseur pose la source, pas l'ADC.
  const liees = new Set(analogSourceBindings(editor.diagram).map((b) => b.partId));
  const libres = editor.diagram.parts
    .filter((p) => !liees.has(p.id) && partDef(p.type).kind === 'analog-source' && partDef(p.type).custom?.minSupply)
    .map((p) => ({ partId: p.id, mcuPin: '' }));
  for (const binding of [...analogSourceBindings(editor.diagram), ...libres]) {
    const part = editor.diagram.parts.find((p) => p.id === binding.partId);
    if (part?.type === 'heartbeat') {
      // Pouls : sortie dynamique (courbe cardiaque) générée dans la boucle de rendu.
      const el = editor.elementOf(binding.partId);
      if (el) {
        el.bpm = Number(part.attrs?.bpm ?? 72);
        pulseTargets.push({ pin: binding.mcuPin, el });
      }
      continue;
    }
    if (part?.type === 'gbf') {
      // Générateur BF : la sortie est une FORME D'ONDE, pas une valeur. Elle est
      // décrite au moteur (`kind: 'gbf'`), qui l'évalue à l'instant exact de la
      // conversion ADC — à 1 MHz une période dure 1 µs, une valeur posée par
      // image serait seize mille périodes en retard.
      const el = editor.elementOf(binding.partId);
      // L'écoute des boutons n'est PAS posée ici : elle l'est sur le composant,
      // au recensement de `gbfParts` juste au-dessus, qui couvre aussi les GBF
      // sans entrée ADC en face (oscilloscope seul).
      if (el) gbfTargets.push({ pin: binding.mcuPin, el });
      continue;
    }
    if (part?.type === 'ntc-temp') {
      // Température : tension NTC (analogLevel), pilotée par le curseur en direct.
      const el = editor.elementOf(binding.partId);
      const pin = binding.mcuPin;
      if (el) {
        el.temperature = Number(part.attrs?.temperature ?? 25);
        const apply = () => engine?.setAnalog(pin, Number(el.analogLevel ?? 0.5));
        apply();
        el.addEventListener('input', apply);
        inputRemovers.push(() => el.removeEventListener('input', apply));
      }
      continue;
    }
    const ctrl = part ? partDef(part.type).custom?.control : undefined;
    if (part && ctrl?.type === 'slider') {
      // Composant personnalisé à curseur de simulation : la caractéristique
      // (expression compilée une fois, variables = x + paramètres relus en
      // direct dans les attrs de l'inspecteur) donne la tension de sortie en
      // volts, normalisée par la tension de référence de la carte ; à défaut
      // d'expression, rampe linéaire min→max → 0→Vref.
      const el = editor.elementOf(binding.partId);
      const pin = binding.mcuPin;
      if (el) {
        const params = partDef(part.type).custom?.params ?? [];
        let fn: ReturnType<typeof compileExpr> | null = null;
        if (ctrl.expr) {
          try {
            fn = compileExpr(ctrl.expr, ['x', ...params.map((p) => p.name)]);
          } catch {
            fn = null; // expression invalide (ancien import) : repli linéaire
          }
        }
        const vref = isPicoBoard(board) ? 3.3 : 5;
        const ctrlPin = (p: Part): string => partDef(p.type).analogPin ?? 'AO';
        const minSupply = partDef(part.type).custom?.minSupply;
        const chk = minSupply
          ? { partId: part.id, vcc: minSupply.vcc, gnd: minSupply.gnd, volts: minSupply.volts, ok: false, apply: () => {} }
          : null;
        const apply = () => {
          // Sous la tension minimale la puce est éteinte : sortie à 0 V.
          if (chk && !chk.ok) {
            sensorVoltsMap.set(part.id, 0);
            if (pin) engine?.setAnalog(pin, 0);
            return;
          }
          const x = Number(el.controlValue ?? 0);
          let level: number;
          if (fn) {
            const vars: Record<string, number> = { x };
            for (const p of params) {
              vars[p.name] = Number(part.attrs?.[`${PARAM_ATTR_PREFIX}${p.name}`] ?? p.value);
            }
            let volts = fn(vars);
            // Sortie négative (LM35 en pleine gamme) : possible seulement si une
            // résistance de la sortie tire vers un rail −Vs. Sinon la sortie
            // reste coincée à 0 V. L'entrée analogique de la carte lit 0 dans
            // les deux cas ; seul un multimètre voit le négatif.
            if (chk && volts < 0) {
              const rail = negativeRailFrom(editor.diagram, part.id, ctrlPin(part), psuLiveVolts, liveVariableOhms, minSupply?.gnd);
              if (!rail) volts = 0;
            }
            if (chk) sensorVoltsMap.set(part.id, volts);
            level = Math.min(1, Math.max(0, volts / vref));
          } else {
            const min = ctrl.min ?? 0;
            // Borne haute figée, ou réglée dans l'inspecteur (`maxParam`) : le
            // capteur de lumière Grove étale sa course sur 0 → « max » lux.
            const max = controlMax(ctrl, params, (attr) => part.attrs?.[attr]);
            // Plafond de sortie (`fullScale`, fraction de Vref) : 950/1023 pour
            // l'humidimètre Grove, quelle que soit la résolution du CAN.
            level = niveauCurseur(x, min, max, ctrl.fullScale);
          }
          if (pin) engine?.setAnalog(pin, level);
        };
        if (chk) {
          chk.apply = apply;
          supplyChecks.push(chk);
        }
        apply();
        el.addEventListener('input', apply);
        inputRemovers.push(() => el.removeEventListener('input', apply));
      }
      continue;
    }
    engine.setAnalog(binding.mcuPin, Number(part?.attrs?.value ?? 50) / 100);
  }

  // Capteurs à double sortie (flamme, gaz, son, lumière) : le curseur d'intensité
  // du composant pilote EN DIRECT AOUT (analogique, tension qui baisse quand
  // l'intensité monte) et DOUT (tout ou rien, actif quand intensité > sensibilité).
  for (const binding of aoDoSensorBindings(editor.diagram)) {
    const part = editor.diagram.parts.find((p) => p.id === binding.partId);
    const el = editor.elementOf(binding.partId);
    if (!el) continue;
    // Sensibilité (seuil) depuis l'inspecteur → propriété du composant.
    el.sensitivity = Number(part?.attrs?.sensitivity ?? 50);
    const { analogPin, digitalPin } = binding;
    const apply = () => {
      if (analogPin) engine?.setAnalog(analogPin, Number(el.analogLevel ?? 1));
      // DOUT actif-bas (modules KY) : détection → LOW.
      if (digitalPin) engine?.setInput(digitalPin, !el.detected);
    };
    apply();
    el.addEventListener('input', apply);
    inputRemovers.push(() => el.removeEventListener('input', apply));
  }

  // Résistances variables nues (LDR/CTN/CTP) : chaque entrée ADC reliée à leur
  // réseau résistif suit le pont diviseur réel, résistances adjointes comprises
  // (adcDividerLevels). La valeur courante vient du curseur du composant
  // (éclairement/température), relue à chaque mouvement ; les paramètres
  // (R1lx, γ, R25, B, tc…) viennent de l'inspecteur.
  const varResistors = editor.diagram.parts.filter((p) => VARIABLE_RESISTOR_TYPES.has(p.type));
  if (varResistors.length > 0) {
    const apply = () => {
      for (const b of adcDividerLevels(editor.diagram, liveVariableOhms)) {
        engine?.setAnalog(b.mcuPin, b.level);
      }
    };
    for (const part of varResistors) {
      const el = editor.elementOf(part.id);
      if (!el) continue;
      // Position de repos du curseur depuis l'inspecteur (comme la CTN capteur).
      const entree = VARIABLE_RESISTOR_INPUT[part.type];
      const brut = Number(part.attrs?.[entree.attr]);
      (el as unknown as Record<string, unknown>)[entree.attr] =
        Number.isFinite(brut) ? brut : entree.dflt;
      el.addEventListener('input', apply);
      inputRemovers.push(() => el.removeEventListener('input', apply));
    }
    apply();
  }
  // Lecteurs de badges (.kompix qui déclarent un bloc `rfid`) : tant que le badge
  // est dans la boucle d'antenne, la carte REDIT son numéro, comme le vrai
  // module. C'est le composant qui PARLE au microcontrôleur : son numéro part en
  // fronts sur le fil (trame série ou impulsions Wiegand), à des vitesses mille
  // fois plus courtes qu'une image — d'où `emitPulses`, qui les date en temps
  // SIMULÉ au lieu de les poser une par une depuis la page.
  for (const part of editor.diagram.parts) {
    const rfid = partDef(part.type).custom?.rfid;
    if (!rfid) continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    // `setSvgText` est une MÉTHODE de l'élément : la ranger dans une variable la
    // sépare de son objet, et elle ne retrouve plus ses affaires (`this.wrapper`)
    // au premier appel. L'exception tuait le lancement AVANT `engine.start()` :
    // la barre d'état restait sur « Arrêté » et rien ne démarrait, sur les deux
    // cartes. On la relie donc à son élément.
    const methodeTexte = el.setSvgText as ((id: string, texte: string | null) => void) | undefined;
    const ecrire = methodeTexte ? methodeTexte.bind(el) : undefined;
    let lien: RfidBinding | undefined;
    let timer: number | null = null;
    let prevenu = false;   // l'avertissement « série muette sur Pico » ne se dit qu'une fois
    const arrete = (): void => {
      if (timer === null) return;
      window.clearInterval(timer);
      timer = null;
    };
    // Le mode que montre le cavalier du dessin (repli : le premier de la liste).
    const modeCourant = () =>
      rfid.modes.find((m) => m.value === el.getAttribute(rfid.modeAttr)) ?? rfid.modes[0];
    const envoie = (): void => {
      if (!lien) return;
      const mode = modeCourant();
      if (!mode) return;
      // Un badge parmi ceux fournis avec la carte, tiré au sort à chaque passage.
      const code = mode.codes[Math.floor(Math.random() * mode.codes.length)] ?? '';
      if (rfid.display) ecrire?.(rfid.display, code);
      const trame = frontsRfid(mode, code);
      if (lien.data) engine?.emitPulses?.(lien.data, trame.data);
      if (lien.data1 && trame.data1.length > 0) engine?.emitPulses?.(lien.data1, trame.data1);
    };
    // Le cavalier change de mode EN COURS DE SIMULATION : les fils de données ne
    // sont plus les mêmes, le câblage se relit donc à chaque bascule.
    const apply = (): void => {
      arrete();
      lien = customRfidBindings(editor.diagram).find((b) => b.partId === part.id);
      // Repos : les fils d'un lecteur qui ne parle pas sont HAUTS. Sans cette
      // pose, l'entrée reste basse et le premier bit de départ passe inaperçu.
      if (lien?.data) engine?.setInput(lien.data, true);
      if (lien?.data1) engine?.setInput(lien.data1, true);
      // Une Pico n'ENTEND PAS un lecteur qui parle en série : sa liaison série
      // est émulée à part, sans aucun lien avec l'état des broches, si bien que
      // la trame envoyée sur le fil n'arrive nulle part. Le cavalier doit aller
      // sur l'autre mode, celui qui se lit par interruption.
      const serie = modeCourant()?.proto === 'uart';
      if (serie && isPicoBoard(board)) {
        if (!prevenu) {
          prevenu = true;
          signalerMessage(t('{0}: this board cannot hear a UART reader — set the jumper to the other mode.', part.id));
        }
      } else {
        prevenu = false;
      }
      if (el.getAttribute(rfid.tagAttr) !== rfid.tagIn) {
        if (rfid.display) ecrire?.(rfid.display, null);
        return;
      }
      envoie();
      timer = window.setInterval(envoie, Math.max(100, rfid.repeatMs ?? 1000));
    };
    apply();
    el.addEventListener('toggle-change', apply);
    inputRemovers.push(() => {
      arrete();
      if (rfid.display) ecrire?.(rfid.display, null);
      el.removeEventListener('toggle-change', apply);
    });
  }

  // Multimètre : l'inter à bascule du dessin choisit la mesure EN SIMULATION.
  // Ce n'est pas un réglage d'affichage mais un changement de MONTAGE (voltmètre
  // en parallèle, ampèremètre en série) : il se range donc dans le schéma, par
  // updatePartAttr — sim.mts n'écrit jamais `part.attrs` de sa main.
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'meter') continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    const onMode = (e: Event): void => {
      editor.updatePartAttr(part.id, 'mode', String((e as CustomEvent).detail ?? 'voltage'));
    };
    el.addEventListener('meter-mode', onMode);
    inputRemovers.push(() => el.removeEventListener('meter-mode', onMode));
  }
  // Oscilloscope : ses deux boutons rotatifs sont des CALIBRES, pas un montage —
  // mais comme le mode du multimètre ils se règlent sur le dessin en pleine
  // simulation, et le schéma doit s'en souvenir d'une fois sur l'autre.
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'scope') continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    const onScale = (e: Event): void => {
      const d = (e as CustomEvent).detail as
        | {
          voltsdiv?: number; sdiv?: number; trigger?: string; triggeredge?: string; triggerpos?: number;
          cursort?: string; cursorv?: string; cursortpos?: string; cursorvpos?: string;
        }
        | undefined;
      if (!d) return;
      // Un seul passage : neuf écritures = neuf recâblages de la simulation sinon.
      // Seuls les attributs qui changent sont écrits.
      const pose = (attr: string, value: string): void => {
        if ((part.attrs?.[attr] ?? undefined) !== value) editor.updatePartAttr(part.id, attr, value);
      };
      editor.batch(() => {
        pose('voltsdiv', String(d.voltsdiv ?? 1));
        pose('sdiv', String(d.sdiv ?? 1));
        // Déclenchement : le sens, et la tension du curseur (vide = posée toute seule).
        pose('trigger', d.trigger ?? '');
        pose('triggeredge', d.triggeredge ?? 'rising');
        pose('triggerpos', String(d.triggerpos ?? 0));
        // Curseurs de mesure : cases cochées et place des lignes.
        if (d.cursort !== undefined) pose('cursort', d.cursort);
        if (d.cursorv !== undefined) pose('cursorv', d.cursorv);
        if (d.cursortpos !== undefined) pose('cursortpos', d.cursortpos);
        if (d.cursorvpos !== undefined) pose('cursorvpos', d.cursorvpos);
      });
    };
    el.addEventListener('scope-scale', onScale);
    inputRemovers.push(() => el.removeEventListener('scope-scale', onScale));
  }
  checkPhotoDevices();
  relierAmbiance();
}

/** Un curseur de la simulation a changé l'ambiance : à reporter dans les
 *  propriétés des composants à l'arrêt (le schéma est figé d'ici là). */
let ambianceAReporter = false;
/** Vrai pendant ce report : ce n'est pas l'élève qui modifie son montage. */
let reportAmbiance = false;

/**
 * Ambiance commune pendant la simulation. Appelé en FIN de bindInputs : les
 * propriétés viennent d'y être remises aux valeurs de l'inspecteur, et chaque
 * capteur relit la sienne sur l'événement `input` — on se contente donc d'écrire
 * la propriété et d'émettre cet événement, comme le ferait le curseur.
 */
function relierAmbiance(): void {
  type Reglable = HTMLElement & Record<string, unknown>;
  const cibles: Array<{ el: Reglable; reglage: Reglage; connue: number }> = [];
  const lire = (el: Reglable, r: Reglage): number => Number(el[r.prop]);
  let enCours = false;
  const regler = (cible: (typeof cibles)[number], valeur: number): void => {
    if (cible.connue === valeur) return;
    cible.connue = valeur;
    cible.el[cible.reglage.prop] = valeur;
    cible.el.dispatchEvent(new Event('input'));
  };

  const { ambiance, diagram } = editor;
  for (const part of diagram.parts) {
    const el = editor.elementOf(part.id) as unknown as Reglable | null;
    if (!el) continue;
    const adoptees = valeursAAdopter(part, ambiance, diagram.parts);
    for (const reglage of reglagesDe(part)) {
      const cible = { el, reglage, connue: lire(el, reglage) };
      cibles.push(cible);
      // Un composant qui a sa valeur dans l'inspecteur la garde tant que rien n'a
      // été réglé en commun ; les autres (curseur seul) suivent leurs voisins.
      const commune = ambiance.valeurs[reglage.grandeur] !== undefined || !reglage.attr;
      const adoptee = adoptees.find((a) => a.reglage.grandeur === reglage.grandeur);
      if (commune && adoptee) regler(cible, adoptee.valeur);
    }
  }

  for (const el of new Set(cibles.map((c) => c.el))) {
    const siennes = cibles.filter((c) => c.el === el);
    const surReglage = (): void => {
      if (enCours) return;
      enCours = true;
      try {
        // Un DHT a deux curseurs et un seul événement : c'est la valeur qui a
        // bougé qui dit lequel. L'événement peut passer deux fois (le curseur
        // natif remonte) : au second passage, plus rien n'a bougé.
        for (const source of siennes) {
          const valeur = lire(el, source.reglage);
          if (!Number.isFinite(valeur) || valeur === source.connue) continue;
          source.connue = valeur;
          // Bouton masqué (composant seul de son espèce) : réglage indépendant.
          // Réglage écrit par l'environnement programmé : il a déjà choisi ses cibles.
          if (environnementEcrit || !editor.ambiance.actif || toggleAmbianceBtn.hidden) continue;
          const { grandeur } = source.reglage;
          const commune = versAmbiance(source.reglage, valeur);
          editor.ambiance.valeurs[grandeur] = commune;
          ambianceAReporter = true;
          for (const cible of cibles) {
            if (cible.el !== el && cible.reglage.grandeur === grandeur) regler(cible, versComposant(cible.reglage, commune));
          }
        }
      } finally {
        enCours = false;
      }
    };
    el.addEventListener('input', surReglage);
    inputRemovers.push(() => el.removeEventListener('input', surReglage));
  }
}

/** Arrêt : l'ambiance réglée au curseur passe dans les propriétés du schéma. */
function reporterAmbiance(): void {
  if (!ambianceAReporter) return;
  ambianceAReporter = false;
  reportAmbiance = true;
  try {
    editor.ecrireAmbiance();
  } finally {
    reportAmbiance = false;
  }
  // Composants réglés au seul curseur : aucune propriété n'a changé, donc aucun
  // `onChange` — la valeur commune doit quand même partir avec le projet.
  persistState();
  vscode.postMessage({ type: 'syncDiagram', diagram: editor.serialize(), board });
}

// --- Environnement programmé --------------------------------------------------

/** Déroulé en cours ; null hors simulation ou environnement coupé. */
let execution: Execution | null = null;
/** Vrai pendant qu'il règle un composant : l'ambiance commune ne propage pas. */
let environnementEcrit = false;
/** Heure du moteur au départ du programme ; null tant qu'il n'est pas parti. */
let environnementT0: number | null = null;

const accesEnvironnement: Acces = {
  lire: (cible) => Number(editor.elementOf(cible.partId)?.[cible.prop]),
  ecrire: (cible, valeur) => {
    const el = editor.elementOf(cible.partId);
    if (!el) return;
    (el as unknown as Record<string, unknown>)[cible.prop] = cible.genre === 'ouiNon' ? valeur === 1 : valeur;
    environnementEcrit = true;
    try {
      el.dispatchEvent(new Event('input')); // le même signal qu'un curseur bougé à la main
    } finally {
      environnementEcrit = false;
    }
  },
};

/**
 * Temps écoulé depuis le départ du PROGRAMME (ms simulées). Un script MicroPython
 * démarre plusieurs secondes après le moteur : d'ici là, il est 0s.
 */
function heureEnvironnement(): number {
  if (!speedArmed) return 0;
  const ms = engine?.simulatedMs?.() ?? performance.now();
  environnementT0 ??= ms;
  return ms - environnementT0;
}

function avancerEnvironnement(): void {
  execution?.avancer(heureEnvironnement());
}

/** Lance le déroulé à l'heure donnée, si l'environnement est actif. */
function lancerEnvironnement(heure: number): void {
  const { actif, texte } = editor.environnement;
  if (!actif) return;
  execution = new Execution(analyser(texte, editor.diagram.parts), editor.diagram.parts, accesEnvironnement);
  execution.avancer(heure);
}

/** Dernières erreurs envoyées à l'hôte, pour ne pas répéter les mêmes. */
let erreursEnvoyees = '[]';
/** Texte en cours de frappe, pas encore enregistré : il n'est que vérifié. */
let texteEnFrappe: string | null = null;
/** Dernier vocabulaire envoyé à l'hôte, pour la complétion du texte. */
let vocabulaireEnvoye = '';

/**
 * Relit le texte face au schéma, fait souligner ses lignes fausses et dit à VS
 * Code ce que ce schéma laisse écrire. Rien dans la barre d'état : un message y
 * décale les boutons, et le double-clic tombe à côté (Frank, 20/12/2026).
 */
function verifierEnvironnement(force = false): void {
  const texte = texteEnFrappe ?? editor.environnement.texte;
  const erreurs: ErreurTexte[] = texte.trim() === '' ? [] : analyser(texte, editor.diagram.parts).erreurs;
  const signature = JSON.stringify(erreurs);
  if (force || signature !== erreursEnvoyees) {
    erreursEnvoyees = signature;
    vscode.postMessage({ type: 'environnementErreurs', erreurs });
  }
  const mots = vocabulaire(editor.diagram.parts);
  const cle = JSON.stringify(mots);
  if (force || cle !== vocabulaireEnvoye) {
    vocabulaireEnvoye = cle;
    vscode.postMessage({ type: 'environnementVocabulaire', vocabulaire: mots });
  }
}

editor.onEnvironnementChange = () => {
  const { actif } = editor.environnement;
  const allume = actif && !toggleEnvironnementBtn.classList.contains('is-on');
  toggleEnvironnementBtn.classList.toggle('is-on', actif);
  toggleEnvironnementBtn.setAttribute('aria-pressed', String(actif));
  if (!engine) return;
  // Simulation en marche : le nouveau texte reprend à l'heure où l'on en est.
  execution?.terminer();
  execution = null;
  lancerEnvironnement(heureEnvironnement());
  // Allumé, pas seulement réécrit : un panneau fermé d'un ✕ le reste sinon.
  if (allume) setGrandeursVisible(true);
};

// --- Grandeurs physiques (panneau à côté du moniteur série et du traceur) -----

const panneauGrandeurs = new PanneauGrandeurs(grandeursListe, {
  lire: accesEnvironnement.lire,
  // Sans `environnementEcrit`, contrairement à `accesEnvironnement.ecrire` : c'est
  // un geste, l'ambiance commune le propage et l'environnement programmé s'efface.
  regler: (cible, valeur) => {
    const el = editor.elementOf(cible.partId);
    if (!el) return;
    (el as unknown as Record<string, unknown>)[cible.prop] = cible.genre === 'ouiNon' ? valeur === 1 : valeur;
    el.dispatchEvent(new Event('input'));
  },
});

/** Remet les cartes d'accord avec le schéma ; sans rien à régler, ni bouton ni panneau. */
function majGrandeurs(): void {
  const utile = engine !== null && panneauGrandeurs.construire(editor.diagram.parts);
  toggleGrandeursBtn.hidden = !utile;
  if (!utile) setGrandeursVisible(false);
}

/** Pas mémorisé : chaque lancement décide de nouveau s'il faut l'ouvrir. */
function setGrandeursVisible(visible: boolean): void {
  const montre = visible && !toggleGrandeursBtn.hidden;
  grandeursSection.hidden = !montre;
  toggleGrandeursBtn.classList.toggle('primary', montre);
  if (montre) panneauGrandeurs.rafraichir();
}

/** Lancement : ouvert si l'environnement est programmé ou l'ambiance commune. */
function ouvrirGrandeursAuLancement(): void {
  majGrandeurs();
  const programme = execution !== null && editor.environnement.texte.trim() !== '';
  const commune = editor.ambiance.actif && !toggleAmbianceBtn.hidden;
  setGrandeursVisible(programme || commune);
}

toggleGrandeursBtn.addEventListener('click', () => setGrandeursVisible(!!grandeursSection.hidden));
closeGrandeursBtn.addEventListener('click', () => setGrandeursVisible(false));

/** Enregistré avec le projet. Seul le TEXTE compte dans « modifié », pas la bascule. */
function memoriserEnvironnement(): void {
  setDirty(editor.isDirty());
  persistState();
  vscode.postMessage({ type: 'syncDiagram', diagram: editor.serialize(), board });
}

/** Ouvre le texte dans VS Code ; le crée, règles comprises, s'il n'existe pas. */
function ouvrirEnvironnement(): void {
  const cree = editor.environnement.texte.trim() === '';
  editor.reglerEnvironnement({
    actif: true,
    ...(cree ? { texte: modeleEnvironnement(editor.diagram.parts) } : {}),
  });
  memoriserEnvironnement();
  vscode.postMessage({ type: 'environnementOuvrir', text: editor.environnement.texte, cree });
  verifierEnvironnement();
}

toggleEnvironnementBtn.addEventListener('click', (ev) => {
  if (editor.environnement.texte.trim() !== '') {
    editor.reglerEnvironnement({ actif: !editor.environnement.actif });
    memoriserEnvironnement();
  } else if (ev.detail === 0) {
    ouvrirEnvironnement(); // au clavier, pas de double-clic possible
  }
});
// Les deux clics du double-clic ont basculé puis rebasculé : il finit actif.
toggleEnvironnementBtn.addEventListener('dblclick', ouvrirEnvironnement);

/**
 * Phototransistor et photodiode ne se lisent QUE dans un pont diviseur : ils
 * laissent passer plus ou moins de courant, encore faut-il une résistance pour
 * en faire une tension. Le montage est jugé une fois au démarrage (le schéma ne
 * bouge plus ensuite), pas à chaque image.
 */
function checkPhotoDevices(): void {
  for (const b of photoDeviceBindings(editor.diagram)) {
    const type = editor.diagram.parts.find((p) => p.id === b.partId)?.type ?? '';
    if (!b.wired) {
      reportPhotoFault(b.partId, type, '');
    } else if (!b.looped) {
      reportPhotoFault(b.partId, type, 'no-resistor');
    } else if (b.seriesOhms === 0) {
      reportPhotoFault(b.partId, type, 'shorted');
    } else {
      reportPhotoFault(b.partId, type, '');
    }
  }
}

/** Défaut de câblage d'un composant photosensible, dit une seule fois. */
function reportPhotoFault(partId: string, type: string, fault: string): void {
  if ((photoFaults.get(partId) ?? '') === fault) return;
  photoFaults.set(partId, fault);
  if (!fault) {
    editor.setFaulty(partId, false);
    return;
  }
  const say = (msg: string, note: string): void => {
    signalerMessage(`${t(msg)} (${partId})`);
    editor.setFaulty(partId, true, t(note));
  };
  // La photodiode laisse passer cent fois moins de courant : sa résistance de
  // charge se compte en centaines de kΩ, pas en kΩ — d'où deux jeux de textes.
  if (type === 'photodiode') {
    if (fault === 'shorted') {
      say(
        'The photodiode is wired straight across the supply',
        'Both legs go to the supply rails with nothing in between: there is no divider, so nothing to read. Put a resistor (100 kΩ) in series, and read the voltage between the two.'
      );
    } else {
      say(
        'The photodiode needs a series resistor',
        'On its own it only lets more or less current through — nothing turns that into a voltage. Wire it in series with a resistor (100 kΩ) between the supply and ground, and read the middle point with an analog input.'
      );
    }
    return;
  }
  if (fault === 'shorted') {
    say(
      'The phototransistor is wired straight across the supply',
      'Both legs go to the supply rails with nothing in between: in full light it would short the supply. Put a resistor (10 kΩ) in series, and read the voltage between the two.'
    );
  } else {
    say(
      'The phototransistor needs a series resistor',
      'On its own it only lets more or less current through — nothing turns that into a voltage. Wire it in series with a resistor (10 kΩ) between the supply and ground, and read the middle point with an analog input.'
    );
  }
}

function rebind(nouvelleMesure = false): void {
  // Même raison que refreshVisuals : bindInputs enchaîne une vingtaine de
  // `*Bindings(diagram)`, chacun rebâtissant la netlist. Un seul calcul suffit.
  beginModelFrame(editor.diagram);
  try {
    resolveBridges(); // les liaisons vues par bindInputs dépendent des ponts fermés
    bindInputs(nouvelleMesure);
  } finally {
    endModelFrame();
  }
  execution?.reappliquer();
  queueRefresh();
}

/** DÉCRIT les périphériques de bus du schéma — I²C d'abord, SPI ensuite. */
function busDeviceSpecs(): BusDeviceSpec[] {
  const specs: BusDeviceSpec[] = [];
  for (const part of editor.diagram.parts) {
    const kind = partDef(part.type).kind;
    if (kind === 'i2c-lcd' && (part.attrs?.pins ?? 'i2c') === 'i2c') {
      // En mode parallèle (pins=full) l'afficheur n'est pas sur le bus I²C : pas
      // de périphérique simulé (il reste visuel).
      specs.push({
        bus: 'i2c',
        id: part.id,
        kind: 'lcd',
        address: Number(part.attrs?.address ?? 0x27) || 0x27,
        cols: Number(part.attrs?.cols ?? 16) || 16,
        rows: Number(part.attrs?.rows ?? 2) || 2,
      });
    } else if (kind === 'i2c-lcd' && part.attrs?.pins === 'grove-rgb') {
      // Grove LCD RGB : deux puces, le texte et la couleur du rétroéclairage.
      specs.push({
        bus: 'i2c',
        id: part.id,
        kind: 'lcd',
        address: Number(part.attrs?.address ?? 0x3e) || 0x3e,
        cols: 16,
        rows: 2,
        rgbAddress: Number(part.attrs?.rgbAddress ?? 0x62) || 0x62,
      });
    } else if (kind === 'i2c-pwm' || kind === 'araignee') {
      // L'araignée embarque son PCA9685 : même périphérique I²C, adresse réglée
      // dans ses propriétés (ses canaux 0..7 vont à ses 8 articulations).
      // Ce sont les six pads AD0..AD5 qui font foi dès qu'ils sont là (v2026.8.24) :
      // `address` n'est qu'un reflet, tenu à jour par l'inspecteur. Un schéma
      // d'avant, ouvert sans passer par la migration, garde son `address`.
      const pads = [0, 1, 2, 3, 4, 5].some((b) => `ad${b}` in (part.attrs ?? {}));
      const address = pads
        ? pca9685Address(part.attrs)
        : Number(part.attrs?.address ?? 0x40) || 0x40;
      specs.push({ bus: 'i2c', id: part.id, kind: 'pca', address });
    } else if (kind === 'i2c-oled' && (part.attrs?.pins ?? 'i2c') === 'i2c') {
      // pins=spi : câblé en SPI 4 fils, pas sur le bus I²C (traité juste après).
      specs.push({
        bus: 'i2c',
        id: part.id,
        kind: 'oled',
        address: Number(part.attrs?.address ?? 0x3c) || 0x3c,
      });
    }
  }
  // Périphériques SPI : OLED (SSD1306), TFT (ILI9341), carte SD. Broches D/C et
  // CS résolues côté MCU (le CS permet plusieurs périphériques sur le même bus).
  for (const b of spiDeviceBindings(editor.diagram)) {
    const kind = b.kind === 'spi-tft' ? 'tft' : b.kind === 'spi-sd' ? 'sd' : 'oled';
    // Une broche non câblée vaut `null` ici et `undefined` dans la description :
    // `structuredClone` porterait bien le null, mais « pas de CS » se dit par
    // l'absence du champ (`selectSpiDevice` teste `!d.csPin`).
    specs.push({
      bus: 'spi',
      id: b.partId,
      kind,
      dcPin: b.dcPin ?? undefined,
      csPin: b.csPin ?? undefined,
    });
  }
  return specs;
}

/**
 * Crée les périphériques de bus du schéma et les relie au moteur.
 *
 * Le moteur peut tourner ICI (`AvrEngine`, `PicoEngine`) ou sur un autre fil
 * (`WorkerEngine`). Dans les deux cas la page fabrique le même jeu d'objets, et
 * l'affichage y lit le texte du LCD, l'image de l'OLED ou les rapports cycliques
 * de la carte 16 servos sans savoir où le bus a été décodé :
 *  - moteur local : ce sont EUX qui décodent les trames, on les lui branche ;
 *  - moteur déporté : il fabrique les siens d'après la description, et publie leur
 *    état dans ceux-ci (`setBusDevices`).
 */
function buildI2cDevices(): void {
  const specs = busDeviceSpecs();
  const built = createBusDevices(specs);
  i2cDevices = built.i2cById;
  lcdLights = built.lcdLight;
  spiOledDevices = built.spiOled;
  spiTftDevices = built.spiTft;
  if (engine?.setBusDevices) {
    engine.setBusDevices(specs, built);
  } else {
    engine?.setI2cDevices?.(built.i2c);
    engine?.setSpiDevices?.(built.spi);
  }
  pcaBindings = pca9685Bindings(editor.diagram);
}

/** Recopie l'image RGBA d'un TFT ILI9341 dans le canvas de l'élément Wokwi. */
function renderTft(el: { canvas?: HTMLCanvasElement | null }, dev: Ili9341Device): void {
  const ctx = el.canvas?.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(dev.width, dev.height);
  img.data.set(dev.data);
  ctx.putImageData(img, 0, 0);
}

/** Recopie le tampon d'un OLED SSD1306 dans l'imageData de l'élément Wokwi. */
function renderOled(
  el: { imageData?: ImageData; redraw?: () => void },
  dev: Ssd1306Device
): void {
  const w = dev.width;
  const h = dev.height;
  const img = el.imageData && el.imageData.width === w && el.imageData.height === h
    ? el.imageData
    : new ImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const on = dev.pixelOn(x, y);
      const i = (y * w + x) * 4;
      d[i] = on ? 255 : 0;
      d[i + 1] = on ? 255 : 0;
      d[i + 2] = on ? 255 : 0;
      d[i + 3] = 255;
    }
  }
  el.imageData = img;
  el.redraw?.();
}

type Rgb = { r: number; g: number; b: number };

/** Affiche les couleurs WS2812 décodées sur l'élément NeoPixel (pixel / anneau / matrice). */
function renderNeopixel(
  type: string,
  el: Record<string, unknown>,
  colors: Rgb[],
  attrs?: Record<string, string>
): void {
  if (type === 'neopixel') {
    const c = colors[0] ?? { r: 0, g: 0, b: 0 };
    el.r = c.r;
    el.g = c.g;
    el.b = c.b;
    return;
  }
  // `bind(el)` indispensable : la méthode extraite perdait son `this` → TypeError
  // silencieux (try/catch de refreshVisuals) → anneau/matrice jamais rafraîchis.
  const setPixel = (
    el.setPixel as ((a: number, b: number | Rgb, c?: Rgb) => void) | undefined
  )?.bind(el);
  if (!setPixel) return;
  if (type === 'neopixel-matrix') {
    const cols = Number(attrs?.cols) || 8;
    colors.forEach((c, i) => setPixel(Math.floor(i / cols), i % cols, c));
  } else {
    // led-ring (et chaînes linéaires)
    colors.forEach((c, i) => setPixel(i, c));
  }
}

/**
 * Angle d'un servo d'après la largeur d'impulsion REÇUE (µs) et les deux
 * réglages du composant : l'impulsion qui vaut 0° et celle qui vaut 180°
 * (défaut 500-2500 µs, datasheet SG90 ; la lib Servo d'Arduino dit 544-2400).
 *
 * Une seule formule pour TOUS les chemins (v2026.8.63). Elle n'existait que sur
 * le chemin GPIO : branché sur un PCA9685, le même servo était lu sur une
 * échelle 1000-2000 µs écrite en dur, donc un programme qui commande 130°
 * (1944 µs sur l'échelle du composant) faisait tourner la pièce jusqu'à 169,9°.
 * Seuls les angles ronds tombaient juste — 1500 µs = 90° dans les deux échelles,
 * 500 et 2500 µs rattrapés par les butées — d'où un défaut invisible aux tests
 * qui ne balaient que 0/90/180.
 */
/** Attributs du composant `id` dans le schéma courant (réglages de l'inspecteur). */
function attrsOf(id: string): Record<string, string> | undefined {
  return editor.diagram.parts.find((p) => p.id === id)?.attrs;
}

function servoAngleUs(us: number, attrs?: Record<string, string>): number {
  const pmin = Number(attrs?.pulsemin) || 500;
  const pmax = Number(attrs?.pulsemax) || 2500;
  const span = pmax > pmin ? pmax - pmin : 2000;
  return Math.max(0, Math.min(180, ((us - pmin) / span) * 180));
}

/** Propage les rapports cycliques des PCA9685 vers les composants pilotés. */
function applyPca9685(): void {
  // Aucune carte PCA9685 dans le schéma : rien à faire (évite un buildNets par
  // frame). Sinon on traite l'état d'alim MÊME sans servo câblé, pour que la
  // surtension grille la carte quand elle est seule.
  const hasPca = editor.diagram.parts.some((p) => p.type === 'pca9685');
  if (!hasPca) return;
  // PCA9685 natif : sans alim de laboratoire ~5 V au courant suffisant sur le
  // bornier V+/GND.2, les SORTIES ne bougent pas (la puce répond toujours sur
  // I²C — VCC logique séparé, comme la vraie carte). Les anciens PCA importés
  // (composants personnalisés, sans bornier) restent toujours alimentés.
  const states = pca9685PowerState(editor.diagram, psuLiveVolts, liveVariableOhms);
  // Surtension (> 5,5 V) sur le bornier V+ : la carte grille définitivement.
  for (const s of states) {
    if (s.overVolt) burnedPcas.add(s.partId);
    const pcaEl = editor.elementOf(s.partId);
    if (pcaEl) markBurned(s.partId, pcaEl, burnedPcas.has(s.partId), BURN_NOTE.pca);
  }
  if (pcaBindings.length === 0) return;
  const power = new Map(states.map((p) => [p.partId, p.ok]));
  for (const b of pcaBindings) {
    const dev = i2cDevices.get(b.partId);
    if (!(dev instanceof Pca9685Device)) continue;
    // Carte grillée : plus aucune sortie (même si l'alim redescend sous 5,5 V).
    const powered = !burnedPcas.has(b.partId) && (power.get(b.partId) ?? true);
    for (const c of b.channels) {
      const el = editor.elementOf(c.targetId);
      if (!el) continue;
      const duty = powered ? dev.channelDuty(c.ch) : 0;
      if (c.targetKind === 'servo') {
        // 50 Hz : impulsion = duty × 20 ms, lue sur l'échelle DU COMPOSANT.
        // Sans alimentation servo : pas d'impulsion → le bras ne bouge pas.
        if (powered) el.angle = servoAngleUs(duty * 20000, attrsOf(c.targetId));
      } else if (c.targetKind === 'patte') {
        // Même formule que servo, appliquée à l'articulation exacte visée par
        // ce canal (targetPin distingue coxa.PWM de patella.PWM).
        if (powered) {
          const angle = servoAngleUs(duty * 20000, attrsOf(c.targetId));
          if (c.targetPin === 'coxa.PWM') el.coxaAngle = angle;
          else if (c.targetPin === 'patella.PWM') el.patellaAngle = angle;
        }
      } else if (c.targetKind === 'led') {
        el.brightness = duty;
        el.value = duty > 0.04 ? 1 : 0;
      } else {
        el.hasSignal = duty > 0.04; // buzzer
      }
    }
  }
}

/**
 * Propage les sorties du PCA9685 EMBARQUÉ dans une araignée vers ses 8
 * articulations. Rien à router par les fils, contrairement au PCA9685 posé sur
 * la planche : le câblage est INTERNE, mais plus figé (v2026.8.67) — chaque
 * articulation dit sur quelle sortie elle est branchée (`chcoxaN`/`chpatellaN`,
 * 0..7 par défaut : coxa puis patella des pattes avant-gauche, avant-droite,
 * arrière-gauche, arrière-droite).
 * La batterie est embarquée elle aussi : les servos sont toujours alimentés (le
 * bus I²C n'apporte que la logique).
 */
function applyAraignee(): void {
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'araignee') continue;
    const dev = i2cDevices.get(part.id);
    if (!(dev instanceof Pca9685Device)) continue;
    const el = editor.elementOf(part.id);
    if (!el) continue;
    for (let leg = 0; leg < 4; leg++) {
      for (const art of ['coxa', 'patella'] as const) {
        const ch = araigneeChannel(part.attrs, art, leg);
        if (ch < 0) continue; // servo non câblé : l'articulation ne bouge pas
        // 50 Hz : impulsion = duty × 20 ms, lue sur l'échelle DES SERVOS DU ROBOT
        // (`pulsemin`/`pulsemax`, 500-2500 µs par défaut — ceux de Frank).
        const duty = dev.channelDuty(ch);
        if (duty <= 0) continue; // canal pas encore piloté : l'articulation ne bouge pas
        el[`${art}${leg}`] = servoAngleUs(duty * 20000, part.attrs);
      }
    }
  }
}

/**
 * Canal PCA9685 d'une articulation de l'araignée, ou −1 si elle n'est pas
 * câblée. Réglage libre 0..15 et SANS valeur par défaut (v2026.8.68) : un champ
 * vide, hors plage ou illisible veut dire « ce servo n'est branché nulle part ».
 * L'articulation ne bouge alors pas, et le lancement de la simulation le dit
 * (`reportAraigneeWiring`) — deviner un câblage ferait bouger un robot que
 * personne n'a câblé.
 */
export function araigneeChannel(
  attrs: Record<string, string> | undefined,
  art: 'coxa' | 'patella',
  leg: number,
): number {
  const txt = (attrs?.[`ch${art}${leg}`] ?? '').trim();
  if (txt === '') return -1; // champ vide : servo non câblé (Number('') vaut 0 !)
  const brut = Number(txt);
  return Number.isFinite(brut) && brut >= 0 && brut <= 15 ? Math.round(brut) : -1;
}

/** Les huit articulations du robot, dans l'ordre du catalogue. */
const ARAIGNEE_JOINTS: readonly { art: 'coxa' | 'patella'; leg: number }[] = [0, 1, 2, 3].flatMap(
  (leg) => [{ art: 'coxa' as const, leg }, { art: 'patella' as const, leg }]
);

/**
 * Câblage des servos du robot vérifié AU LANCEMENT : un canal laissé vide (ou
 * saisi deux fois dans un fichier retouché à la main) est signalé — barre d'état
 * + cadre rouge sur le robot, comme tout défaut de montage. La simulation part
 * quand même : les articulations câblées bougent, les autres restent en place.
 */
function reportAraigneeWiring(): void {
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'araignee') continue;
    const vides = ARAIGNEE_JOINTS.filter(({ art, leg }) => araigneeChannel(part.attrs, art, leg) < 0);
    const canaux = ARAIGNEE_JOINTS.map(({ art, leg }) => araigneeChannel(part.attrs, art, leg)).filter((c) => c >= 0);
    const doubles = canaux.filter((c, i) => canaux.indexOf(c) !== i);
    if (vides.length === 0 && doubles.length === 0) {
      editor.setFaulty(part.id, false);
      continue;
    }
    const note = vides.length > 0
      ? t('{0} servo(s) have no channel: fill in the "Wire the servos" drawer — 0 to 15, marked 1 to 16 on the board. Without it, these joints do not move.', String(vides.length))
      : t('Channel {0} is wired to two servos at once.', String(doubles[0]));
    signalerMessage(`${note} (${part.id})`);
    editor.setFaulty(part.id, true, note);
  }
}

/** Dimensions px intrinsèques du dessin d'un composant personnalisé (depuis son SVG). */
function customSvgSize(svg: string | undefined): { w: number; h: number } {
  const w = svg ? /width="([\d.]+)"/.exec(svg) : null;
  const h = svg ? /height="([\d.]+)"/.exec(svg) : null;
  return { w: w ? Number(w[1]) : 120, h: h ? Number(h[1]) : 60 };
}

/** Zone écran d'un LCD (px) : attributs sx/sy/sw/sh, sinon zone haute centrée. */
function lcdScreenRect(part: { attrs?: Record<string, string> }, svg: string | undefined): {
  x: number;
  y: number;
  w: number;
  h: number;
} {
  const a = part.attrs ?? {};
  const size = customSvgSize(svg);
  return {
    x: Number(a.sx ?? size.w * 0.12),
    y: Number(a.sy ?? size.h * 0.18),
    w: Number(a.sw ?? size.w * 0.76),
    h: Number(a.sh ?? size.h * 0.4),
  };
}

/**
 * Pendant la simulation, le panneau Variables prend la place des Propriétés
 * (inutiles puisque le schéma est figé) dans la colonne de droite.
 */
function useDebugAsInspector(on: boolean): void {
  if (on) {
    inspector.style.display = 'none';
    debugSection.hidden = false;
    debugSection.classList.add('debug--side');
    workshopEl.appendChild(debugSection);
  } else {
    debugSection.classList.remove('debug--side');
    debugSection.hidden = true;
    stageEl.insertBefore(debugSection, serialEl0); // remet le panneau sous le canvas
    inspector.style.display = '';
  }
  // La colonne de droite vient de changer d'identité : le repli et le nom de la
  // bande suivent le panneau réellement visible.
  applyPanelFolds();
}

// --- Débogage : pause, pas à pas, panneau des variables -----------------------
// Valeurs de la dernière pause : une variable s'affiche en rouge uniquement si
// sa valeur a changé DEPUIS LE DERNIER ARRÊT (pas de cumul). À chaque reprise
// (pas à pas ou ▶ Démarrer), les rouges précédents repassent donc en noir et
// seules les variables modifiées pendant ce pas/cette reprise repassent en rouge.
let previousVarValues = new Map<string, string>();
/** Vrai si la simulation en cours exécute du MicroPython (sinon C/Arduino). */
let runIsPython = false;

// Variables volontairement retirées du panneau (clic sur leur œil). Un programme
// expose souvent des variables sans intérêt (constantes, objets de configuration)
// qui noient les deux ou trois qu'on surveille. Le masquage vaut pour toute la
// session d'édition, pas seulement pour la pause en cours : on ne veut pas
// re-masquer à chaque pas. Le nom masqué reste connu même s'il disparaît (sortie
// de portée) puis revient. Il est mémorisé AVEC LE PROJET (v2026.7.194) : plus
// de disquette à cliquer, l'enregistrement du .projix suffit.
const hiddenVars = new Set<string>();
/**
 * Base d'affichage choisie au clic sur une variable (absente = décimal). Utile
 * dès qu'on suit un registre ou un masque de bits : en décimal, `160` ne dit
 * rien, `0b1010 0000` tout de suite plus. Mémorisée avec le projet elle aussi.
 */
const varBases = new Map<string, VarBase>();
/**
 * Type C de chaque variable vue au dernier arrêt (`char`, `int *`…). Sert à
 * connaître la base par défaut d'une variable AILLEURS que dans la boucle de
 * rendu — le menu des bases et `setVarBase` n'ont que le nom sous la main.
 */
const varTypes = new Map<string, string | undefined>();
/**
 * Nombre de locales non lisibles citées NOMMÉMENT sous l'en-tête du panneau.
 * Au-delà, le surplus est compté : une fonction à quinze variables de travail
 * remplirait sinon le panneau d'un message plus long que les vraies valeurs.
 */
const LOCALS_NAMED_MAX = 4;
/** Nom de la variable sélectionnée (clic gauche) : simple repère visuel. */
let selectedVar: string | null = null;
/** Dernier instantané reçu, pour re-dessiner après un masquage sans nouvelle pause. */
let lastPauseState: DebugPauseState | null = null;

/** Réinitialise l'état des variables (au démarrage / à l'arrêt de la simulation). */
function resetDebugVars(): void {
  previousVarValues = new Map();
  varTypes.clear(); // un croquis recompilé peut redéclarer un nom avec un autre type
  lastPauseState = null;
  selectedVar = null;
  closeVarMenus();
  debugVarsEl.innerHTML = '';
}

/** Masque l'instantané (hors pause) sans perdre l'historique des changements. */
function clearDebugVarsDisplay(): void {
  debugVarsEl.innerHTML = '';
}

function renderDebugPause(state: DebugPauseState, redraw = false): void {
  lastPauseState = state;
  debugSection.hidden = false;
  // Un arrêt du débogage sert à LIRE les variables : replié (par l'analyseur au
  // lancement, ou par l'élève), le panneau se déplie — sinon la pause ne montre
  // rien et le débogueur paraît muet (Frank, 25/09). Repli de nouveau à la reprise.
  if (!redraw && inspectorFolded && !inspectorFoldedInPause) {
    inspectorOpenedByPause = true;
    setInspectorFolded(false, false);
  }
  debugLineEl.textContent = state.line !== undefined ? t('Line {0}', state.line) : '';
  debugVarsEl.innerHTML = '';
  // En-tête permanent en C/Arduino : ne sont lisibles que les variables à
  // ADRESSE FIXE — les globales et les `static` de fonction. Une locale
  // ordinaire vit dans la pile ou un registre, sans adresse stable. Quand la
  // compilation en a repéré, on les NOMME : sinon l'élève cherche en vain une
  // variable absente du panneau sans savoir pourquoi. En MicroPython, pas de
  // cette restriction → en-tête omis.
  if (!runIsPython) {
    const hRow = debugVarsEl.insertRow();
    const hCell = hRow.insertCell();
    hCell.colSpan = 3;
    hCell.className = 'debug__cinfo';
    hCell.textContent = t('ℹ Only global and static variables are shown');
    hCell.title = t('In C/Arduino, a variable declared inside setup() or loop() has no fixed address. Declare it outside any function (global), or add “static” before its type, to inspect it here.');
    const missing = unoDebugInfo?.locals ?? [];
    if (missing.length > 0) {
      const mRow = debugVarsEl.insertRow();
      const mCell = mRow.insertCell();
      mCell.colSpan = 3;
      mCell.className = 'debug__cinfo debug__cinfo--locals';
      // Une variable PAR LIGNE, indentée sous son titre : en une seule ligne
      // séparée par des virgules, quatre noms qualifiés se lisaient mal
      // (Frank, .91). Au-delà de quelques noms la liste noierait le panneau :
      // on cite les premiers et on compte le reste.
      const shownNames = missing.slice(0, LOCALS_NAMED_MAX);
      const rest = missing.length - shownNames.length;
      const titre = document.createElement('div');
      titre.textContent = t('Variables not readable here:');
      mCell.appendChild(titre);
      const liste = document.createElement('ul');
      liste.className = 'debug__locals-list';
      for (const nom of shownNames) {
        const li = document.createElement('li');
        li.textContent = nom;
        liste.appendChild(li);
      }
      if (rest > 0) {
        const li = document.createElement('li');
        li.textContent = t('and {0} more', rest);
        liste.appendChild(li);
      }
      mCell.appendChild(liste);
      const aide = document.createElement('div');
      aide.className = 'debug__locals-hint';
      aide.textContent = t('To be seen, declare variables outside any function, or add the word static in front (e.g. static int myVar = analogRead(A0);).');
      mCell.appendChild(aide);
    }
  }
  const shown = state.variables.filter((v) => !hiddenVars.has(v.name));
  if (shown.length === 0) {
    const row = debugVarsEl.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 3;
    cell.className = 'debug__empty';
    cell.textContent = state.variables.length > 0
      ? t('All variables are hidden (click “Variables” to show them again).')
      : runIsPython
        ? t('No readable variable (define module-level variables to inspect them).')
        : t('No readable variable here.');
  }
  // Affichage « nom : valeur » (sans le type) ; valeur en rouge uniquement si
  // elle diffère de celle du dernier arrêt (delta d'un pas), sans cumul : au
  // prochain arrêt, une variable inchangée depuis revient automatiquement en noir.
  const next = new Map<string, string>();
  for (const v of state.variables) {
    next.set(v.name, v.value);
    varTypes.set(v.name, v.type); // relu par le menu des bases et setVarBase
    if (hiddenVars.has(v.name)) continue; // masquée : suivie, mais pas affichée
    const changed = previousVarValues.has(v.name) && previousVarValues.get(v.name) !== v.value;
    const row = debugVarsEl.insertRow();
    // Œil à gauche de la variable : un clic la retire du panneau (plus de clic
    // droit — la cible était trop petite et le menu peu découvrable).
    const eyeCell = row.insertCell();
    eyeCell.className = 'debug__eyecell';
    const eye = document.createElement('button');
    eye.className = 'debug__eye';
    eye.textContent = '👁';
    eye.title = t('Click to hide');
    eye.addEventListener('click', (ev) => {
      ev.stopPropagation(); // pas de sélection de ligne au passage
      hideVar(v.name);
    });
    eyeCell.appendChild(eye);
    // Nom : sur UNE seule ligne, colonne au plus juste (cf. .debug__namecell) —
    // le nom le plus long donne la largeur, la valeur prend tout le reste.
    const nameCell = row.insertCell();
    nameCell.className = 'debug__namecell';
    nameCell.textContent = `${v.name} :`;
    const valueCell = row.insertCell();
    valueCell.className = 'debug__valcell';
    // Base par défaut selon le TYPE : un `char` se lit en caractère (`'s'`), pas
    // en code ASCII — sur une chaîne dépliée case par case (`nom[0]`…`nom[7]`),
    // une colonne de nombres ne dit rien à l'élève. Un choix explicite au clic
    // reste prioritaire : varBases ne contient que ce que l'utilisateur a réglé.
    const base = varBases.get(v.name) ?? defaultVarBase(v.type);
    valueCell.textContent = formatVarValue(v.value, base);
    // Valeur brute en bulle dès qu'elle diffère de l'affichage (hexa, binaire,
    // caractère) : on ne perd jamais le nombre d'origine.
    const hint = t('Click to change the display base');
    nameCell.title = valueCell.textContent === v.value ? hint : `${v.value} · ${hint}`;
    valueCell.title = nameCell.title;
    if (changed) valueCell.classList.add('debug__changed');
    // Clic GAUCHE sur le nom ou la valeur : sélection de la ligne (repère visuel
    // pendant le pas à pas) ET menu des bases — le clic droit reste accepté, mais
    // le geste principal est le clic gauche (v2026.7.194), signalé par le curseur
    // en main. Un clic sur l'œil ne remonte pas jusqu'ici (stopPropagation).
    if (v.name === selectedVar) row.classList.add('debug__row--sel');
    const openMenu = (ev: MouseEvent) => {
      ev.preventDefault();
      selectVar(v.name);
      openVarBaseMenu(v.name, ev.clientX, ev.clientY);
    };
    row.addEventListener('click', openMenu);
    row.addEventListener('contextmenu', openMenu);
  }
  if (!redraw) previousVarValues = next;
  // Signale la ligne courante à l'extension (surlignage dans l'éditeur).
  if (!redraw && state.line !== undefined) vscode.postMessage({ type: 'debugLine', line: state.line });
  updateDebugButtons();
}

// --- Masquage des variables du panneau ---------------------------------------

/** Sélectionne une ligne (surlignage) ; la sélection survit au re-rendu. */
function selectVar(name: string): void {
  selectedVar = name;
  for (const row of Array.from(debugVarsEl.rows)) {
    // Cellule 1 : le nom (la 0 porte l'œil de masquage).
    row.classList.toggle('debug__row--sel', row.cells[1]?.textContent === `${name} :`);
  }
}

/** Ferme le menu flottant des bases ET la liste déroulante des masquées. */
function closeVarMenus(): void {
  document.querySelector('.debug__menu--float')?.remove();
  debugHiddenEl.hidden = true;
}

/** Bases proposées au clic droit, dans l'ordre demandé (libellés traduits). */
const VAR_BASES: { base: VarBase; label: () => string }[] = [
  { base: 'bin', label: () => t('Binary') },
  { base: 'hex', label: () => t('Hexadecimal') },
  { base: 'dec', label: () => t('Decimal') },
  { base: 'char', label: () => t('Character') },
];

/**
 * Menu au clic droit sur une variable : base d'affichage (binaire, hexadécimal,
 * décimal, caractère). La base courante est cochée. Le choix vaut pour la
 * session d'atelier, comme le masquage.
 */
function openVarBaseMenu(name: string, x: number, y: number): void {
  closeVarMenus();
  // Coche la base RÉELLEMENT appliquée : sans choix explicite, c'est celle que
  // le type impose (caractère pour un `char`), pas le décimal.
  const current = varBases.get(name) ?? defaultVarBase(varTypes.get(name));
  const menu = document.createElement('div');
  menu.className = 'debug__menu debug__menu--float';
  const head = document.createElement('div');
  head.className = 'debug__menu-head';
  head.textContent = t('Display of “{0}”', name);
  menu.appendChild(head);
  for (const { base, label } of VAR_BASES) {
    const btn = document.createElement('button');
    // Puce de la base active : ✓ devant, place réservée sinon (libellés alignés).
    btn.textContent = `${base === current ? '✓' : ' '} ${label()}`;
    if (base === current) btn.classList.add('debug__menu-cur');
    btn.addEventListener('click', () => setVarBase(name, base));
    menu.appendChild(btn);
  }
  document.body.appendChild(menu);
  // Calé sur le curseur, ramené dans la fenêtre si le menu déborde.
  const r = menu.getBoundingClientRect();
  menu.style.left = `${Math.min(x, window.innerWidth - r.width - 4)}px`;
  menu.style.top = `${Math.min(y, window.innerHeight - r.height - 4)}px`;
}

/**
 * Applique une base d'affichage à une variable. L'entrée n'est effacée que si le
 * choix REJOINT le défaut du type : effacer sur 'dec' sans regarder le type
 * rendrait un `char` à l'affichage caractère, alors qu'on vient de demander le
 * décimal — le choix explicite doit gagner.
 */
function setVarBase(name: string, base: VarBase): void {
  if (base === defaultVarBase(varTypes.get(name))) varBases.delete(name);
  else varBases.set(name, base);
  closeVarMenus();
  refreshDebugVars();
  postDebugVars();
}

/** Retire une variable du panneau (clic sur son œil). Elle reste suivie. */
function hideVar(name: string): void {
  hiddenVars.add(name);
  if (selectedVar === name) selectedVar = null;
  closeVarMenus();
  refreshDebugVars();
  postDebugVars();
}

/**
 * Pousse les réglages du panneau (masquages + bases) vers l'hôte, qui les grave
 * dans le manifeste du .projix au prochain enregistrement. Un GESTE de
 * l'utilisateur (`dirty`) marque le projet « à enregistrer » (v203) : ces
 * réglages font partie du fichier, les perdre en fermant l'onglet sans que rien
 * ne le signale serait un piège. L'application des réglages relus à l'ouverture
 * ne passe pas par ici — elle ne salit donc jamais un projet propre.
 */
function postDebugVars(dirty = true): void {
  vscode.postMessage({
    type: 'debugVars',
    hidden: [...hiddenVars],
    bases: Object.fromEntries(varBases),
    dirty,
  });
}

/**
 * Re-dessine le panneau depuis le dernier instantané (après un masquage). Rendu
 * « à blanc » : la référence des rouges (`previousVarValues`) n'est PAS avancée,
 * sinon masquer une variable effacerait les changements du pas en cours.
 */
function refreshDebugVars(): void {
  if (lastPauseState) renderDebugPause(lastPauseState, true);
}

/** Liste déroulante du titre : les variables masquées, cliquables pour revenir. */
function toggleHiddenVarsList(): void {
  if (!debugHiddenEl.hidden) { closeVarMenus(); return; }
  closeVarMenus();
  debugHiddenEl.innerHTML = '';
  if (hiddenVars.size === 0) {
    const empty = document.createElement('div');
    empty.className = 'debug__menu-empty';
    empty.textContent = t('No hidden variable — click the 👁 of a variable to hide it.');
    debugHiddenEl.appendChild(empty);
  } else {
    for (const name of [...hiddenVars].sort()) {
      const btn = document.createElement('button');
      btn.textContent = `👁 ${name}`;
      btn.title = t('Show this variable again');
      btn.addEventListener('click', () => {
        hiddenVars.delete(name);
        closeVarMenus();
        refreshDebugVars();
        postDebugVars();
      });
      debugHiddenEl.appendChild(btn);
    }
    const all = document.createElement('button');
    all.className = 'debug__menu-all';
    all.textContent = t('Show all again');
    all.addEventListener('click', () => {
      hiddenVars.clear();
      closeVarMenus();
      refreshDebugVars();
      postDebugVars();
    });
    debugHiddenEl.appendChild(all);
  }
  debugHiddenEl.hidden = false;
}

debugTitleBtn.addEventListener('click', toggleHiddenVarsList);

/**
 * Réglages mémorisés renvoyés par l'extension (ouverture d'un projet, changement
 * de fichier de code) : variables masquées et base d'affichage de chacune. Rien
 * n'est reposté vers l'hôte — ce sont ses propres données.
 */
function applySavedDebugVars(names: string[], bases: Record<string, string>): void {
  hiddenVars.clear();
  for (const name of names) hiddenVars.add(name);
  varBases.clear();
  for (const [name, base] of Object.entries(bases)) {
    // `dec` est l'état par défaut : aucune entrée à créer pour lui.
    if (base === 'hex' || base === 'bin' || base === 'char') varBases.set(name, base);
  }
  closeVarMenus();
  refreshDebugVars();
}

// Clic ailleurs / Échap : referme les menus (sauf clic DANS un menu).
document.addEventListener('pointerdown', (ev) => {
  const el = ev.target as HTMLElement | null;
  if (el?.closest('.debug__menu') || el === debugTitleBtn) return;
  closeVarMenus();
}, true);
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeVarMenus(); });

function updateDebugButtons(): void {
  const paused = engine?.paused ?? false;
  // Hors pas à pas (simulation en cours ou arrêtée), le tableau de variables est
  // un instantané périmé : on le masque. L'historique des changements (rouge)
  // est conservé jusqu'au prochain redémarrage.
  if (!paused) clearDebugVarsDisplay();
  // Les composants restent actionnables même en pause / pas à pas (débogage) :
  // aucun verrou de pointeur n'est posé pendant la simulation.
  pauseBtn.disabled = !engine;
  // Icône seule (bouton sur le canvas) : le libellé passe dans l'info-bulle.
  pauseBtn.textContent = paused ? '▶' : '⏸';
  pauseBtn.title = paused ? t('Resume') : t('Pause - resume the simulation');
  pauseBtn.classList.toggle('primary', paused);
  stepBtn.disabled = !engine || !engine.step;
  if (paused) setStatus(t('Paused'));
}

pauseBtn.addEventListener('click', () => {
  if (!engine) return;
  if (engine.paused) {
    engine.resume();
    inspectorFoldedInPause = false;
    if (inspectorOpenedByPause) {
      inspectorOpenedByPause = false;
      setInspectorFolded(true, false); // la pause l'avait déplié : on rend la place
    }
    setStatus(t('Running…'));
    vscode.postMessage({ type: 'debugResumed' });
  } else {
    engine.pause();
  }
  updateDebugButtons();
});

stepBtn.addEventListener('click', () => {
  engine?.step?.();
  succes.pas();
  updateDebugButtons();
});

// Le bouton de vitesse ne montre QUE l'animal (les pourcentages restent dans la
// liste déroulante) : la face reprend le dessin de l'option choisie, porté par
// son `data-icon` — il n'y a donc rien à tenir en double. Ce sont les animaux
// dessinés par Frank (media/escargot.svg…), pas des emoji ; la liste native,
// elle, ne sait afficher que du texte et garde donc son emoji.
const speedFace = document.getElementById('speed-face') as HTMLImageElement | null;
function updateSpeedFace(): void {
  const icone = speedSelect.selectedOptions[0]?.dataset.icon ?? '';
  if (speedFace && icone) speedFace.src = icone;
}
updateSpeedFace();

function appliquerVitesse(): void {
  speedCustom.hidden = speedSelect.value !== 'custom';
  engine?.setSpeed(vitesseChoisie());
  updateSpeedFace();
  if (!simBanner.hidden) simBanner.textContent = simBannerText(); // le bandeau annonce la vitesse
  resetSpeedBadge(); // le régime change : la mesure repart d'une fenêtre neuve
}
speedSelect.addEventListener('change', appliquerVitesse);
speedCustom.addEventListener('change', appliquerVitesse);
speedCustom.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') appliquerVitesse();
});

// --- Cycle de vie de la simulation -------------------------------------------
function startRun(): void {
  stopRun();
  resetDebugVars(); // nouveau run : l'historique des changements (rouge) repart à zéro
  // Pile inadaptée à l'entrée qu'elle alimente : la carte ne démarre pas.
  const refus = refusAlimentation();
  if (refus) {
    setStatus(refus);
    return;
  }
  try {
    // Fil de simulation : le moteur peut tourner dans un Web Worker, ce qui rend
    // la page fluide (il tient à lui seul ~92 % du fil principal). AVR comme
    // RP2040 : tous deux ignorent le DOM. Réglage `kablix.simulationWorker`, et
    // repli silencieux sur le moteur du fil principal si le bundle n'est pas prêt.
    const workerFit = simWorkerEnabled() && workerReady();
    const pico = isPicoBoard(board);
    // Pico 2 / Pico 2 W : même moteur, autre puce (RP2350, Cortex-M33 à 150 MHz).
    const picoFamille = boardFamily(board) === 'rp2350' ? 'rp2350' : 'rp2040';
    const workerBoard = pico
      ? picoFamille === 'rp2350'
        ? 'pico2'
        : 'pico'
      : board === 'mega'
        ? 'mega'
        : 'uno';
    engine =
      (workerFit
        ? WorkerEngine.create(workerBoard, pico ? picoProgram : unoProgram, pico ? null : unoDebugInfo)
        : null) ??
      (pico
        ? new PicoEngine(picoProgram, picoFamille)
        : new AvrEngine(unoProgram, unoDebugInfo, board === 'mega' ? 'avr2560' : 'avr328'));
  } catch (err) {
    setStatus(t('Error: {0}', err instanceof Error ? err.message : String(err)));
    return;
  }
  // Le fil de simulation est mort en cours de route (il ne peut plus l'être en
  // silence) : on relance TOUT DE SUITE sur le fil principal. `workerReady()` est
  // devenu faux, le relancement monte donc le moteur local — pas de boucle.
  if (engine instanceof WorkerEngine) {
    engine.onFailure = () => {
      setStatus(t('Simulation thread stopped — restarting on the main thread…'));
      startRun();
    };
  }
  // À chaque front GPIO : échantillonner le latch des 7 segments multiplexés
  // (haute fréquence, indispensable pour capter chaque chiffre bref) PUIS
  // demander un rendu (coalescé au rAF).
  engine.onUpdate = () => {
    sampleSevenSegLatches();
    queueRefresh();
  };
  // Le flux série passe par le traceur : les lignes de télémétrie Teleplot
  // (`>nom:valeur`) sont absorbées et tracées, le reste va à la console.
  engine.onSerial = (chunk) => {
    if (chunk) serieProgramme = true;
    const rest = plotter.filterSerial(chunk);
    if (rest) appendSerial(rest);
  };
  engine.onDebugPause = renderDebugPause;
  // Points de journalisation (et erreurs de condition) : écrits côté VS Code,
  // dans un canal de sortie — jamais dans le moniteur série, que le traceur lit.
  if (engine.onDebugLog !== undefined) {
    engine.onDebugLog = (entry) => vscode.postMessage({ type: 'debugLog', ...entry });
  }
  // Pico : le programme tourne d'abord sans instrumentation (pleine vitesse) et
  // n'est relancé en version « pas à pas » qu'au premier point d'arrêt. Le rejeu
  // se fait en silence jusqu'à ce point : on repart d'une console vierge pour ne
  // pas afficher deux fois le début du programme.
  if (engine.onDebugRestart !== undefined) {
    engine.onDebugRestart = (phase) => {
      if (phase === 'start') {
        clearSerial();
        setStatus(t('Restarting in debug mode…'));
      } else if (engine && !engine.paused) {
        setStatus(t('Running…'));
      }
    };
  }
  // MicroPython : le firmware met quelques secondes à démarrer puis le script
  // est injecté par le raw REPL. Sans ce signal, le message « Démarrage
  // MicroPython… » restait affiché tout le temps de la simulation.
  if (engine.onRunning !== undefined) {
    engine.onRunning = () => {
      if (engine && !engine.paused) setStatus(t('Running…'));
      armSpeedBadge(); // le démarrage est fini : la vitesse redevient mesurable
    };
  }
  // Sondes internes : toute tension posée sur une broche analogique (capteurs,
  // potentiomètres…) est tracée en volts — la Vref dépend de la famille de carte.
  {
    const vref = isPicoBoard(board) ? 3.3 : 5;
    const engineSetAnalog = engine.setAnalog.bind(engine);
    engine.setAnalog = (pin, fraction) => {
      engineSetAnalog(pin, fraction);
      plotter.probe(probeLabel(board, pin), Math.round(fraction * vref * 1000) / 1000);
    };
  }
  plotter.start(); // nouvelles courbes à chaque run (comme la console)
  compteurConso.reinitialiser();
  chargesBatteries.clear();
  lisseursBatteries.clear();
  alerteesChargeBasse.clear();
  carteDemarree = false;
  // Pont réseau Pico W : le moteur publie les requêtes, l'hôte fait le vrai
  // fetch et renvoie la réponse (message 'netResponse').
  if (engine.onNetRequest !== undefined) {
    engine.onNetRequest = (req) => vscode.postMessage({ type: 'net', request: req });
  }
  engine.setSpeed(vitesseChoisie());
  engine.setBreakpoints?.(breakpoints);
  sevenSegLatch = new Map(); // nouveau run : les chiffres mémorisés repartent à zéro
  sevenSegStable = new Map();
  // Composants grillés « remplacés » à chaque nouveau lancement : on retire
  // aussi le hissage z=70 posé par markBurned (l'explosion disparaît au 1er tick,
  // mais un composant qui ne serait plus rafraîchi resterait devant les fils).
  for (const id of burnedLeds) editor.setBurned(id, false);
  for (const id of burnedPcas) editor.setBurned(id, false);
  for (const id of burnedCaps) editor.setBurned(id, false);
  for (const id of burnedMotors) editor.setBurned(id, false);
  for (const id of blownDrivers) editor.setBurned(id, false);
  for (const id of burnedIcs) editor.setBurned(id, false);
  for (const id of burnedResistors) editor.setBurned(id, false);
  refroidirResistances();
  for (const id of burnedBoards) editor.setBurned(id, false);
  effacerPilesExplosees();
  burnedBoards.clear(); // carte survoltée « remplacée » à chaque lancement
  burnedIcs.clear(); // circuits intégrés détruits « remplacés » eux aussi
  effacerMessagesDefaut(); // messages de défaut du run précédent
  burnedResistors.clear(); // résistances parties en fumée « remplacées » de même
  burnedLeds.clear(); // LED grillées « remplacées » à chaque nouveau lancement
  burnedPcas.clear(); // carte 16 servos grillée « remplacée » à chaque lancement
  burnedCaps.clear(); // condensateurs claqués « remplacés » eux aussi
  burnedMotors.clear(); // moteurs survoltés « remplacés » à chaque lancement
  blownDrivers.clear(); // transistors percés par une bobine sans roue libre
  ledLumFactor.clear();
  capVolts.clear(); // tension de départ redécidée à chaque simulation (capacitorStartVolts)
  capLevels.clear();
  capLastMs = null;
  clearCapSamplers(); // (le moteur est neuf : on repart sans échantillonneur)
  analogWaves.clear(); // et sans forme d'onde héritée du run précédent
  clearRelayFaults(); // défauts de câblage des relais re-signalés au 1er enclenchement
  // Filet : le câblage des entrées touche à tous les composants du schéma, y
  // compris ceux de la bibliothèque. Une exception y laissait la simulation
  // MORTE et MUETTE — barre d'état figée sur « Arrêté », aucun message. On
  // préfère démarrer quand même, en disant tout haut ce qui a manqué.
  // Les périphériques de bus (I²C, SPI) naissent du même schéma : même filet.
  // `true` = lancement : nouvelle mesure pour l'analyseur.
  try {
    buildI2cDevices();
    rebind(true);
    // Les réglages de « 0s » doivent être en place dès la première instruction.
    environnementT0 = null;
    lancerEnvironnement(0);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error('bindInputs', err);
    appendSerial(`
── ${t('Wiring error')} ──
${detail}
`);
    signalerMessage(t('Error: {0}', detail));
  }
  engine.start();
  resetSpeedBadge(); // fenêtre de mesure de vitesse remise à zéro
  resetSimGauge(true); // compteurs du canvas : chrono à zéro, affichés
  // Un script MicroPython commence par un démarrage LENT par nature (boot du
  // firmware puis injection par le raw REPL) : on ne mesure la vitesse qu'à
  // partir de `onRunning`. Sketch AVR ou REPL interactif : rien à attendre.
  speedArmed = !(
    isPicoBoard(board) && picoProgram.kind === 'flash' && !!picoProgram.script
  );
  ouvrirGrandeursAuLancement();
  startRenderLoop(); // rendu continu tant que le moteur tourne
  editor.setLocked(true); // schéma figé pendant la simulation
  showSimBanner(true); // bandeau permanent « Simulation en cours »
  useDebugAsInspector(true); // Variables à la place des Propriétés
  // Bibliothèque repliée pendant la simulation (réglage, actif par défaut) : le
  // schéma est figé, on n'y pose plus de composant, et la place va au dessin.
  // Repliée par la simulation seulement si l'élève l'avait laissée ouverte —
  // sinon l'arrêt la rouvrirait alors qu'il l'avait fermée lui-même.
  if (foldLibraryOnRun && !paletteFolded) {
    paletteFoldedByRun = true;
    setPaletteFolded(true, false); // pas persisté : c'est l'état de course, pas un choix
  }
  // Analyseur logique : au moins une pince posée = son onglet s'ouvre tout seul
  // (Frank, v2026.9.4.90). `pousserVoiesLogiques()` relit le schéma, donc les
  // voies partent à jour ; sans pince, on n'ouvre rien — un onglet vide ne dirait
  // rien à l'élève.
  if (logicProbeVoies(editor.diagram).length > 0) {
    ouvrirAnalyseur();
    // Variables repliées AUSSI quand l'analyseur s'ouvre (Frank, 24/09) : la
    // place va aux courbes. Même règle que la bibliothèque — seulement si
    // c'était ouvert, et rouvert à l'arrêt.
    if (foldLibraryOnRun && !inspectorFolded) {
      inspectorFoldedByRun = true;
      setInspectorFolded(true, false);
    }
  }
  runBtn.disabled = true;
  stopBtn.disabled = false;
  const isPython = isPicoBoard(board) && picoProgram.kind === 'flash' && !!picoProgram.script;
  const isRepl = isPicoBoard(board) && picoProgram.kind === 'flash' && !picoProgram.script;
  runIsPython = isPython;
  // Lancer le REPL ouvre la console (sans mémoriser : choix de course, pas de
  // l'élève) — AVANT setReplMode, dont le focus échoue sur une section masquée.
  if (isRepl && !serialVisible) setSerialVisible(true, false);
  // Programme MicroPython : même console-terminal que le REPL (frappes brutes,
  // Ctrl-C), comme sur la carte réelle — le moteur retient les frappes tant
  // qu'il injecte le script. Toute Pico passe par là : elle n'a plus de ligne
  // « Envoyer au microcontrôleur ».
  setReplMode(isPicoBoard(board), isRepl);
  updateDebugButtons();
  setStatus(
    isPython
      ? t('Starting MicroPython… (a few seconds)')
      : isRepl
        ? t('REPL ready — type your commands in the console')
        : t('Running…')
  );
  runLinter();
  succesLancement();
  // EN DERNIER : un défaut de câblage du robot doit rester lisible dans la barre
  // d'état, il ne serait pas vu s'il partait avant le « Démarrage… ».
  reportAraigneeWiring();
}

/**
 * Linter électronique (feuille de route n°3) : relit le code face au schéma.
 * Un constat n'arrête JAMAIS la simulation : cadre rouge + étiquette sur la
 * pièce (la carte, ou le composant câblé), une ligne par constat dans la
 * console, et la phrase du premier dans la barre d'état.
 */
function runLinter(): void {
  if (!lintEnabled || !lintSource) return;
  let constats: ReturnType<typeof lint>;
  try {
    constats = lint(lintSource.text, lintSource.lang, editor.diagram);
  } catch (err) {
    console.error('linter', err); // le linter ne doit jamais gêner la simulation
    return;
  }
  armerPieges(constats);
  for (const c of constats) defautsVus.add(`lint:${c.rule}`);
  if (constats.length === 0) return;
  const parPiece = new Map<string, string[]>();
  for (const c of constats) {
    const liste = parPiece.get(c.partId) ?? [];
    liste.push(t(c.note));
    parPiece.set(c.partId, liste);
  }
  for (const [id, notes] of parPiece) {
    lintNotes.set(id, [...new Set(notes)]);
    editor.setFaulty(id, true, [...new Set(notes)].join('\n'));
  }
  // La broche en cause est sur la carte, même quand le cadre entoure le composant câblé.
  const carteLint = editor.diagram.parts.find((p) => partDef(p.type).kind === 'mcu');
  if (carteLint) for (const c of constats) if (c.pin) editor.setFaultyPin(carteLint.id, c.pin, true);
  appendSerial(`\n── ${t('Code check')} ──\n${constats.map((c) => `⚠ ${t(c.message, ...c.args)}`).join('\n')}\n`);
  for (const c of constats) signalerMessage(t(c.message, ...c.args));
}

/**
 * Messages de défaut : partie BASSE du panneau Variables — plus dans la barre
 * d'état. Les messages DESTRUCTEURS (composant grillé, carte détruite) sont en
 * jaune sur rouge ; les autres suivent les couleurs du thème. Le panneau se
 * déplie s'il était replié (sinon le message resterait invisible).
 */
const debugErrorsEl = document.getElementById('debug-errors') as HTMLDivElement;
let messagesDefaut: Array<{ texte: string; destructif: boolean }> = [];
/** Courant en A → mA arrondi, pour les messages de défaut de courant. */
function mA(amps: number): number {
  return Math.round(amps * 1000);
}

function signalerMessage(texte: string, destructif = false): void {
  const deja = messagesDefaut.find((m) => m.texte === texte);
  if (deja) deja.destructif ||= destructif;
  else messagesDefaut.push({ texte, destructif });
  afficherMessagesDefaut();
  if (inspectorFolded) setInspectorFolded(false, false);
}
function effacerMessagesDefaut(): void {
  messagesDefaut = [];
  afficherMessagesDefaut();
}
function afficherMessagesDefaut(): void {
  debugErrorsEl.replaceChildren();
  debugErrorsEl.hidden = messagesDefaut.length === 0;
  for (const m of messagesDefaut) {
    const ligne = document.createElement('div');
    ligne.className = `debug__msg${m.destructif ? ' debug__msg--destructif' : ''}`;
    remplirAvecGras(ligne, `${m.destructif ? '🔥' : '⚠'} ${m.texte}`);
    debugErrorsEl.append(ligne);
  }
}

/** Notes déjà portées par chaque cadre rouge du linter (un piège d'exécution s'y ajoute). */
const lintNotes = new Map<string, string[]>();
/** Minuteries des pièges à code (broche en l'air, boucle bloquante) : coupées à l'arrêt. */
let piegesTimers: number[] = [];

/**
 * Pièges à code (feuille de route n°4) : le linter a vu juste dans le texte, ici
 * l'EXÉCUTION le rend visible.
 * - Broche en l'air : certaine d'après le schéma ; on la fait OSCILLER, comme une
 *   vraie entrée flottante, pour que l'élève voie le défaut au lieu de le lire.
 * - Boucle bloquante (`while (digitalRead(2) == LOW);`) : le motif est lu dans le
 *   texte, puis confirmé par l'exécution — la broche attendue reste au niveau qui
 *   retient la boucle, et rien ne bouge nulle part pendant 3 s simulées.
 * Aucun des deux n'arrête la simulation, et les deux se taisent au moindre doute.
 */
function armerPieges(constats: ReturnType<typeof lint>): void {
  stopPieges();
  if (!lintSource) return;
  // 1. Broches en l'air : bruit sur l'entrée.
  const enLair = constats.filter((c) => c.rule === 'read-unwired');
  if (enLair.length > 0) {
    piegesTimers.push(
      window.setInterval(() => {
        if (!engine || engine.paused) return;
        for (const c of enLair) {
          if (c.lecture === 'analog') engine.setAnalog(c.pin, Math.random());
          else engine.setInput(c.pin, Math.random() < 0.5);
        }
      }, 120),
    );
  }
  // 2. Boucles bloquantes.
  let pieges: ReturnType<typeof piegesExecution>;
  try {
    pieges = piegesExecution(lintSource.text, lintSource.lang, editor.diagram);
  } catch (err) {
    console.error('pièges', err);
    return;
  }
  if (pieges.boucles.length === 0) return;
  const carte = editor.diagram.parts.find((p) => partDef(p.type).kind === 'mcu');
  if (!carte) return;
  const signalees = new Set<number>();
  let signature = '';
  let depuisMs = -1;
  let activiteSerie = serialActivity;
  piegesTimers.push(
    window.setInterval(() => {
      if (!engine || engine.paused || !engine.simulatedMs) return;
      const maintenant = engine.simulatedMs();
      const vus = [...new Set(pieges.pilotees)].map((p) => (engine!.readDigital(p) ? '1' : '0')).join('');
      const attendues = pieges.boucles.map((b) => (engine!.readDigital(b.pin) === b.niveau ? '1' : '0')).join('');
      const sig = `${vus}|${attendues}|${engine.sleepMs?.() ?? 0}`;
      if (sig !== signature || activiteSerie !== serialActivity || attendues.indexOf('1') < 0) {
        signature = sig;
        activiteSerie = serialActivity;
        depuisMs = maintenant;
        return;
      }
      if (depuisMs < 0 || maintenant - depuisMs < 3000) return;
      pieges.boucles.forEach((b, i) => {
        if (attendues[i] !== '1' || signalees.has(b.line)) return;
        signalees.add(b.line);
        const msg = 'Line {0}: the program is stuck waiting for pin {1}';
        const nom = lintSource!.lang === 'py' ? b.pin : /^\d+$/.test(b.pin) ? `D${b.pin}` : b.pin;
        const note = 'This loop does nothing but wait for the pin to change: while it lasts, the program can do nothing else. Use an interrupt (attachInterrupt / pin.irq) so the program stays free.';
        const notes = [...(lintNotes.get(carte.id) ?? []), t(note)];
        lintNotes.set(carte.id, notes);
        editor.setFaulty(carte.id, true, notes.join('\n'));
        editor.setFaultyPin(carte.id, b.pin, true);
        appendSerial(`\n── ${t('Code check')} ──\n⚠ ${t(msg, String(b.line), nom)}\n`);
        signalerMessage(t(msg, String(b.line), nom));
      });
    }, 250),
  );
}

// --------------------------------------------------------------------------
// Succès (feuille de route n°6)
// --------------------------------------------------------------------------

const succes = new SuiviSucces(etatVierge(), (def) => annoncerSucces(def));
/** L'état d'un projet à l'autre est confié à l'hôte : on le reçoit une seule fois. */
let succesCharge = false;
let succesTimer = 0;
let nbPointsArret = 0;
/** Le programme a écrit sur la liaison série pendant ce lancement. */
let serieProgramme = false;
/** Courant moyen de la carte depuis le lancement (A), null tant qu'on ne sait pas. */
let consoMoyenneA: number | null = null;
/** Défauts vus pendant ce lancement : `lint:<règle>` et `burn:<type>`. */
const defautsVus = new Set<string>();
/** Fronts comptés par broche câblée : niveau précédent, et totaux. */
let frontsSuivis = new Map<string, boolean>();
let frontsSortie = 0;
let frontsInterruption = 0;
let broches = { pilotees: new Set<string>(), interruptions: new Set<string>() };

function sauverSucces(): void {
  vscode.postMessage({ type: 'succesSave', etat: succes.etat });
}

const succesToast = document.getElementById('succes-toast') as HTMLDivElement | null;
let succesToastTimer = 0;
let succesToastDepuis = 0;
// Un clic n'importe où efface l'annonce — sauf celui qui l'a provoquée (annonce posée PENDANT son traitement).
document.addEventListener(
  'click',
  (e) => {
    if (succesToast && !succesToast.hidden && e.timeStamp > succesToastDepuis) succesToast.hidden = true;
  },
  true,
);

function annoncerSucces(def: DefSucces): void {
  sauverSucces();
  if (!succesToast) return;
  succesToast.replaceChildren();
  const titre = document.createElement('strong');
  titre.textContent = `🏅 ${t('Badge earned')} — ${t(def.titre)}`;
  const texte = document.createElement('span');
  texte.textContent = t(def.atteste);
  succesToast.append(titre, texte);
  succesToast.hidden = false;
  succesToast.classList.remove('succes-toast--in');
  void succesToast.offsetWidth; // relance l'animation
  succesToast.classList.add('succes-toast--in');
  succesToastDepuis = performance.now();
  window.clearTimeout(succesToastTimer);
  succesToastTimer = window.setTimeout(() => {
    succesToast.hidden = true;
  }, 5000);
  renderSuccesPanel();
}

/** Les fronts des broches câblées, comptés à chaque image (un clignotement rapide passerait entre deux relevés). */
function observerFronts(): void {
  if (!engine) return;
  for (const [pin, avant] of frontsSuivis) {
    const niveau = engine.readDigital(pin);
    if (niveau === avant) continue;
    frontsSuivis.set(pin, niveau);
    if (broches.interruptions.has(pin)) frontsInterruption++;
    else if (broches.pilotees.has(pin)) frontsSortie++;
  }
}

function infoLancement(): InfoLancement {
  const d = editor.diagram;
  const kinds = d.parts.map((p) => partDef(p.type).kind);
  const protocoles = new Set<ProtocoleSucces>();
  for (const k of kinds) {
    if (k === 'i2c-lcd' || k === 'i2c-pwm' || k === 'i2c-oled') protocoles.add('i2c');
    if (k === 'spi-oled' || k === 'spi-tft' || k === 'spi-sd') protocoles.add('spi');
  }
  const pro = editor.proprete();
  const maintenant = new Date();
  const jour = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, '0')}-${String(maintenant.getDate()).padStart(2, '0')}`;
  return {
    projet: currentProjectName ?? 'untitled',
    jour,
    source: lintSource?.text ?? null,
    composants: d.parts.length,
    etiquettes: d.texts?.length ?? 0,
    fils: pro.total,
    filsPropres: pro.propres,
    protocoles: [...protocoles],
    transistor: kinds.includes('transistor'),
    pontNiveau: pontsNiveauLogique(d, (id) => psuLiveVolts(id)).length > 0,
  };
}

function succesLancement(): void {
  defautsVus.clear();
  serieProgramme = false;
  consoMoyenneA = null;
  frontsSortie = 0;
  frontsInterruption = 0;
  // Broches câblées sur la carte : celles dont on compte les fronts.
  const carte = editor.diagram.parts.find((p) => partDef(p.type).kind === 'mcu');
  frontsSuivis = new Map();
  broches = { pilotees: new Set(), interruptions: new Set() };
  if (carte) {
    const cablees = new Set<string>();
    for (const w of editor.diagram.wires) {
      if (w.a.partId === carte.id) cablees.add(w.a.pin);
      if (w.b.partId === carte.id) cablees.add(w.b.pin);
    }
    const irq = lintSource ? new Set(piegesExecution(lintSource.text, lintSource.lang, editor.diagram).interruptions) : new Set<string>();
    for (const pin of cablees) {
      if (irq.has(pin)) broches.interruptions.add(pin);
      else broches.pilotees.add(pin);
      frontsSuivis.set(pin, false);
    }
  }
  succes.lancement(infoLancement());
  succes.pointsArret(nbPointsArret);
  window.clearInterval(succesTimer);
  succesTimer = window.setInterval(succesTick, 500);
}

function succesTick(): void {
  if (!engine || engine.paused || !engine.simulatedMs) return;
  const read = (name: string): boolean => engine!.readDigital(name);
  const grilles = new Set<string>([...burnedLeds, ...burnedResistors, ...burnedBoards, ...burnedMotors, ...burnedCaps, ...burnedIcs, ...burnedPcas, ...blownDrivers]);
  if (burnedLeds.size > 0) defautsVus.add('burn:led');
  if (burnedResistors.size > 0) defautsVus.add('burn:resistor');
  if (burnedBoards.size > 0) defautsVus.add('burn:board');
  if (burnedMotors.size > 0) defautsVus.add('burn:motor');
  if (burnedCaps.size > 0) defautsVus.add('burn:capacitor');
  if (burnedIcs.size > 0) defautsVus.add('burn:ic');
  if (burnedPcas.size > 0) defautsVus.add('burn:pca');
  if (blownDrivers.size > 0) defautsVus.add('burn:transistor');
  let moteurSain = false;
  for (const st of motorFrame.values()) {
    if (st.fault !== 'none') defautsVus.add(`motor:${st.fault}`);
    else if (st.powered && st.speed > 0.05) moteurSain = true;
  }
  let ledSaine = false;
  for (const part of editor.diagram.parts) {
    if (partDef(part.type).kind !== 'led' || partDef(part.type).custom || burnedLeds.has(part.id)) continue;
    if (!ledOn(editor.diagram, part.id, read)) continue;
    const circ = ledPowerCircuit(editor.diagram, part.id, psuLiveVolts);
    if (circ.ohms !== null && circ.ohms > 0 && (ledLumFactor.get(part.id) ?? 0) > 0.05) ledSaine = true;
  }
  const instrument = editor.diagram.parts.some((p) => {
    const k = partDef(p.type).kind;
    return (k === 'meter' || k === 'scope') && editor.diagram.wires.some((w) => w.a.partId === p.id || w.b.partId === p.id);
  });
  const instantane: Instantane = {
    tMs: engine.simulatedMs(),
    ledSaine,
    grilles: [...grilles],
    defauts: [...defautsVus],
    moteurSain,
    frontsSortie,
    frontsInterruption,
    instrument,
    serie: serieProgramme,
    courantMoyenA: consoMoyenneA,
  };
  succes.tick(instantane);
  if (succesChange()) sauverSucces();
}

/** Vrai quand l'état a bougé depuis la dernière sauvegarde (protocoles vus, lancements du jour). */
let succesEmpreinte = '';
function succesChange(): boolean {
  const e = JSON.stringify([succes.etat.protocoles, succes.etat.assidu]);
  if (e === succesEmpreinte) return false;
  succesEmpreinte = e;
  return true;
}

function succesArret(): void {
  window.clearInterval(succesTimer);
  succes.arret();
  if (succesChange()) sauverSucces();
}

// Panneau des succès : deux familles, seuls les badges obtenus (ouvert par le menu hamburger).
const succesBtn = document.getElementById('more-succes');
const succesPanel = document.getElementById('succes-panel') as HTMLDivElement | null;

function renderSuccesPanel(): void {
  if (!succesPanel || succesPanel.hidden) return;
  const obtenus = Object.keys(succes.etat.obtenus).length;
  const entete = document.createElement('div');
  entete.className = 'succes-panel__head';
  const titre = document.createElement('strong');
  titre.textContent = `🏅 ${t('Achievements')} — ${obtenus}/${SUCCES.length}`;
  const fermer = document.createElement('button');
  fermer.className = 'succes-panel__close';
  fermer.textContent = '✕';
  fermer.title = t('Close');
  fermer.addEventListener('click', () => {
    succesPanel.hidden = true;
  });
  entete.append(titre, fermer);
  const corps = document.createElement('div');
  corps.className = 'succes-panel__body';
  for (const famille of ['maitrise', 'effort'] as const) {
    const h = document.createElement('h4');
    h.textContent = famille === 'maitrise' ? t('Proof of mastery') : t('Effort and process');
    corps.append(h);
    const obtenusFamille = SUCCES.filter((s) => s.famille === famille && succes.etat.obtenus[s.id] !== undefined);
    if (obtenusFamille.length === 0) {
      const vide = document.createElement('div');
      vide.className = 'succes-item__text';
      vide.textContent = t('No badge yet');
      corps.append(vide);
    }
    for (const def of obtenusFamille) {
      const date = succes.etat.obtenus[def.id];
      const ligne = document.createElement('div');
      ligne.className = 'succes-item';
      const icone = document.createElement('span');
      icone.className = 'succes-item__icon';
      icone.textContent = '🏅';
      const txt = document.createElement('div');
      const nom = document.createElement('strong');
      nom.textContent = t(def.titre);
      const att = document.createElement('div');
      att.className = 'succes-item__text';
      att.textContent = t(def.atteste);
      txt.append(nom, att);
      const quand = document.createElement('div');
      quand.className = 'succes-item__date';
      quand.textContent = new Date(date).toLocaleDateString();
      txt.append(quand);
      ligne.append(icone, txt);
      corps.append(ligne);
    }
  }
  succesPanel.replaceChildren(entete, corps);
}

succesBtn?.addEventListener('click', () => {
  if (!succesPanel) return;
  succesPanel.hidden = !succesPanel.hidden;
  renderSuccesPanel();
});

function stopPieges(): void {
  for (const id of piegesTimers) window.clearInterval(id);
  piegesTimers = [];
}

function stopRun(): void {
  succesArret();
  refroidirResistances();
  stopPieges();
  execution = null; // les composants sont remis à neuf plus bas
  environnementT0 = null;
  lintNotes.clear();
  effacerMessagesDefaut();
  buzzerAudio.stopAll(); // coupe les sons de buzzer
  retirerEntrees();
  engine?.dispose();
  engine = null;
  majGrandeurs(); // plus de moteur : panneau et bouton disparaissent
  clearCapSamplers(); // plus de moteur : les échantillonneurs RC n'ont plus de sens
  setReplMode(false);
  plotter.stop(); // courbes figées mais conservées pour analyse
  // L'analyseur fige sa vue sur ce qu'il a capturé : c'est la mesure, on ne
  // l'effacera qu'au prochain lancement. La capture part aussi vers l'hôte pour
  // être écrite dans le .projix — un onglet rouvert demain doit montrer la
  // dernière mesure, pas du vide.
  vscode.postMessage({ type: 'analyseurArret' });
  if (logicCapture.length > 0) {
    vscode.postMessage({
      type: 'analyseurCapture',
      capture: {
        voies: logicCapture.map((c) => ({
          voie: c.voie,
          nom: c.nom,
          pin: c.pin,
          fronts: c.fronts,
          niveauInitial: c.niveauInitial,
        })),
      },
    });
  }
  stopRenderLoop(); // fin du rendu continu
  resetSpeedBadge(); // plus de simulation : plus d'alerte de ralentissement
  resetSimGauge(false); // ni chrono ni vitesse hors simulation
  editor.setLocked(false); // édition du schéma de nouveau possible
  reporterAmbiance();
  showSimBanner(false); // masque le bandeau de simulation
  clearRelayFaults(); // plus de simulation : les cadres rouges n'ont plus de sens
  // Arrêt (ou nouveau lancement, qui commence par un stopRun) : on repart d'un
  // état propre — console vidée et composants réinitialisés (LED éteintes,
  // afficheurs vides…). Idem au (re)chargement d'un programme Python.
  clearSerial();
  // Nettoyage des comportements embarqués (code tiers : une exception ne doit
  // pas laisser la simulation à moitié arrêtée).
  for (const el of elementsWithBehavior) {
    try {
      el.destroyBehavior?.();
    } catch (err) {
      console.error('behavior destroy', err);
    }
  }
  elementsWithBehavior.clear();
  // Projecteurs DMX : le dessin reprend ses couleurs d'origine (resetVisuals ne
  // sait rien de ces groupes recolorés à la volée).
  for (const partId of dmxTargets.keys()) {
    const el = editor.elementOf(partId) as unknown as { setGroupColor?(id: string, color: string | null): void } | null;
    el?.setGroupColor?.('LED', null);
  }
  dmxTargets.clear();
  editor.resetVisuals();
  // resetVisuals recrée chaque composant : une sonde branchée par un fil perd
  // son `relie` (déduit du câblage, jamais enregistré) et repasserait au gris.
  colorerSondesReliees();
  useDebugAsInspector(false); // Propriétés de nouveau dans la colonne de droite
  // La bibliothèque ne se rouvre QUE si c'est la simulation qui l'avait repliée.
  if (paletteFoldedByRun) {
    paletteFoldedByRun = false;
    setPaletteFolded(false, false);
  }
  // Arrêt en pleine pause : si l'élève avait replié le panneau, son repli revient.
  inspectorFoldedInPause = false;
  if (inspectorOpenedByPause) {
    inspectorOpenedByPause = false;
    if (!inspectorFoldedByRun) setInspectorFolded(true, false);
  }
  if (inspectorFoldedByRun) {
    inspectorFoldedByRun = false;
    setInspectorFolded(false, false);
  }
  runBtn.disabled = false;
  stopBtn.disabled = true;
  vscode.postMessage({ type: 'debugResumed' });
  updateDebugButtons();
  setStatus(t('Stopped'));
}

// Modifications non enregistrées : vrai dès la première édition utilisateur,
// remis à faux après un enregistrement réussi ou le chargement d'un projet.
// Un chargement programmatique (loadProject/importWokwi) déclenche aussi
// onChange : `loadingProject` le neutralise le temps du chargement.
let projectDirty = false;
let loadingProject = false;
let currentProjectName: string | null = null;
/** Le .Projix a été supprimé du disque pendant qu'il est ouvert ici. */
let currentProjectDeleted = false;
function setDirty(dirty: boolean): void {
  if (dirty === projectDirty) return;
  projectDirty = dirty;
  renderProjectName();
  // Joint le schéma courant : l'hôte le garde pour proposer un enregistrement
  // si l'onglet est fermé alors que des modifications ne sont pas enregistrées.
  vscode.postMessage({ type: 'projectDirty', dirty, diagram: dirty ? editor.serialize() : undefined, board });
}

// Nom du projet dans la barre Kablix. Le point « non enregistré » n'est PLUS
// affiché ici : le point ● NATIF de l'onglet VS Code (croix de fermeture) est le
// seul indicateur, il suffit. (L'état projectDirty reste utilisé côté hôte pour
// le garde-fou de fermeture et le hot-exit.)
function renderProjectName(): void {
  projectNameEl.replaceChildren();
  if (currentProjectName) projectNameEl.append(`— ${currentProjectName}`);
  // Projet supprimé sous le nez de l'atelier : nom BARRÉ en rouge (le schéma
  // reste ouvert et enregistrable, mais plus rien ne l'attend sur le disque).
  projectNameEl.classList.toggle('project-name--deleted', currentProjectDeleted);
  projectNameEl.title = currentProjectDeleted && currentProjectName
    ? t('Project {0} has been deleted from disk — save it again to keep it', currentProjectName)
    : currentProjectName
      ? t('Current project: {0}', currentProjectName)
      : t('Current project');
}

// Vrai pendant qu'on applique un undo/redo demandé par l'HÔTE (VS Code
// CustomEditor) : l'onChange qui en résulte ne doit PAS refaire remonter un
// nouvel edit (sinon la pile VS Code se désynchronise).
let applyingHostUndo = false;

editor.onChange = () => {
  majBoutonAmbiance();
  persistState();
  if (!loadingProject) {
    // « modifié » = l'état diffère du dernier enregistrement (pas un simple « a
    // changé ») : un aller-retour pose→annulation, ou suppression→annulation,
    // qui ramène au même schéma efface bien le point ●.
    const dirty = editor.isDirty();
    setDirty(dirty);
    if (dirty && !engine && !reportAmbiance) succes.modification(); // « À l'instrument » : on change le montage après avoir mesuré
    // Tient à jour côté hôte le schéma « à enregistrer » (setDirty ne renotifie
    // pas quand l'état dirty ne change pas) — utile si l'onglet est fermé.
    vscode.postMessage({ type: 'syncDiagram', diagram: editor.serialize(), board });
    // Édition utilisateur (pas un undo/redo piloté par VS Code) : notifie l'hôte
    // pour empiler un edit dans le CustomEditor → point ● natif + Ctrl+Z natif.
    // UNIQUEMENT si l'état s'écarte réellement du dernier enregistrement : un
    // onChange « neutre » après chargement (settle, re-rendu) ne doit PAS empiler
    // d'edit, sinon un projet propre rouvert apparaît « à enregistrer » (● natif).
    if (!applyingHostUndo && dirty) {
      vscode.postMessage({ type: 'docEdit', diagram: editor.serialize(), board });
    }
  }
  if (engine) {
    rebind();
    majGrandeurs();
  } else if (pilesExplosees.size > 0 && signatureFils() !== filsALExplosion) effacerPilesExplosees();
  // Sondes de l'analyseur : une pince posée, déplacée ou étiquetée doit
  // apparaître dans l'onglet TOUT DE SUITE, simulation ou non. Sans cela
  // l'élève poserait sa pince et ne verrait rien avant le lancement suivant.
  //
  // MAIS PAS PENDANT UN CHARGEMENT : `loadDiagram` notifie plusieurs fois (le
  // `clear()` d'abord, puis le montage, les composants AVANT les fils). Une
  // sonde reliée par un fil n'a alors aucune broche à suivre et ressortait en
  // défaut ; l'onglet, qui ne retient que les voies saines, jetait les fronts
  // de la capture qu'il venait de restaurer. Le chargement se termine par un
  // `notify()` sur le schéma complet, qui pousse les vraies voies.
  if (!loadingProject) pousserVoiesLogiques();
  // Composant ajouté, retiré ou renommé : des lignes du texte peuvent en dépendre.
  if (!loadingProject) verifierEnvironnement();
};

// Changement de VUE (zoom / déplacement de la page) : on persiste la caméra sans
// marquer le projet « modifié » (pas de point ●, pas d'edit annulable). Elle est
// gardée dans l'état webview (survit au déplacement d'onglet) et poussée à l'hôte
// pour être écrite au prochain enregistrement. Pas envoyé pendant un chargement.
editor.onCameraChange = () => {
  if (loadingProject) return;
  persistState();
  vscode.postMessage({ type: 'syncDiagram', diagram: editor.serialize(), board });
};

// Ambiance commune : le bouton suit l'état du projet (bascule, ouverture).
editor.onAmbianceChange = (actif) => {
  toggleAmbianceBtn.classList.toggle('is-on', actif);
  toggleAmbianceBtn.setAttribute('aria-pressed', String(actif));
  if (engine && actif) setGrandeursVisible(true);
};

/**
 * Le bouton n'apparaît que s'il sert : deux composants au moins partagent une
 * grandeur (Frank, 16/12/2026). La bascule, elle, garde son état : un capteur
 * retiré puis remis la retrouve comme elle était.
 */
function majBoutonAmbiance(): void {
  toggleAmbianceBtn.hidden = !grandeurPartagee(editor.diagram.parts);
}

// Persistance de l'atelier dans l'état de la webview : il survit ainsi au
// déplacement de l'onglet (passage en plein écran, autre groupe d'éditeurs…)
// qui recharge la webview et effaçait auparavant le schéma.
function persistState(): void {
  vscode.setState({ diagram: editor.serialize(), board, labelsMode, showIds } satisfies PersistedState);
}

/**
 * Lancement de la simulation : si aucun programme n'a encore été compilé/chargé,
 * on compile d'abord le fichier de code (la compilation enchaîne sur le run).
 * Sinon, on démarre directement.
 */
function requestRun(): void {
  // ▶ délègue à l'hôte : il (re)compile le fichier de code si le source a changé
  // (ou si rien n'est encore chargé), sinon il répond 'runCached' et on relance
  // le binaire déjà en mémoire. L'utilisateur exécute ainsi toujours sa dernière
  // version, sans bouton « Compiler » séparé.
  buzzerAudio.resume(); // geste utilisateur : autorise le son du buzzer
  if (!hasCodeFile) blinkCodeFileBtn(); // aucun fichier choisi : avertissement clignotant
  setStatus(t('Compiling…'));
  entrerCompilation();
  vscode.postMessage({ type: 'compile', board, onlyIfChanged: programLoaded });
}

/**
 * État « compilation » : de ▶ jusqu'au `compileEnd` de l'hôte. Rapport 05a0531b
 * (01/12/2026) : « Compilation… » affiché à vie, ■ grisé (pas encore de moteur),
 * schéma toujours éditable — l'hôte ne répondait plus et seul un redémarrage de
 * VS Code en sortait. Désormais ■ arrête la compilation, et un hôte qui
 * n'accuse pas réception du ▶ est signalé.
 */
let compilationEnCours = false;
let gardeHote: ReturnType<typeof setTimeout> | undefined;
/** Délai d'accusé de réception du ▶ par l'hôte (réponse immédiate s'il est vivant). */
const DELAI_ACCUSE_MS = 8000;

function entrerCompilation(): void {
  compilationEnCours = true;
  stopBtn.disabled = false;
  clearTimeout(gardeHote);
  gardeHote = setTimeout(() => {
    gardeHote = undefined;
    setStatus(t('Kablix is not responding: reload the window (Ctrl+Shift+P, then “Reload Window”).'));
  }, DELAI_ACCUSE_MS);
}

function sortirCompilation(): void {
  compilationEnCours = false;
  clearTimeout(gardeHote);
  gardeHote = undefined;
  if (!engine) stopBtn.disabled = true;
}

/** ■ pendant la compilation : l'hôte arrête l'outil, l'atelier revient au dessin. */
function arreterCompilation(): void {
  vscode.postMessage({ type: 'cancelCompile' });
  sortirCompilation();
  setStatus(t('Compilation stopped'));
}

/**
 * Simulation SANS code (Frank, 02/10) : la carte tourne à vide, le reste du
 * montage — alimentations, piles, multimètre, composants passifs — se simule.
 * `programLoaded` reste faux : le prochain ▶ avec un fichier recompile.
 */
function lancerSansProgramme(): void {
  lintSource = null;
  unoProgram = AVR_VIDE;
  unoDebugInfo = null;
  picoProgram = { kind: 'ram', image: PICO_VIDE };
  programLoaded = false;
  startRun();
  if (engine) setStatus(t('Running without a program…'));
}

/**
 * Bouton REPL : démarre le firmware MicroPython seul (aucun script à
 * injecter) — le raw REPL n'est jamais engagé côté moteur, le moniteur série
 * devient un vrai REPL interactif où l'on tape directement des commandes.
 */
function requestRepl(): void {
  buzzerAudio.resume();
  setStatus(t('Starting REPL…'));
  vscode.postMessage({ type: 'startRepl', board });
}

// --- Barre d'outils -----------------------------------------------------------
runBtn.addEventListener('click', requestRun);
stopBtn.addEventListener('click', () => {
  if (compilationEnCours && !engine) {
    arreterCompilation();
    return;
  }
  // Compilation en cours PENDANT une simulation (lancée par l'hôte) : ■ arrête
  // les deux, sinon le résultat relancerait la simulation tout seul (rapport 0ab00d7a).
  if (compilationEnCours) vscode.postMessage({ type: 'cancelCompile' });
  stopRun();
});
replBtn.addEventListener('click', requestRepl);
// Tout réinitialiser : arrête la simulation et remet les composants à zéro.
resetSimBtn.addEventListener('click', () => {
  stopRun(); // vide déjà la console et réinitialise les composants
  setStatus(t('Reset'));
});
// Recentrer et ajuster la vue sur tout le schéma.
fitViewBtn.addEventListener('click', () => editor.fitView());
// Quadrillage de la feuille : bascule d'affichage (la grille magnétique de pose
// n'est pas concernée). La préférence suit l'utilisateur d'une session à l'autre.
toggleGridBtn.addEventListener('click', () => {
  gridShown = editor.toggleGrid();
  toggleGridBtn.classList.toggle('is-on', gridShown);
  saveUiState();
});
toggleAmbianceBtn.addEventListener('click', () => {
  // Enregistrée avec le projet comme la caméra : sans le point « modifié ».
  editor.basculerAmbiance();
  persistState();
  vscode.postMessage({ type: 'syncDiagram', diagram: editor.serialize(), board });
});
// Explications de défaut (étiquettes jaune sur rouge) : bascule d'affichage.
// Le cadre rouge reste dans les deux cas — sur un schéma serré, plusieurs
// défauts simultanés couvrent le câblage qu'on cherche justement à corriger.
toggleFaultsBtn.addEventListener('click', () => {
  faultsShown = editor.toggleFaultNotes();
  toggleFaultsBtn.classList.toggle('is-on', faultsShown);
  saveUiState();
});
// Autoroutage : fils en angles droits (sélection, sinon tout le schéma).
// Sur un schéma chargé le calcul dure : il se fait par tranches, avancement
// affiché et bouton d'annulation — la page reste vivante (v2026.7.265).
const taskEl = document.getElementById('task') as HTMLDivElement;
const taskLabel = document.getElementById('task-label') as HTMLSpanElement;
const taskBar = document.getElementById('task-bar') as HTMLProgressElement;
const taskCancelBtn = document.getElementById('task-cancel') as HTMLButtonElement;
let taskCancelled = false;
taskCancelBtn.addEventListener('click', () => {
  taskCancelled = true;
  taskCancelBtn.disabled = true;
});
let routing = false;
// Ctrl + clic : RETRACEMENT. Le clic simple préserve un fil déjà propre — c'est
// ce qu'on veut d'habitude, et ce qui empêche l'autoroutage d'abîmer un montage
// réglé à la main. Mais quand Frank JUGE qu'un tracé est à refaire, ce
// garde-fou l'empêche justement d'obtenir ce qu'il demande : Ctrl efface les
// coudes et repart de la ligne droite, sur les fils sélectionnés s'il y en a.
autoRouteBtn.addEventListener('click', async (e) => {
  if (routing) return;
  routing = true;
  const scope = e.ctrlKey || e.metaKey ? editor.retraceScope() : {};
  const titre = scope.force ? t('Re-routing the wires from scratch…') : t('Auto-routing the wires…');
  taskCancelled = false;
  taskCancelBtn.disabled = false;
  taskBar.value = 0;
  taskLabel.textContent = titre;
  taskEl.hidden = false;
  try {
    const { done, total, cancelled } = await editor.autoRouteProgressive({
      ...scope,
      onProgress: (fait, sur) => {
        taskBar.max = Math.max(1, sur);
        taskBar.value = fait;
        taskLabel.textContent = `${titre} ${fait} / ${sur}`;
      },
      shouldCancel: () => taskCancelled,
    });
    if (cancelled) flashStatus(t('Auto-routing stopped: {0} of {1} wires routed', String(done), String(total)));
  } finally {
    taskEl.hidden = true;
    routing = false;
  }
});
// Effacer le schéma (annulable avec Ctrl+Z).
clearCanvasBtn.addEventListener('click', () => {
  if (!editor.isLocked()) editor.clear();
});
clearBtn.addEventListener('click', clearSerial);
// Fermer le moniteur série (croix) / le rouvrir (icône écran de la barre).
closeSerialBtn.addEventListener('click', () => setSerialVisible(false));
toggleSerialBtn.addEventListener('click', () => setSerialVisible(!serialVisible));
// Poignées à 3 points au-dessus de la console, du traceur et des grandeurs (poignee-hauteur.mts).
brancherPoignees(document, stageEl, (c) =>
  c === 'plotter' ? document.querySelector<HTMLElement>('.plotter__wrap') : c === 'grandeurs' ? grandeursListe : serialEl
);
loadBtn.addEventListener('click', () => {
  vscode.postMessage({ type: 'loadWorkspace', board });
});
exportBtn.addEventListener('click', () => {
  vscode.postMessage({ type: 'exportSvg', svg: editor.exportSvg() });
});
// Enregistrer : passe par le save NATIF de VS Code (l'onglet .projix est un
// CustomEditor) → VS Code écrit via saveCustomDocument PUIS marque l'onglet
// « enregistré » (retire le point ●). Écrire nous-mêmes laisserait VS Code
// croire l'onglet toujours modifié (prompt « enregistrer sous » à la fermeture).
saveProjectBtn.addEventListener('click', () => {
  vscode.postMessage({ type: 'nativeSave' });
});
// Enregistrer sous : commande native « Enregistrer sous » de VS Code.
saveProjectAsBtn.addEventListener('click', () => {
  vscode.postMessage({ type: 'nativeSaveAs' });
});
// Ctrl+S / Cmd+S : NE PAS intercepter — VS Code le capte et sauve l'onglet
// CustomEditor nativement (sinon le point ● ne disparaît jamais).
// Nouveau projet : vide le schéma (annulable Ctrl+Z) et oublie le .projix
// courant côté hôte (le prochain enregistrement demandera un nouveau nom).
newProjectBtn.addEventListener('click', () => {
  // Nouveau projet = NOUVEL onglet .projix (ne vide pas le canvas courant).
  vscode.postMessage({ type: 'newProjectTab' });
});
openProjectBtn.addEventListener('click', () => {
  // Ouvre un projet dans un NOUVEL onglet (ne remplace pas le projet courant).
  vscode.postMessage({ type: 'openProject' });
});
// Ouvre la page d'aide (commande kablix.openHelp côté hôte).
helpBtn.addEventListener('click', () => {
  vscode.postMessage({ type: 'help' });
});
// Clic sur « Kablix vX » → dépôt GitHub.
document.getElementById('brand')?.addEventListener('click', () => {
  vscode.postMessage({ type: 'openRepo' });
});
// Icône « réarranger » (entre Noms et le hamburger) → rétablit la disposition
// Kablix mémorisée (code / Kablix côte à côte, côté + ratio enregistrés).
document.getElementById('rearrange-layout')?.addEventListener('click', () => {
  vscode.postMessage({ type: 'menuCommand', command: 'kablix.rearrangeLayout' });
});
// Mode texte (icône T, entre « réarranger » et le hamburger) : un clic sur la
// feuille pose une étiquette de texte libre. On en sort en recliquant l'icône,
// en cliquant n'importe où ailleurs, ou quand Kablix perd le focus — ces deux
// dernières sorties sont pilotées par l'éditeur, qui nous rend la main par
// `onTextModeChange` pour tenir le bouton à jour.
const textModeBtn = document.getElementById('text-mode') as HTMLButtonElement | null;
if (textModeBtn) {
  editor.onTextModeChange = (on) => {
    textModeBtn.classList.toggle('is-on', on);
    textModeBtn.setAttribute('aria-pressed', String(on));
  };
  textModeBtn.addEventListener('click', () => {
    // En simulation, l'éditeur refuse d'entrer en mode texte : on le dit comme
    // pour toute autre tentative d'édition (clignotement du bandeau).
    if (editor.isLocked() && !editor.isTextMode()) {
      editor.onBlockedEdit?.();
      return;
    }
    editor.toggleTextMode();
  });
}

// Numéro de build (injecté par esbuild depuis le manifeste) affiché sous la
// version, sur sa propre ligne : « v2026.9.4 » puis « build 106 ».
//
// Il reste affiché PARTOUT, .vsix et publication compris (demande de Frank du
// 19/09) : il remplace l'heure de construction, qui ne valait que pour les tests
// F5 et ne disait rien à l'utilisateur une fois publiée. Un numéro de lot, lui,
// identifie ce qui tourne — utile dans un rapport de défaut.
declare const __BUILD_NUMBER__: string;
{
  const brandVersion = document.querySelector('.brand__version');
  if (brandVersion && __BUILD_NUMBER__) {
    const t0 = document.createElement('small');
    t0.className = 'brand__buildtime';
    t0.textContent = `build ${__BUILD_NUMBER__}`;
    t0.style.cssText = 'display:block;opacity:.6;font-size:.85em;';
    brandVersion.after(t0);
  }
}

// Menu « Autres fonctions » (⋯) : commandes Kablix relayées à l'hôte. Ouvre au
// clic, se ferme au clic ailleurs, sur Échap, ou après un choix.
const moreBtn = document.getElementById('more-btn') as HTMLButtonElement;
const moreList = document.getElementById('more-list') as HTMLUListElement;
function setMoreOpen(open: boolean): void {
  moreList.hidden = !open;
  moreBtn.setAttribute('aria-expanded', String(open));
}
moreBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setMoreOpen(moreList.hidden === true);
});
moreList.addEventListener('click', (e) => {
  const item = (e.target as HTMLElement).closest('li[data-cmd]') as HTMLElement | null;
  if (!item) return;
  const command = item.dataset.cmd;
  if (command) vscode.postMessage({ type: 'menuCommand', command });
  setMoreOpen(false);
});
document.addEventListener('click', () => setMoreOpen(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMoreOpen(false);
});

// --- Préférences d'interface (noms visibles, tri de palette, derniers utilisés)
// Bouton « Noms » : menu à deux cases exclusives — « Tous les noms » /
// « Uniquement les composants sélectionnés » ; aucune cochée = aucun nom.
// Défaut : sélection seule (comportement historique).
let labelsMode: LabelsMode = 'selected';
// Case indépendante du menu Noms : l'id du composant sort sur TOUS les
// composants (avant leur nom quand celui-ci est affiché aussi).
let showIds = false;
let paletteState: PaletteState = { sort: 'category', recents: [], showRecents: true, collapsed: [] };
let paletteWidth = 0; // 0 = largeur par défaut (CSS)
let inspectorWidth = 0;

function applyShowLabels(): void {
  canvas.classList.toggle('canvas--show-labels', labelsMode === 'all');
  canvas.classList.toggle('canvas--labels-sel', labelsMode === 'selected');
  canvas.classList.toggle('canvas--show-ids', showIds);
  labelsBtn.classList.toggle('primary', labelsMode !== 'none' || showIds);
}
applyShowLabels();

/** Héritage : l'ancien booléen showLabels devient un mode. */
function legacyLabelsMode(showLabels: boolean): LabelsMode {
  return showLabels ? 'all' : 'selected';
}

function applyPanelWidths(): void {
  if (paletteWidth) palette.style.flex = `0 0 ${paletteWidth}px`;
  if (inspectorWidth) inspector.style.flex = `0 0 ${inspectorWidth}px`;
}

function saveUiState(): void {
  vscode.postMessage({
    type: 'saveUiState',
    state: {
      ...paletteState,
      labelsMode,
      showIds,
      paletteWidth,
      inspectorWidth,
      // Le repli fait par la simulation n'est pas un choix : on garde celui de l'élève.
      paletteFolded: paletteFolded && !paletteFoldedByRun,
      inspectorFolded: !inspectorFoldedByRun && (inspectorFolded || inspectorOpenedByPause),
      serialVisible,
      plotterVisible: plotterUserPref,
      gridShown,
      faultsShown,
    },
  });
}

// --- Repli des panneaux latéraux ---------------------------------------------
// Bibliothèque et Propriétés/Variables se replient en bande étroite (chevron du
// splitter). L'état est persisté : un atelier rouvert retrouve ses panneaux
// comme l'élève les avait laissés.
const splitterPalette = document.getElementById('splitter-palette');
const splitterInspector = document.getElementById('splitter-inspector');
const foldPaletteBtn = document.getElementById('fold-palette');
const foldInspectorBtn = document.getElementById('fold-inspector');
// Le panneau Variables porte SON propre bouton : en colonne de droite il prend
// la place des Propriétés, et le bouton vit désormais dans le panneau.
const foldDebugBtn = document.getElementById('fold-debug');
let paletteFolded = false;
let inspectorFolded = false;
/** Replier la bibliothèque au démarrage de la simulation (réglage de l'extension). */
let foldLibraryOnRun = true;
/** Linter électronique : relire le code face au schéma au lancement (réglage). */
let lintEnabled = true;
/** Code envoyé par l'hôte au dernier ▶ (null : rien à relire). */
let lintSource: { text: string; lang: LintLang } | null = null;
/** Vrai si c'est LA SIMULATION qui a replié la bibliothèque : à l'arrêt, on la rouvre. */
let paletteFoldedByRun = false;
/** Même chose pour Variables, replié au démarrage quand l'analyseur logique s'ouvre. */
let inspectorFoldedByRun = false;
/**
 * Vrai si c'est UN ARRÊT DU DÉBOGAGE qui a déplié Variables (replié par la
 * simulation ou par l'élève) : à la reprise, il se replie de nouveau.
 */
let inspectorOpenedByPause = false;
/** Variables replié à la main PENDANT la pause : les pas suivants le laissent replié. */
let inspectorFoldedInPause = false;

/** Colonne de droite réellement affichée : Propriétés, ou Variables en simulation. */
function rightColumn(): HTMLElement {
  return inspector.style.display === 'none' ? debugSection : inspector;
}

/**
 * Applique l'état de repli au DOM. Le panneau de droite change en cours de
 * route (Variables remplace Propriétés), donc la classe est retirée des DEUX
 * avant d'être posée sur celui qui est visible — sans cela un panneau caché
 * garderait la classe et reviendrait replié sans que le chevron le dise.
 */
function applyPanelFolds(): void {
  palette.classList.toggle('is-folded', paletteFolded);
  splitterPalette?.classList.toggle('splitter--folded', paletteFolded);
  const right = rightColumn();
  inspector.classList.remove('is-folded');
  debugSection.classList.remove('is-folded');
  right.classList.toggle('is-folded', inspectorFolded);
  splitterInspector?.classList.toggle('splitter--folded', inspectorFolded);
  const paletteTitle = paletteFolded ? t('Show the component library') : t('Collapse the component library');
  foldPaletteBtn?.setAttribute('title', paletteTitle);
  const rightTitle = inspectorFolded
    ? t('Show the properties panel')
    : t('Collapse the properties panel');
  foldInspectorBtn?.setAttribute('title', rightTitle);
  foldDebugBtn?.setAttribute('title', rightTitle);
}

function setPaletteFolded(folded: boolean, persist = true): void {
  paletteFolded = folded;
  applyPanelFolds();
  if (persist) saveUiState();
}

function setInspectorFolded(folded: boolean, persist = true): void {
  inspectorFolded = folded;
  applyPanelFolds();
  if (persist) saveUiState();
}

foldPaletteBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  paletteFoldedByRun = false; // repli décidé à la main : la fin du run n'y touchera pas
  setPaletteFolded(!paletteFolded);
});
foldInspectorBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  inspectorFoldedByRun = false; // repli décidé à la main : la fin du run n'y touchera pas
  inspectorOpenedByPause = false;
  inspectorFoldedInPause = !!engine?.paused && !inspectorFolded;
  setInspectorFolded(!inspectorFolded);
});
foldDebugBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  inspectorFoldedByRun = false;
  inspectorOpenedByPause = false;
  inspectorFoldedInPause = !!engine?.paused && !inspectorFolded;
  setInspectorFolded(!inspectorFolded);
});

// Redimensionnement des colonnes (bibliothèque / propriétés-variables) par glissement.
function setupSplitter(id: string, which: 'palette' | 'inspector'): void {
  const splitter = document.getElementById(id);
  if (!splitter) return;
  splitter.addEventListener('pointerdown', (e) => {
    // Un panneau replié ne se redimensionne pas.
    if (which === 'palette' ? paletteFolded : inspectorFolded) return;
    e.preventDefault();
    const startX = (e as PointerEvent).clientX;
    // Colonne cible : l'inspecteur, ou le panneau Variables s'il l'a remplacé.
    const col = which === 'palette' ? palette : rightColumn();
    const startW = col.getBoundingClientRect().width;
    const sign = which === 'palette' ? 1 : -1;
    // Reste colorée pendant tout le glissement, même quand la souris la quitte.
    splitter.classList.add('is-dragging');
    const move = (ev: PointerEvent) => {
      const w = Math.max(90, Math.min(520, startW + sign * (ev.clientX - startX)));
      col.style.flex = `0 0 ${w}px`;
      if (which === 'palette') paletteWidth = w;
      else if (col === inspector) inspectorWidth = w;
    };
    const up = () => {
      splitter.classList.remove('is-dragging');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      saveUiState();
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });
}
setupSplitter('splitter-palette', 'palette');
setupSplitter('splitter-inspector', 'inspector');

// Menu du bouton « Noms » : deux cases EXCLUSIVES mais toutes deux décochables
// (aucune cochée = aucun nom affiché). Fermé par un clic ailleurs ou re-clic.
let labelsMenu: HTMLDivElement | null = null;
let labelsMenuOff: (() => void) | null = null;

function closeLabelsMenu(): void {
  labelsMenu?.remove();
  labelsMenu = null;
  labelsMenuOff?.();
  labelsMenuOff = null;
}

function openLabelsMenu(): void {
  const menu = document.createElement('div');
  menu.className = 'labels-menu';
  const mkRow = (label: string, mode: Exclude<LabelsMode, 'none'>): HTMLLabelElement => {
    const row = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = labelsMode === mode;
    box.dataset.exclusive = '1'; // seules ces deux cases s'excluent
    box.addEventListener('change', () => {
      // Cocher l'une décoche l'autre ; décocher la case active → aucun nom.
      labelsMode = box.checked ? mode : 'none';
      for (const other of menu.querySelectorAll('input[data-exclusive]')) {
        (other as HTMLInputElement).checked = false;
      }
      box.checked = labelsMode === mode;
      applyShowLabels();
      saveUiState();
      persistState();
    });
    row.appendChild(box);
    row.appendChild(document.createTextNode(label));
    return row;
  };
  menu.appendChild(mkRow(t('All names'), 'all'));
  menu.appendChild(mkRow(t('Selected parts only'), 'selected'));
  // Troisième case, INDÉPENDANTE des deux précédentes : elle montre l'id de tous
  // les composants (« relay-1 »), seul ou devant le nom quand celui-ci sort aussi.
  {
    const row = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = showIds;
    box.addEventListener('change', () => {
      showIds = box.checked;
      applyShowLabels();
      saveUiState();
      persistState();
    });
    row.appendChild(box);
    row.appendChild(document.createTextNode(t('Show part ids')));
    menu.appendChild(row);
  }
  document.body.appendChild(menu);
  // Sous le bouton, aligné à gauche (position fixe : la barre ne défile pas).
  const r = labelsBtn.getBoundingClientRect();
  menu.style.left = `${Math.round(r.left)}px`;
  menu.style.top = `${Math.round(r.bottom + 4)}px`;
  labelsMenu = menu;
  // Clic hors du menu : fermeture (posé après le clic courant).
  const onDown = (e: PointerEvent): void => {
    if (e.target instanceof Node && (menu.contains(e.target) || labelsBtn.contains(e.target))) return;
    closeLabelsMenu();
  };
  window.addEventListener('pointerdown', onDown);
  labelsMenuOff = () => window.removeEventListener('pointerdown', onDown);
}

labelsBtn.addEventListener('click', () => {
  if (labelsMenu) closeLabelsMenu();
  else openLabelsMenu();
});

editor.onAnalyseurFenetre = (valeur) => {
  vscode.postMessage({ type: 'analyseurFenetre', valeur });
};
editor.onPaletteStateChange = (state) => {
  paletteState = state;
  saveUiState();
};

// Persistance des composants personnalisés (stockés côté extension).
editor.onCustomPartsChange = (parts: CustomPartData[]) => {
  vscode.postMessage({ type: 'saveCustomParts', parts });
};
// Persistance des préréglages de modèles de simulation importés (.json).
editor.onSimModelsChange = (models) => {
  vscode.postMessage({ type: 'saveSimModels', models });
};
editor.onOpenExternal = (url: string) => {
  vscode.postMessage({ type: 'openExternal', url });
};
// Retouche d'un dessin du créateur dans l'éditeur SVG du système : l'extension
// écrit un fichier, l'ouvre, et renvoie le contenu à chaque enregistrement.
editor.onEditSvg = (which, svg) => {
  vscode.postMessage({ type: 'editSvg', which, svg });
};
editor.onStopEditSvg = () => {
  vscode.postMessage({ type: 'stopEditSvg' });
};
editor.onComponentHelp = (part: string) => {
  vscode.postMessage({ type: 'componentHelp', part });
};
editor.onExportCustomPart = (part: CustomPartData) => {
  vscode.postMessage({ type: 'exportCustomPart', part });
};
editor.onOpenComponentManager = () => {
  vscode.postMessage({ type: 'openComponentManager' });
};
// --- Presse-papier système par l'hôte ----------------------------------------
// Copier/coller d'un schéma d'un atelier à l'autre : chaque webview a son propre
// presse-papier interne, seul celui du SYSTÈME leur est commun. L'API
// `navigator.clipboard` d'une webview peut être refusée (permission, focus) ;
// l'extension, elle, y accède toujours (`vscode.env.clipboard`). D'où cet
// aller-retour, avec un identifiant par demande pour apparier la réponse.
let clipboardSeq = 0;
const clipboardWaiters = new Map<number, (text: string | null) => void>();

editor.onClipboardWrite = (text: string) => {
  vscode.postMessage({ type: 'clipboardWrite', text });
};
editor.onClipboardRead = () =>
  new Promise<string | null>((resolve) => {
    const id = ++clipboardSeq;
    // Garde-fou : sans réponse de l'hôte (message perdu, hôte occupé), la
    // promesse ne doit pas rester en suspens — le collage retombe alors sur le
    // presse-papier interne.
    const timer = setTimeout(() => {
      if (clipboardWaiters.delete(id)) resolve(null);
    }, 1500);
    clipboardWaiters.set(id, (text) => {
      clearTimeout(timer);
      resolve(text);
    });
    vscode.postMessage({ type: 'clipboardRead', id });
  });
// Le dépôt d'une carte à microcontrôleur choisit l'outil de simulation (carte) :
// le menu déroulant de la barre d'outils n'est donc plus nécessaire (masqué).
// C'est le champ `board` qui décide, PAS le kind : le robot araignée porte sa
// propre Pico W (v2026.8.24), le déposer choisit donc la Pico W comme cible
// alors qu'il n'est pas une carte nue.
editor.onPartAdded = (part) => {
  let target: BoardId | undefined;
  try {
    target = partDef(part.type).board;
  } catch {
    return;
  }
  if (!target || board === target) return;
  board = target;
  boardSelect.value = board;
  updateSerialTitle();
  vscode.postMessage({ type: 'board', board });
  programLoaded = false; // le programme compilé était lié à l'autre carte
  stopRun();
  persistState();
  setStatus(t('Board: {0}', boardLabel(board)));
};
boardSelect.addEventListener('change', () => {
  board = isBoardId(boardSelect.value) ? boardSelect.value : 'uno';
  updateSerialTitle();
  vscode.postMessage({ type: 'board', board });
  programLoaded = false; // le programme compilé était lié à l'autre carte
  stopRun();
  persistState();
  setStatus(t('Board: {0}', boardLabel(board)));
});

/** Libellé lisible d'une carte (nom du composant MCU correspondant). */
function boardLabel(b: BoardId): string {
  try {
    return partDef(b).label;
  } catch {
    return b;
  }
}

// --- Fichier de code à exécuter / déboguer (chip sur le canvas) ---------------
// Un double-clic déclenche d'abord 2 événements « click » avant le « dblclick » :
// sans délai, le 1er click ouvrirait déjà la boîte de dialogue « choisir un
// fichier » avant que le double-clic ait pu être détecté. On retarde donc
// pickCodeFile le temps de la fenêtre de détection du double-clic (délai
// standard navigateur) et on l'annule si un dblclick survient entre-temps.
let codeFileClickTimer: ReturnType<typeof setTimeout> | null = null;
codeFileBtn.addEventListener('click', () => {
  if (codeFileClickTimer !== null) clearTimeout(codeFileClickTimer);
  codeFileClickTimer = setTimeout(() => {
    codeFileClickTimer = null;
    vscode.postMessage({ type: 'pickCodeFile' });
  }, 250);
});
// Double-clic : ouvre le fichier dans l'éditeur (volet de gauche) au lieu d'en
// choisir un autre.
codeFileBtn.addEventListener('dblclick', (e) => {
  e.preventDefault();
  if (codeFileClickTimer !== null) {
    clearTimeout(codeFileClickTimer);
    codeFileClickTimer = null;
  }
  vscode.postMessage({ type: 'openCodeFile' });
});

// --- Moniteur série : envoi vers le microcontrôleur ---------------------------
function sendSerial(): void {
  if (!engine || !serialInput.value) return;
  engine.writeSerial(serialInput.value + '\n');
  serialInput.value = '';
}
serialSend.addEventListener('click', sendSerial);
serialInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendSerial();
});

// --- Messages de l'extension ---------------------------------------------------
window.addEventListener('message', (event: MessageEvent) => {
  const msg = event.data;
  switch (msg?.type) {
    case 'runProgram':
      programLoaded = true; // un vrai programme est désormais disponible
      if (msg.board === 'uno') {
        unoProgram = Uint16Array.from(msg.bytes as number[]);
        unoDebugInfo = (msg.debug as AvrDebugInfo | undefined) ?? null;
        ensureFamilyForPayload('uno');
      } else if (msg.board === 'pico') {
        if (msg.format === 'rp2040-ram') {
          picoProgram = { kind: 'ram', image: b64ToBytes(msg.b64 as string) };
        } else {
          picoProgram = {
            kind: 'flash',
            segments: (msg.segments as Array<{ addr: number; b64: string }>).map((s) => ({
              addr: s.addr,
              data: b64ToBytes(s.b64),
            })),
            script: msg.script as string | undefined,
            scriptDebug: msg.scriptDebug as string | undefined,
          };
        }
        ensureFamilyForPayload('pico');
      }
      startRun();
      break;
    case 'lintSource':
      lintSource = typeof msg.text === 'string' ? { text: msg.text, lang: msg.lang === 'py' ? 'py' : 'cpp' } : null;
      break;
    case 'runBlank':
      // Aucun code à lancer (ni fichier choisi, ni éditeur actif) : le montage
      // se simule quand même, le microcontrôleur tourne à vide.
      lancerSansProgramme();
      break;
    case 'runCached':
      // Source inchangé depuis la dernière compilation : on relance le binaire
      // déjà en mémoire sans recompiler.
      if (programLoaded) startRun();
      break;
    case 'status':
      setStatus(String(msg.text));
      break;
    case 'liaisonOk':
      liaison?.recu();
      break;
    case 'compileAck':
      // L'hôte a reçu le ▶ : il est vivant, la garde tombe.
      clearTimeout(gardeHote);
      gardeHote = undefined;
      break;
    case 'compileStart':
      // Compilation lancée par l'hôte : ■ doit pouvoir l'arrêter aussi.
      compilationEnCours = true;
      stopBtn.disabled = false;
      break;
    case 'compileEnd':
      sortirCompilation();
      break;
    case 'hostLog':
      // Message de l'hôte destiné à l'élève (diagnostics du compilateur). Le
      // panneau s'ouvre s'il était replié : sans ça, le texte tomberait dans une
      // console invisible et l'échec resterait muet.
      if (!serialVisible) setSerialVisible(true, false);
      appendSerial(`\n── ${String(msg.title)} ──\n${String(msg.text).trimEnd()}\n`);
      break;
    case 'config':
      // Boutons optionnels : masqués sauf si leur réglage les active.
      loadBtn.hidden = !msg.showLoadBinary;
      resetSimBtn.hidden = !msg.showResetParts;
      clearCanvasBtn.hidden = !msg.showClearDiagram;
      // Repli automatique de la bibliothèque au démarrage de la simulation.
      if (typeof msg.foldLibraryOnRun === 'boolean') foldLibraryOnRun = msg.foldLibraryOnRun;
      if (typeof msg.lintCode === 'boolean') lintEnabled = msg.lintCode;
      // Réglage modifié ailleurs (paramètres de VS Code) : la case se met à jour.
      if (typeof msg.analyseurFenetre === 'boolean') editor.reglerAnalyseurFenetre(msg.analyseurFenetre);
      if (!succesCharge) {
        succesCharge = true; // un seul chargement : les « config » suivants ne doivent rien écraser
        if (msg.succes !== undefined) {
          const lu = etatValide(msg.succes);
          succes.etat.obtenus = lu.obtenus;
          succes.etat.protocoles = lu.protocoles;
          succes.etat.assidu = lu.assidu;
          succesEmpreinte = JSON.stringify([succes.etat.protocoles, succes.etat.assidu]);
        }
      }
      break;
    case 'succesBus':
      // L'analyseur (un autre onglet) a décodé une trame lisible.
      if (typeof msg.protocole === 'string') succes.bus(msg.protocole, true);
      break;
    case 'netResponse':
      // Réponse réseau de l'hôte : réinjectée dans le script (Pico W).
      engine?.sendNetResponse?.(msg.response);
      break;
    case 'breakpoints':
      // Points d'arrêt de la gouttière de l'éditeur VS Code (ligne 1-based +
      // condition, nombre de passages, message : évalués côté moteur).
      breakpoints = Array.isArray(msg.breakpoints) ? (msg.breakpoints as Breakpoint[]) : [];
      nbPointsArret = breakpoints.length;
      succes.pointsArret(nbPointsArret);
      engine?.setBreakpoints?.(breakpoints);
      break;
    case 'svgEdited':
      // Le dessin ouvert dans l'éditeur SVG du système vient d'être enregistré.
      if (typeof msg.svg === 'string' && (msg.which === 'ext' || msg.which === 'int')) {
        editor.applyEditedSvg(msg.which, msg.svg);
      }
      break;
    case 'customPartsRemoved':
      // Composants désinstallés depuis le gestionnaire : les retirer de la
      // palette et du schéma, sans renvoyer la liste (l'extension a déjà
      // effacé les fichiers).
      editor.dropCustomParts((msg.types as string[]) ?? []);
      break;
    case 'customParts':
      editor.loadCustomParts((msg.parts as CustomPartData[]) ?? []);
      // Restaure l'atelier d'avant un déplacement d'onglet (une seule fois,
      // après l'enregistrement des composants personnalisés qu'il référence).
      if (restoredState?.diagram) {
        editor.loadDiagram(restoredState.diagram as Parameters<typeof editor.loadDiagram>[0]);
        if (isBoardId(restoredState.board)) {
          board = restoredState.board;
          boardSelect.value = board;
          updateSerialTitle();
          vscode.postMessage({ type: 'board', board });
        }
        if (typeof restoredState.showIds === 'boolean') showIds = restoredState.showIds;
        if (restoredState.labelsMode === 'all' || restoredState.labelsMode === 'selected' || restoredState.labelsMode === 'none') {
          labelsMode = restoredState.labelsMode;
        } else if (typeof restoredState.showLabels === 'boolean') {
          labelsMode = legacyLabelsMode(restoredState.showLabels);
        }
        applyShowLabels();
      }
      restoredState = undefined;
      break;
    case 'injectBehavior': {
      // Injecte un script behavior.mjs pour un composant personnalisé avec code embarqué.
      // componentType: type du composant; script: texte du behavior.mjs;
      // origin, label, behaviorHash pour logging/UI.
      const { componentType, script, origin, label, behaviorHash } = msg as any;
      if (typeof script === 'string' && typeof componentType === 'string') {
        // Si remote et pas approuvé (pas behaviorAccepted en meta), demander au host
        if (origin === 'remote' && behaviorHash && !behaviorApprovals.has(`${componentType}@${behaviorHash}`)) {
          vscode.postMessage({
            type: 'verifyRemoteBehavior',
            componentType,
            label,
            behaviorHash,
          });
          // La webview va recevoir 'verifyRemoteBehaviorResult' avec accepted: true/false
          // et relancera 'injectBehavior' si accepté. Pour l'instant, stocker le pending.
          pendingBehaviors.set(`${componentType}@${behaviorHash}`, { componentType, script, origin, label });
        } else {
          injectBehaviorScript(componentType, script);
        }
      }
      break;
    }
    case 'verifyRemoteBehaviorResult': {
      // Réponse du host à la demande de confirmation behavior remote.
      const { componentType, behaviorHash, accepted } = msg as any;
      if (typeof componentType === 'string' && typeof behaviorHash === 'string') {
        const key = `${componentType}@${behaviorHash}`;
        if (accepted) {
          behaviorApprovals.set(key, true);
          // Injecter le comportement en attente
          const pending = pendingBehaviors.get(key);
          if (pending) {
            injectBehaviorScript(pending.componentType, pending.script);
            pendingBehaviors.delete(key);
          }
        } else {
          // Rejeté : ignorer le comportement
          pendingBehaviors.delete(key);
        }
      }
      break;
    }
    case 'clipboardText': {
      // Réponse de l'hôte à une demande de lecture du presse-papiers système.
      const waiter = clipboardWaiters.get(msg.id as number);
      if (waiter) {
        clipboardWaiters.delete(msg.id as number);
        waiter(typeof msg.text === 'string' ? msg.text : null);
      }
      break;
    }
    case 'simModels':
      // Préréglages de modèles de simulation importés (créateur de composants).
      editor.loadSimModels((msg.models as Parameters<typeof editor.loadSimModels>[0]) ?? []);
      break;
    case 'codeFile': {
      // Nom du fichier de code à exécuter / déboguer, envoyé par l'extension.
      // `missing` : le fichier référencé par le .projix est introuvable sur ce
      // poste — nom affiché mais chip en avertissement, aucun fichier actif.
      const name = typeof msg.name === 'string' ? msg.name : null;
      const missing = msg.missing === true;
      // `deleted` : le fichier a disparu du disque SOUS LE NEZ de l'atelier —
      // son nom est BARRÉ en rouge, comme VS Code barre l'onglet correspondant.
      const deleted = msg.deleted === true;
      hasCodeFile = name !== null && !missing && !deleted;
      codeFileBtn.textContent = name ? `📄 ${name}` : `📄 ${t('No file')}`;
      // Aucun fichier choisi (ou introuvable) : bouton en jaune sur rouge.
      codeFileBtn.classList.toggle('toolbar__file--nofile', !hasCodeFile);
      codeFileBtn.classList.toggle('toolbar__file--deleted', deleted);
      codeFileBtn.title = deleted
        ? t('Code file {0} has been deleted — click to choose the file to run', name ?? '')
        : missing
          ? t('Code file {0} not found on this computer — click to choose the file to run', name ?? '')
          : name
            ? t('Code file: {0} — click to change, double-click to open', name)
            : t('Code file to run / debug — click to change, double-click to open');
      break;
    }
    case 'debugVars':
      // Réglages du panneau de débogage mémorisés dans le .projix (masquages +
      // base d'affichage), envoyés à l'ouverture et à chaque changement de code.
      applySavedDebugVars(
        Array.isArray(msg.hidden) ? (msg.hidden as string[]) : [],
        (msg.bases as Record<string, string>) ?? {},
      );
      break;
    case 'analyseurOnglet':
      // L'onglet de l'analyseur s'est ouvert ou fermé (cf. signalerAnalyseur).
      ongletAnalyseur = { ouvert: msg.ouvert === true, rouvrable: msg.rouvrable === true };
      majBoutonAnalyseur();
      break;
    case 'projectName': {
      // Nom du projet courant (sans chemin), affiché à côté du bouton d'aide.
      currentProjectName = typeof msg.name === 'string' ? msg.name : null;
      currentProjectDeleted = msg.deleted === true;
      renderProjectName();
      break;
    }
    case 'requestSaveProject':
      // Demande de la commande : on renvoie le schéma pour l'enregistrement.
      vscode.postMessage({ type: 'saveProject', diagram: editor.serialize(), board });
      break;
    case 'projectSaved':
      // Confirmation d'enregistrement du .projix : message temporaire visible.
      flashStatus(t('Project saved'));
      editor.markSaved(); // état courant = référence « propre »
      setDirty(false); // schéma désormais aligné sur le disque
      break;
    case 'setDirty':
      // L'hôte impose l'état « non enregistré » (restauration hot-exit).
      setDirty(msg.dirty === true);
      break;
    case 'environnement': {
      // Texte enregistré dans VS Code. Un texte vidé ne peut plus être actif.
      const texte = typeof msg.texte === 'string' ? msg.texte : '';
      const neuf = editor.environnement.texte.trim() === '';
      editor.reglerEnvironnement({ texte, ...(neuf ? { actif: true } : {}) });
      memoriserEnvironnement();
      texteEnFrappe = null;
      verifierEnvironnement();
      break;
    }
    case 'environnementVerifier':
      // Au fil de la frappe : soulignement à jour, projet et simulation intacts.
      texteEnFrappe = typeof msg.texte === 'string' ? msg.texte : null;
      verifierEnvironnement(true);
      break;
    case 'undo':
      // Ctrl+Z natif de VS Code (CustomEditor) : annulation pilotée par l'hôte.
      // Le drapeau évite de renvoyer un nouvel edit (garde la pile VS Code juste).
      applyingHostUndo = true;
      editor.undo();
      applyingHostUndo = false;
      break;
    case 'redo':
      applyingHostUndo = true;
      editor.redo();
      applyingHostUndo = false;
      break;
    case 'requestWokwiExport':
      // Conversion du schéma au format projet Wokwi (diagram.json).
      vscode.postMessage({ type: 'wokwiExport', json: toWokwiDiagram(editor.diagram) });
      break;
    case 'requestPartsCsv':
      // Nomenclature : repère, composant, type, caractéristiques (séparateur ;).
      vscode.postMessage({ type: 'partsCsv', csv: partsCsv(editor.diagram.parts) });
      break;
    case 'importWokwi': {
      // Projet Wokwi reçu de l'hôte : conversion puis chargement.
      const { parts, wires, skipped } = fromWokwiDiagram(msg.json);
      // Comme `loadProject` : pas de nouveau schéma sur un moteur qui tourne pour l'ancien.
      ambianceAReporter = false;
      if (engine) stopRun();
      loadingProject = true;
      try {
        editor.loadDiagram({ parts, wires });
      } finally {
        loadingProject = false;
      }
      pousserVoiesLogiques(); // schéma complet : voir `loadProject`
      setDirty(true); // un import Wokwi n'est pas encore un .projix enregistré
      // Adopte la carte du premier MCU reconnu dans le schéma importé.
      switchBoard(
        (parts.map((p) => p.type).find((tp) => isBoardId(tp)) as BoardId | undefined) ?? 'uno'
      );
      setStatus(
        skipped.length > 0
          ? t('Wokwi project loaded ({0} unsupported part(s) ignored)', skipped.length)
          : t('Wokwi project loaded')
      );
      break;
    }
    case 'loadProject':
      // Recharge un projet .projix : coupe d'abord une simulation en cours (sinon
      // le nouveau schéma se recâble sur un moteur qui tourne encore pour l'ancien).
      ambianceAReporter = false; // l'ancien schéma s'en va, rien à y écrire
      if (engine) stopRun();
      // L'atelier vient du DISQUE : l'état persisté de la webview est périmé et
      // ne doit plus être rejoué. Sans cette ligne, le message `customParts` —
      // qui arrive APRÈS (sendCustomParts attend la bibliothèque) — rechargeait
      // par-dessus le schéma qu'on vient d'afficher : le projet apparaissait
      // puis s'effaçait, et la feuille restait grise (Frank, item 1).
      restoredState = undefined;
      // Composants perso, schéma puis carte.
      loadingProject = true;
      const loadedDiagram = msg.diagram as Parameters<typeof editor.loadDiagram>[0];
      // Composants inconnus du poste, écartés du schéma avec leurs fils.
      let typesInconnus: string[] = [];
      try {
        if (Array.isArray(msg.customParts)) {
          editor.loadCustomParts(msg.customParts as CustomPartData[]);
        }
        typesInconnus = editor.loadDiagram(loadedDiagram);
      } finally {
        // Un chargement qui lève ne doit pas laisser l'atelier muet pour de bon.
        loadingProject = false;
      }
      // Le schéma est ENFIN complet (composants ET fils) : c'est le seul moment
      // où les sondes reliées par un fil se résolvent. `onChange` s'est tu
      // pendant tout le montage, donc on pousse ici, une fois.
      pousserVoiesLogiques();
      texteEnFrappe = null; // texte d'un autre projet
      verifierEnvironnement();
      // Projet fraîchement chargé = aligné sur le disque, SAUF réouverture après
      // une fermeture avec modifications non enregistrées (markDirty) : le schéma
      // restauré n'est pas encore enregistré, on garde le point « non enregistré ».
      if (msg.markDirty !== true) editor.markSaved(); // référence « propre » = état chargé
      setDirty(msg.markDirty === true);
      if (isBoardId(msg.board)) {
        switchBoard(msg.board);
        boardSelect.value = msg.board;
      }
      // Ouverture d'un projet : si le .projix embarque une caméra (zoom +
      // position enregistrés), loadDiagram l'a déjà restaurée — on n'y touche pas.
      // Sinon (ancien projet), on recentre/ajuste comme le bouton « recentrer ».
      // Différé d'une frame : les corps n'ont leur taille réelle qu'après rendu.
      if (!loadedDiagram?.camera) requestAnimationFrame(() => editor.fitView());
      if (typesInconnus.length > 0) {
        // Schéma ouvert amputé : statut dans l'atelier ET avertissement VS Code
        // (avec le chemin vers le gestionnaire), sinon l'élève voit juste un
        // montage auquel il manque des pièces et des fils, sans savoir pourquoi.
        setStatus(t('Project loaded ({0} unknown component(s) ignored: {1})', typesInconnus.length, typesInconnus.join(', ')));
        vscode.postMessage({ type: 'unknownParts', types: typesInconnus });
        break;
      }
      // Statut neutre après chargement (clé déjà traduite dans i18n).
      setStatus(t('Ready'));
      break;
    case 'uiState': {
      const state = (msg.state ?? {}) as Partial<PaletteState> & {
        showLabels?: boolean;
        labelsMode?: LabelsMode;
        showIds?: boolean;
        paletteWidth?: number;
        inspectorWidth?: number;
      };
      if (typeof state.showIds === 'boolean') showIds = state.showIds;
      if (state.labelsMode === 'all' || state.labelsMode === 'selected' || state.labelsMode === 'none') {
        labelsMode = state.labelsMode;
      } else if (typeof state.showLabels === 'boolean') {
        labelsMode = legacyLabelsMode(state.showLabels); // préférence d'avant v2026.7.108
      }
      applyShowLabels();
      if (typeof state.paletteWidth === 'number') paletteWidth = state.paletteWidth;
      if (typeof state.inspectorWidth === 'number') inspectorWidth = state.inspectorWidth;
      applyPanelWidths();
      // Panneaux repliés (défaut : déployés). Restauré SANS re-persister.
      if (typeof (state as { paletteFolded?: boolean }).paletteFolded === 'boolean') {
        paletteFolded = (state as { paletteFolded?: boolean }).paletteFolded!;
      }
      if (typeof (state as { inspectorFolded?: boolean }).inspectorFolded === 'boolean') {
        inspectorFolded = (state as { inspectorFolded?: boolean }).inspectorFolded!;
      }
      applyPanelFolds();
      // Visibilité du moniteur série (défaut : affiché) restaurée sans re-persister.
      if (typeof (state as { serialVisible?: boolean }).serialVisible === 'boolean') {
        setSerialVisible((state as { serialVisible?: boolean }).serialVisible!, false);
      }
      // Traceur : seule la PRÉFÉRENCE est restaurée — le panneau reste fermé au
      // chargement et s'ouvrira à la première donnée (sauf refus mémorisé).
      if (typeof (state as { plotterVisible?: boolean }).plotterVisible === 'boolean') {
        plotterUserPref = (state as { plotterVisible?: boolean }).plotterVisible;
      }
      // Quadrillage (défaut : affiché) — réglage d'affichage seulement.
      if (typeof (state as { gridShown?: boolean }).gridShown === 'boolean') {
        gridShown = (state as { gridShown?: boolean }).gridShown!;
        editor.toggleGrid(gridShown);
        toggleGridBtn.classList.toggle('is-on', gridShown);
      }
      // Explications de défaut (défaut : affichées).
      if (typeof (state as { faultsShown?: boolean }).faultsShown === 'boolean') {
        faultsShown = (state as { faultsShown?: boolean }).faultsShown!;
        editor.toggleFaultNotes(faultsShown);
        toggleFaultsBtn.classList.toggle('is-on', faultsShown);
      }
      paletteState = {
        sort: state.sort === 'alpha' ? 'alpha' : 'category',
        recents: Array.isArray(state.recents) ? state.recents : [],
        showRecents: state.showRecents !== false, // défaut : affiché
        collapsed: Array.isArray(state.collapsed) ? state.collapsed : [],
        fold: state.fold === 'collapse' || state.fold === 'auto' ? state.fold : 'expand',
      };
      editor.loadPaletteState(paletteState);
      break;
    }
  }
});

/** Aligne la carte affichée avec celle du programme reçu. */
function switchBoard(target: BoardId): void {
  if (board === target) return;
  board = target;
  boardSelect.value = target;
  updateSerialTitle();
  // L'hôte doit connaître la carte courante, et l'état persisté de la webview
  // aussi (sinon un déplacement d'onglet restaurait l'ancienne carte). Pas de
  // remise à zéro de programLoaded ici : ce chemin est aussi celui d'un
  // programme fraîchement reçu (ensureFamilyForPayload), et l'hôte recompile de
  // toute façon quand la carte de la dernière compilation diffère.
  vscode.postMessage({ type: 'board', board });
  stopRun();
  persistState();
}

/**
 * Le programme reçu indique seulement sa FAMILLE (payload 'uno' = AVR, 'pico' =
 * n'importe quel Pico). On ne change la carte affichée que si la famille
 * courante ne correspond pas — ainsi un Nano, un Pico W ou un Pico 2 choisi par
 * l'utilisateur n'est pas réécrasé par 'uno'/'pico' à chaque exécution.
 */
function ensureFamilyForPayload(payloadBoard: 'uno' | 'pico'): void {
  const veutPico = payloadBoard === 'pico';
  if (veutPico !== isPicoBoard(board)) switchBoard(payloadBoard);
}

// Feuille de dessin vide au démarrage : l'utilisateur compose son schéma.
updateSerialTitle(); // titre initial (Moniteur série / Console selon la carte)
setStatus(t('Ready'));
vscode.postMessage({ type: 'ready' });

// Contrôle de liaison (rapport 2fc7af18) : après un redémarrage de l'hôte
// d'extensions sous l'atelier, la page reste modifiable mais ne parle plus à
// personne. Bandeau dès que l'hôte se tait, effacé s'il répond de nouveau.
const hostBanner = document.getElementById('host-banner') as HTMLDivElement | null;
const liaison: Liaison | undefined = surveillerLiaison({
  envoyer: (id) => vscode.postMessage({ type: 'liaison', id }),
  signaler: (perdue) => {
    if (!hostBanner) return;
    hostBanner.textContent = t(
      '⚠ Kablix is no longer responding to this workshop: reload the window (Ctrl+Shift+P, then “Reload Window”).'
    );
    hostBanner.hidden = !perdue;
  },
});
