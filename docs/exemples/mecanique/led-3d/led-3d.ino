// Démonstrateur de la vue 3D : LED allumées.
// Ouvrir la vue 3D (bouton « 3D ») puis lancer la simulation : la LED rouge
// clignote, la verte s'allume et s'éteint progressivement ; dans la vue 3D,
// chacune s'éclaire avec un halo de sa couleur.
const int ROUGE = 13, VERTE = 9;

void setup() {
  pinMode(ROUGE, OUTPUT);
  pinMode(VERTE, OUTPUT);
}

void loop() {
  digitalWrite(ROUGE, !digitalRead(ROUGE));
  for (int i = 0; i <= 255; i += 5) { analogWrite(VERTE, i); delay(10); }
  for (int i = 255; i >= 0; i -= 5) { analogWrite(VERTE, i); delay(10); }
}
