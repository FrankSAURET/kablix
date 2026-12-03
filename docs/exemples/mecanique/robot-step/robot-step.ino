// Démonstrateur de la vue 3D : montage importé d'un STEP.
// Le montage 3D vient de robot-mini.step (assemblage FreeCAD), importé par la
// commande « Importer un assemblage STEP… » de Kompix Editor. Les noms des
// pièces dans le STEP (servo:S1, aimant:A1, hall:U3) leur donnent leur rôle.
// Un STEP ne porte aucune liaison : le montage reste fixe dans la vue 3D, le
// servo ne tourne que sur la feuille. Le capteur U3 lit la distance de
// l'aimant A1 dans la scène : 17 mm. Distance de déclenchement de U3 à 10 mm
// (défaut) → « rien » ; à 20 mm ou plus → « AIMANT ».
#include <Servo.h>

const int HALL = 2;
Servo servo;

void setup() {
  pinMode(HALL, INPUT);
  pinMode(LED_BUILTIN, OUTPUT);
  servo.attach(9);
  Serial.begin(115200);
}

// Un pas du balayage : angle du servo, puis état du capteur.
void pas(int angle) {
  servo.write(angle);
  bool aimant = digitalRead(HALL) == LOW;  // sortie active basse
  digitalWrite(LED_BUILTIN, aimant ? HIGH : LOW);
  Serial.print(angle);
  Serial.print(" deg : ");
  Serial.println(aimant ? "AIMANT" : "rien");
  delay(100);
}

// Balayage continu 0 → 180 → 0 degrés, par pas de 10.
void loop() {
  for (int angle = 0; angle <= 180; angle += 10) pas(angle);
  for (int angle = 170; angle > 0; angle -= 10) pas(angle);
}
