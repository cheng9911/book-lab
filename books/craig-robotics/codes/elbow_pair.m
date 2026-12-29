% Regular, reachable planar target. Units: mm and degrees.
x=300; y=200; a=300; b=200;
c=(x*x+y*y-a*a-b*b)/(2*a*b);
assert(abs(c)<1)
for branch = [1,-1]
    s=branch*sqrt(1-c*c);
    v=atan2(s,c);
    u=atan2(y,x)-atan2(b*s,a+b*c);
    w=pi/2-u-v;
    X=a*cos(u)+b*cos(u+v)+50*cos(u+v+w);
    Y=a*sin(u)+b*sin(u+v)+50*sin(u+v+w);
    disp([[u v w]*180/pi, X, Y])
end
