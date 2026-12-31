# Démonstrateur de la vue 3D : Raspberry Pi Pico W.
# Ouvrir la vue 3D (bouton « 3D »), puis cliquer la Pico W sur la feuille :
# « Aspect en 3D », « Barrettes de broches » soude ou retire ses barrettes.
# En simulation, la LED clignote sur la feuille et en 3D.
from machine import Pin
import time

led = Pin(15, Pin.OUT)
while True:
    led.toggle()
    time.sleep(0.5)
