// Démonstrateur de la vue 3D : LED RVB, boîtier diffusant ou transparent.
// Ouvrir la vue 3D (bouton « 3D »), puis cliquer une LED, sur la feuille ou
// dans la vue 3D : « Aspect en 3D » règle son boîtier et la longueur de ses
// pattes, pour elle seule. En simulation : rouge, vert, bleu, blanc.
const int ROUGE = 9, VERT = 10, BLEU = 11;

void couleur(int r, int v, int b) {
  analogWrite(ROUGE, r);
  analogWrite(VERT, v);
  analogWrite(BLEU, b);
  delay(800);
}

void setup() {
  pinMode(ROUGE, OUTPUT);
  pinMode(VERT, OUTPUT);
  pinMode(BLEU, OUTPUT);
}

void loop() {
  couleur(255, 0, 0);
  couleur(0, 255, 0);
  couleur(0, 0, 255);
  couleur(255, 255, 255);
}
