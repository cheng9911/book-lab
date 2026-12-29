from math import pi, sin, sqrt, hypot

for t in (0, 10, 60):
    value = hypot(t,.1)/hypot(.5*t,10)
    print(t, value)
