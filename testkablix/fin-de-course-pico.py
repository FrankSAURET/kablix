# Test fin de course. COM a la masse, NO sur GP14, NC sur GP15 (pull-up).
# Cliquer sur le fin de course pendant la simulation : la LED de la carte
# s'allume quand le levier est appuye, et la console affiche l'etat des contacts.
from machine import Pin
import time

no = Pin(14, Pin.IN, Pin.PULL_UP)
nc = Pin(15, Pin.IN, Pin.PULL_UP)
led = Pin("LED", Pin.OUT)
dernier = None

while True:
    appuye = no.value() == 0
    if appuye != dernier:
        dernier = appuye
        led.value(1 if appuye else 0)
        print("appuye" if appuye else "repos", ": NO =", no.value(), "NC =", nc.value())
    time.sleep(0.02)
