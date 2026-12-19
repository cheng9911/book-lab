from math import pi, sqrt, exp, isfinite
from cmath import exp as cexp
def shaper(f,z,r):
    if not all(map(isfinite,(f,z,r))) or min(f,r)<=0 or not 0<=z<1:
        raise ValueError("positive frequencies and 0<=z<1 required")
    w=2*pi*f
    d=pi/(w*sqrt(1-z*z))
    k=exp(-z*w*d)
    a,b=1/(1+k),k/(1+k)
    residual=abs(a*cexp(complex(-z*w*r*d,pi*r))+b)
    return d,[a,b],[a*a,2*a*b,b*b],residual,residual**2
if __name__ == '__main__':
    print(shaper(8,.05,1.1))
