# Test Grove LCD RGB 16x2 : texte (puce 0x3E) et couleur (puce 0x62), sans bibliothèque.
from machine import Pin, I2C
import time

i2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=100000)
TEXTE = 0x3E
COULEUR = 0x62

def commande(c):
    i2c.writeto(TEXTE, bytes([0x80, c]))

def ecrit(texte):
    i2c.writeto(TEXTE, b"\x40" + texte.encode())

def couleur(r, v, b):
    for registre, valeur in ((0x04, r), (0x03, v), (0x02, b)):
        i2c.writeto(COULEUR, bytes([registre, valeur]))

# Initialisation de l'afficheur
time.sleep_ms(50)
commande(0x28)   # 2 lignes
commande(0x0C)   # affichage ON, curseur OFF
commande(0x01)   # effacement
time.sleep_ms(2)
commande(0x06)   # incrémentation

# Initialisation du rétroéclairage
i2c.writeto(COULEUR, bytes([0x00, 0x00]))   # réveil
i2c.writeto(COULEUR, bytes([0x08, 0xFF]))   # les trois LED réglées en intensité
i2c.writeto(COULEUR, bytes([0x01, 0x20]))

ecrit("Kablix Grove RGB")
compteur = 0
while True:
    couleur(*((255, 0, 0), (0, 255, 0), (0, 0, 255))[compteur % 3])
    commande(0x80 | 0x40)   # début de la 2e ligne
    ecrit("compteur: %d" % compteur)
    print("compteur", compteur)
    compteur += 1
    time.sleep(1)
