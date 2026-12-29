from math import pi, cos, sin, sqrt

for q in (0,100,160,200,240):
    current=min(4.0,(24-0.1*q)/2)
    torque=0.1*current
    power=torque*q
    print(q, current, torque, power)
