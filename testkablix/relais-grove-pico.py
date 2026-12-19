# Test relais Grove. Deux modules sur GP15, alimentes en 3,3 V :
#   - Rl1 : le courant du contact va de 1 vers 2 (LED verte) ;
#   - Rl2 : il va de 2 vers 1 (LED rouge).
# Les deux LED doivent s'allumer et s'eteindre ENSEMBLE, toutes les secondes.
from machine import Pin
import time

relais = Pin(15, Pin.OUT)

while True:
    relais.value(1)
    print("contacts fermes : LED allumees")
    time.sleep(1)
    relais.value(0)
    print("contacts ouverts : LED eteintes")
    time.sleep(1)
