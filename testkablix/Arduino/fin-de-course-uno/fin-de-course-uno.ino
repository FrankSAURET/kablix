// Test fin de course. COM a la masse, NO sur 2, NC sur 3 (pull-up internes).
// Cliquer sur le fin de course pendant la simulation : la LED de la carte
// s'allume quand le levier est appuye, et la console affiche l'etat des contacts.
const int NO_PIN = 2;
const int NC_PIN = 3;
int dernier = -1;

void setup() {
  Serial.begin(115200);
  pinMode(NO_PIN, INPUT_PULLUP);
  pinMode(NC_PIN, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  int appuye = digitalRead(NO_PIN) == LOW;
  if (appuye != dernier) {
    dernier = appuye;
    digitalWrite(LED_BUILTIN, appuye ? HIGH : LOW);
    Serial.print(appuye ? "appuye" : "repos");
    Serial.print(" : NO=");
    Serial.print(digitalRead(NO_PIN));
    Serial.print(" NC=");
    Serial.println(digitalRead(NC_PIN));
  }
  delay(20);
}
