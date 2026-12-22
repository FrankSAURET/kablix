// Démonstrateur de la vue 3D : fin de course actionné par une came.
// Ouvrir la vue 3D (bouton « 3D ») puis lancer la simulation : le palonnier
// emporte la came ; à 90 degrés elle pousse le galet du fin de course S1, le
// contact se ferme et la LED de la carte s'allume.
#include <Servo.h>

const int FDC = 2;
Servo servo;

void mesure(int angle) {
  servo.write(angle);
  delay(1000);
  bool actionne = digitalRead(FDC) == LOW;  // contact NO vers GND, rappel interne
  digitalWrite(LED_BUILTIN, actionne ? HIGH : LOW);
  Serial.print(angle);
  Serial.println(actionne ? " degres : ACTIONNE" : " degres : repos");
}

void setup() {
  pinMode(FDC, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  servo.attach(9);
  Serial.begin(115200);
}

void loop() {
  mesure(0);
  mesure(90);
  mesure(180);
}
