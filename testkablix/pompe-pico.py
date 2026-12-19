# Test pompe a eau 12 V. Deux pompes :
#   - GP15 : commandee en PWM par un MOSFET IRL540N, alimentation 12 V. Le debit
#     suit le rapport cyclique. Sous 42 % environ (5 V de moyenne), l'eau ne
#     circule plus ;
#   - l'autre est en direct sur une alimentation reglee a 5 V : elle ne demarre
#     pas. Monter sa tension : debit maximal a 12 V, explosion au-dessus de 15 V.
from machine import Pin, PWM
import time

pompe = PWM(Pin(15))
pompe.freq(1000)


def regler(pourcent):
    pompe.duty_u16(pourcent * 65535 // 100)
    print("tension moyenne =", round(pourcent * 0.12, 1), "V")
    time.sleep(0.4)


while True:
    for p in range(0, 101, 5):
        regler(p)
    time.sleep(2)
    for p in range(100, -1, -5):
        regler(p)
    time.sleep(1)
