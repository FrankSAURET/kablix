// Test pompe a eau 12 V. Deux pompes :
//   - broche 9 : commandee en PWM par un MOSFET IRL540N, alimentation 12 V.
//     Le debit suit le rapport cyclique. Sous 42 % environ (5 V de moyenne),
//     l'eau ne circule plus ;
//   - l'autre est en direct sur une alimentation reglee a 5 V : elle ne demarre
//     pas. Monter sa tension : debit maximal a 12 V, explosion au-dessus de 15 V.
const int POMPE = 9;

void setup() {
  Serial.begin(115200);
  pinMode(POMPE, OUTPUT);
}

void regler(int v) {
  analogWrite(POMPE, v);
  Serial.print("tension moyenne = ");
  Serial.print(v * 12.0 / 255.0, 1);
  Serial.println(" V");
  delay(400);
}

void loop() {
  for (int v = 0; v <= 255; v += 15) regler(v);
  delay(2000);
  for (int v = 255; v >= 0; v -= 15) regler(v);
  delay(1000);
}
