from math import pi, sin, sqrt, hypot

for t in (0, 90, 180):
    value = abs(sin(t*(pi/180)))
    print(t, value)
