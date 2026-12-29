from math import pi, sin, sqrt, hypot

for t in (-90, 45, 90):
    value = sqrt(5+4*sin(2*t*(pi/180)))
    print(t, value)
