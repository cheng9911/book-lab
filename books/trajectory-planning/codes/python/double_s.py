from math import isfinite, sqrt
def double_s(D,V,A,J,t):
    if not all(map(isfinite,(D,V,A,J,t))) or min(V,A,J)<=0 or min(D,t)<0:
        raise ValueError("positive limits and nonnegative D,t required")
    r=min(A/J,sqrt(V/J))
    b=r+V/(J*r)
    c=D/V-b
    if c<0:
        c=0
        if D>=2*A**3/J**2:
            r=A/J
            b=r/2+sqrt((r/2)**2+D/A)
        else:
            r=(D/(2*J))**(1/3)
            b=2*r
    f=max(0,b-2*r)
    q=v=a=0.
    for h,j in zip([r,f,r,c,r,f,r],[J,0,-J,0,-J,0,J]):
        if t<h:
            return 2*b+c,q+v*t+a*t*t/2+j*t**3/6,v+a*t+j*t*t/2,a+j*t,j
        q,v,a=q+v*h+a*h*h/2+j*h**3/6,v+a*h+j*h*h/2,a+j*h
        t-=h
    return 2*b+c,q,v,a,0.
if __name__ == '__main__':
    print(double_s(100,200,500,5000,0.25))
