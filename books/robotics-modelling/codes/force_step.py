from math import pi, cos, sin, sqrt

for q in (0.01,0.02,0.04,0.05):
    factor=1-50*q
    pressure=6+50*q*4
    delta=10-pressure
    print(q, factor, pressure, delta)
