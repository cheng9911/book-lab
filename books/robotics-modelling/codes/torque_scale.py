from math import pi, cos, sin, sqrt

for q in (0.25,0.5,0.6,1):
    dyn=8*q*q
    drag=2*q
    total=dyn+drag+6
    print(q, dyn, drag, total)
