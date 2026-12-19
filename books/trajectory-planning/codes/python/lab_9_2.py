from math import pi, sqrt, sin, cos, exp
x = 160  # 限加速度 mm/s²
y = min(2.5,sqrt(x/40))
print(y)  # 允许参数速度 1/s
