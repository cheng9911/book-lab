from math import pi, sqrt, sin, cos, exp
x = 8  # 末端相对速度 mm/s
y = sqrt(0.09+x*x/400)
print(y)  # 包络 mm
