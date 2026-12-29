"""SCARA geometric reference. Zero configuration points along positive y."""
from math import pi, sin, cos

for a, b, c, d in [(0, 0, 0, 0), (pi/2, -pi/2, pi/2, 0.04), (0, 0, pi/2, 0)]:
    x = -0.3*sin(a)-0.2*sin(a+b)
    y = 0.3*cos(a)+0.2*cos(a+b)
    print(x, y, d, a+b+c)
