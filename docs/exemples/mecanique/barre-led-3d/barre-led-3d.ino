// Démonstrateur de la vue 3D : barre de 10 LED.
// Ouvrir la vue 3D (bouton « 3D ») : le vrai bargraphe s'affiche (boîtier
// blanc à dessus noir, 10 segments). En simulation, la barre de la feuille
// se remplit puis se vide.
void setup() {
  for (int p = 2; p <= 11; p++) pinMode(p, OUTPUT);
}

void loop() {
  for (int p = 2; p <= 11; p++) { digitalWrite(p, HIGH); delay(100); }
  for (int p = 11; p >= 2; p--) { digitalWrite(p, LOW); delay(100); }
}
