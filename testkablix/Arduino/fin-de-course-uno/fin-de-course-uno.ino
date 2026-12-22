// Test fin de course, contact NO : actionné = LOW (pull-up interne), recopié sur la LED D13.
// Cliquer sur le levier pour l'actionner, Ctrl+clic pour le laisser actionné.
void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  bool actionne = (digitalRead(2) == LOW);
  digitalWrite(13, actionne ? HIGH : LOW);
  Serial.println(actionne ? "ACTIONNE" : "repos");
  delay(200);
}
