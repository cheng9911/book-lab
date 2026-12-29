"""Wrist power by centered differences vs. joint moments. SI units."""
from math import sin, cos, pi

def wrist(t):
    shoulder, heading = t, pi / 2 + 0.5 * t
    return (0.4*cos(shoulder) + 0.2*cos(heading),
            0.4*sin(shoulder) + 0.2*sin(heading))

h = 1e-5
vx, vy = [(u-v)/(2*h) for u, v in zip(wrist(h), wrist(-h))]
x, y = wrist(0)
fx, fy = 3., 4.
m1 = x*fy - y*fx
m2 = (x-0.4)*fy - y*fx
print(fx*vx + fy*vy, m1 - 0.5*m2)
