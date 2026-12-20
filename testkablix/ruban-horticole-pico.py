# Test ruban LED horticole 12 V, en tout ou rien. Deux rubans :
#   - GP15 : 1 m, commande par un MOSFET IRL540N. Allume 2 s, eteint 2 s ;
#   - l'autre fait 3 m et demande 3 A a une alimentation limitee a 2 A : il reste
#     eteint. Le regler a 2 m ou moins, ou monter le courant de l'alimentation.
from machine import Pin
import time

ruban = Pin(15, Pin.OUT)

while True:
    ruban.value(1)
    print("ruban allume")
    time.sleep(2)
    ruban.value(0)
    print("ruban eteint")
    time.sleep(2)
