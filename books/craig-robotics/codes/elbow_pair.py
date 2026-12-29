# Regular, reachable planar target. Units: mm and degrees.
from math import atan2, sqrt, sin, cos, pi, degrees
x, y, a, b = 300, 200, 300, 200
c = (x*x+y*y-a*a-b*b)/(2*a*b)
if not -1 < c < 1:
    raise ValueError("Example assumes two regular branches")
for sign in (1,-1):
    s = sign * sqrt(1-c*c)
    v = atan2(s,c)
    u = atan2(y,x)-atan2(b*s,a+b*c)
    w = pi/2-u-v
    X = a*cos(u)+b*cos(u+v)+50*cos(u+v+w)
    Y = a*sin(u)+b*sin(u+v)+50*sin(u+v+w)
    print(degrees(u),degrees(v),degrees(w),X,Y)
