"""Horizontal arm, SI units. Local trajectory u=t+t², v=pi/2-t/2."""
from math import cos, sin, pi

def kinetic(t):
    u, w = t+t*t, pi/2 + t/2+t*t
    du, dw = 1+2*t, 0.5+2*t
    vx = -0.4*sin(u)*du - 0.1*sin(w)*dw
    vy = 0.4*cos(u)*du + 0.1*cos(w)*dw
    return (2*0.4**2/3*du**2 + vx*vx + vy*vy + 0.2**2/12*dw**2)/2

h = 1e-5
du, dv, fx, fy = 1., -0.5, 3., 4.
m1 = 0.28*2 - 0.04*(2*du*dv + dv*dv) - (0.4*fy-0.2*fx)
m2 = (0.2**2/3)*2 + 0.04*du**2 + 0.2*fx
power = m1*du + m2*dv - 0.1*fx + 0.4*fy
print(m1, m2, power, (kinetic(h)-kinetic(-h))/(2*h))
