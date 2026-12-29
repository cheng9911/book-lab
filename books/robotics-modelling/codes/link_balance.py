from math import pi, cos, sin, sqrt

for q in (-4,0,4):
    acc=5.0
    force=2*(10+0.3*acc)
    back=0.3*force+0.06*acc+0.5*q
    energy=(0.06+2*0.3*0.3)*acc+6+0.5*q
    gap=back-energy
    print(q, back, energy, gap)
