"""Distance in mm, angle in radians."""
from math import cos, sin

def loop(e):
    return 100*e*(cos(e)-1), 100*e*sin(e)

for e in (0.4, 0.2, 0.1):
    x, y = loop(e)
    u, v = loop(-e)
    print(e, x, y, x+u, y+v)
