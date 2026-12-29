from math import pi, cos, sin, sqrt

for q in (1.8,2.2,2.5,3):
    virtualacc=1-20*0.1+100*0.02
    command=min(q,0.5*virtualacc+2)
    actual=(command-2)/0.5
    print(q, virtualacc, command, actual)
