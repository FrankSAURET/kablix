// Test Grove LCD RGB 16x2 (texte 0x3E, couleur 0x62) : compteur, l'écran passe
// du rouge au vert puis au bleu. Bibliothèque « Grove - LCD RGB Backlight ».
#include <Wire.h>
#include <rgb_lcd.h>

rgb_lcd lcd;
int compteur = 0;

void setup() {
  lcd.begin(16, 2);
  lcd.print("Kablix Grove RGB");
}

void loop() {
  switch (compteur % 3) {
    case 0: lcd.setRGB(255, 0, 0); break;
    case 1: lcd.setRGB(0, 255, 0); break;
    default: lcd.setRGB(0, 0, 255);
  }
  lcd.setCursor(0, 1);
  lcd.print("compteur: ");
  lcd.print(compteur++);
  delay(1000);
}
