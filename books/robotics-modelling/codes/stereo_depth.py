from math import pi, cos, sin, sqrt

for q in (10,20,40,80):
    depth=80/q
    delta=1000*(80/(q+1)-depth)
    approx=-80000/(q*q)
    print(q, depth, delta, approx)
