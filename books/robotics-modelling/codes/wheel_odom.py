from math import pi, cos, sin, sqrt

for q in (-0.1,0.1,0.3):
    angle=(q-0.1)/0.4
    u=angle/2
    ratio=1.0 if abs(u)<1e-9 else sin(u)/u
    chord=(q+0.1)*ratio/2
    x=chord*cos(u)
    y=chord*sin(u)
    print(q, x, y, angle)
