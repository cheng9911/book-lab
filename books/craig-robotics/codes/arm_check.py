from math import sin, cos, radians

def link(x, y, a, q):
    return a + x*cos(q) - y*sin(q), x*sin(q) + y*cos(q)

for shoulder, elbow in [(0,0), (0,90), (90,-90), (20,35)]:
    u, v = map(radians, (shoulder, elbow))
    x, y = link(*link(200,0,300,v), 0, u)
    print(x, y, x-(300*cos(u)+200*cos(u+v)), y-(300*sin(u)+200*sin(u+v)))
