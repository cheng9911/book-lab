from math import pi, cos, sin, sqrt

for q in (0.6,0.643,0.9):
    vthree=180/q
    vfive=225/q
    acc=720/(q*q)
    print(q, vthree, vfive, acc)
