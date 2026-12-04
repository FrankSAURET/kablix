// Démonstrateur de la vue 3D : radar à ultrason.
// Ouvrir la vue 3D (bouton « 3D ») puis lancer la simulation : le servo fait
// pivoter le HC-SR04 et le curseur « distance » du capteur suit tout seul ce
// que voit le rayon : la boîte à 0 degré (environ 10 cm), le mur à 90 degrés
// (environ 23 cm), rien à 180 degrés (400 cm, la portée maximale).
#include <Servo.h>

const int TRIG = 2, ECHO = 3;
Servo servo;

long distance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH, 30000UL) / 58;  // environ 58 µs par cm
}

void mesure(int angle) {
  servo.write(angle);
  delay(300);
  Serial.print(angle);
  Serial.print(" degres : ");
  Serial.print(distance());
  Serial.println(" cm");
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  servo.attach(9);
  Serial.begin(115200);
}

void loop() {
  for (int angle = 0; angle <= 180; angle += 15) mesure(angle);
  for (int angle = 165; angle > 0; angle -= 15) mesure(angle);
}
