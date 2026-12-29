from math import cos, sin, pi
# q1 = 0 rad. q2, speed pair, acceleration pair
for q,u,v,x,y in [(0,0,0,0,0),(0,0,0,2,0),(pi/2,1,2,0,3)]:
    c,s=cos(q),sin(q)
    t1=(0.22+0.12*c)*x+(0.04+0.06*c)*y-0.06*s*(2*u*v+v*v)+9.81*(0.6+0.2*c)
    t2=(0.04+0.06*c)*x+0.04*y+0.06*s*u*u+9.81*0.2*c
    print(t1,t2)
