// Test relais SANYOU SRD (boitier bleu des modules relais pour Arduino).
//   Rl1 : SRD 5 V commande par un PN2222A sature (base via 1 kOhm), diode de
//         roue libre entre B1 et B2, cathode vers le +. Il colle et allume la
//         LED cablee entre son commun (un seul, Com) et son contact NO.
//   Rl2 : SRD 5 V sur l'alim Alim1 reglee a 3,9 V -> il colle (seuil 3,75 V).
//   Rl3 : OMRON G5V 5 V sur la MEME alim -> il ne colle pas (seuil 4 V).
//   Rl4 : SRD 5 V sur l'alim Alim2 reglee a 3,6 V -> il ne colle pas.
// La bobine du SRD est plus gourmande (0,36 W : 72 mA sous 5 V, contre 40 mA
// pour le G5V) mais colle plus tot. Tourner les alims pour trouver les seuils.
const int COMMANDE = 8;   // Rl1, via le transistor

void setup() {
  Serial.begin(115200);
  pinMode(COMMANDE, OUTPUT);
}

void loop() {
  digitalWrite(COMMANDE, HIGH);
  Serial.println("Rl1 colle : la LED s'allume.");
  delay(1500);
  digitalWrite(COMMANDE, LOW);
  Serial.println("Rl1 retombe : la LED s'eteint.");
  delay(1500);
}
