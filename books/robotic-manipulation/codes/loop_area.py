"""Signed area of an inscribed polygon. One second per loop."""
from math import pi, sin, cos, sqrt
goal = 0.04
r = sqrt(goal/(2*pi))
for n in (8, 16, 32, 64, 128):
    points = [(r*sin(2*pi*k/n), r*(1-cos(2*pi*k/n))) for k in range(n)]
    twice = sum(x*v-y*u for (x,y),(u,v) in zip(points,points[1:]+points[:1]))
    print(n, twice/2, twice, twice-goal)
