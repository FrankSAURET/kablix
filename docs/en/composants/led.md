# LED

![LED](../../img/composants/led.webp)

5 mm light-emitting diode. Lights up when the anode is at + and the cathode at ground, through a limiting resistor.

## Pins

| Pin | Role |
|--------|------|
| **A** | Anode (+) |
| **C** | Cathode (–), to ground |

## Properties

| Property | Role | Default |
|-----------|------|--------|
| `color` | Case color | red |
| `lightColor` | Light color | based on color |

## Usage

- **Always** a series resistor (220 Ω–1 kΩ).
- Anode to + (output pin), cathode to ground.
- Variable brightness: drive the anode with **PWM** (`analogWrite`), or set the current with a potentiometer in series.
- In the simulation, the LED is off below 1 mA, reaches full brightness from 10 mA and burns out above 35 mA. Example at 5 V (red LED): 10 kΩ keeps it off, 1 kΩ gives a medium glow, 220 Ω full brightness.

---

*Sheet adapted and translated from the [Wokwi documentation](https://docs.wokwi.com/parts/wokwi-led) — © Wokwi. `@wokwi/elements` components (MIT license).*
