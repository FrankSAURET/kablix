// Test relais Grove. Deux modules sur la broche 7 :
//   - Rl1 : le courant du contact va de 1 vers 2 (LED verte) ;
//   - Rl2 : il va de 2 vers 1 (LED rouge).
// Les deux LED doivent s'allumer et s'eteindre ENSEMBLE, toutes les secondes.
const int RELAIS = 7;

void setup() {
  Serial.begin(115200);
  pinMode(RELAIS, OUTPUT);
}

void loop() {
  digitalWrite(RELAIS, HIGH);
  Serial.println("contacts fermes : LED allumees");
  delay(1000);
  digitalWrite(RELAIS, LOW);
  Serial.println("contacts ouverts : LED eteintes");
  delay(1000);
}
