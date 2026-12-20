// Test ruban LED horticole 12 V, en tout ou rien. Deux rubans :
//   - broche 9 : 1 m, commande par un MOSFET IRL540N. Allume 2 s, eteint 2 s ;
//   - l'autre fait 3 m et demande 3 A a une alimentation limitee a 2 A : il reste
//     eteint. Le regler a 2 m ou moins, ou monter le courant de l'alimentation.
const int RUBAN = 9;

void setup() {
  Serial.begin(115200);
  pinMode(RUBAN, OUTPUT);
}

void loop() {
  digitalWrite(RUBAN, HIGH);
  Serial.println("ruban allume");
  delay(2000);
  digitalWrite(RUBAN, LOW);
  Serial.println("ruban eteint");
  delay(2000);
}
