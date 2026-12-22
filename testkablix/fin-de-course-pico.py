# Test fin de course, contact NF : fermé au repos (0), ouvert actionné (1, pull-up interne).
# Cliquer sur le levier pour l'actionner, Ctrl+clic pour le laisser actionné.
from machine import Pin
import time

fdc = Pin(14, Pin.IN, Pin.PULL_UP)
led = Pin(25, Pin.OUT)
while True:
    actionne = fdc.value() == 1
    led.value(1 if actionne else 0)
    print("ACTIONNE" if actionne else "repos")
    time.sleep(0.2)
