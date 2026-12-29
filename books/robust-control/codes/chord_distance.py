from math import pi, sin, sqrt, hypot

for t in (0, 3, 8):
    value = abs(t-2)/sqrt(5*(1+t*t))
    print(t, value)
