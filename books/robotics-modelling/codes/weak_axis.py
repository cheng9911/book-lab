from math import pi, cos, sin, sqrt

for q in (0,0.01,0.03,0.1):
    w=0.001/(0.0001+q*q)
    v=0.01*w
    residual=0.1-v
    print(q, w, v, residual)
