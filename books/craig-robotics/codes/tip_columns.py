from math import pi, sin, cos
a,b=0.3,0.2
u,v=0.0,pi/2
h=1e-5
def point(x,y):
    return a*cos(x)+b*cos(x+y),a*sin(x)+b*sin(x+y)

for i in (0,1):
    dx,dy=h*(1-i),h*i
    plus=point(u+dx,v+dy)
    minus=point(u-dx,v-dy)
    col=(-a*(1-i)*sin(u)-b*sin(u+v), a*(1-i)*cos(u)+b*cos(u+v))
    print(col, tuple((p-m)/(2*h) for p,m in zip(plus,minus)))
