from math import pi, cos, sin, sqrt

for q in (1,100,299,500):
    miss=0.99**q
    hit=1-miss
    print(q, miss, hit)
