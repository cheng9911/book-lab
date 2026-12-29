from math import pi, cos, sin, sqrt

for q in (0,100,230,300):
    elapsed=80+180+420+90+q
    slack=1000-elapsed
    print(q, elapsed, slack)
