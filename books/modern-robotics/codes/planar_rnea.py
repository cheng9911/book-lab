"""平面串联均匀杆。q 为逆时针相对角。输入 m, kg, rad, s, N，返回 N·m。"""
from math import cos, sin, isfinite


def planar_rnea(L, m, q, dq, ddq, P, g=9.81):
    n = len(q)
    if not n or not all(len(v) == n for v in (L, m, dq, ddq)):
        raise ValueError("输入应为等长的非空序列")
    if not all(isfinite(x) for v in (L, m, q, dq, ddq, (P, g)) for x in v):
        raise ValueError("需要有限数值")
    if min(L) <= 0 or min(m) <= 0 or g < 0:
        raise ValueError("长度、质量应为正，重力大小非负")

    # 全部向量用世界系的 x,y 分量。基座向上给等效加速度。
    theta = w = alpha = ax = 0.0
    ay = g
    rows = []
    for l, mass, z, v, a in zip(L, m, q, dq, ddq):
        theta += z
        w += v
        alpha += a
        x, y = l*cos(theta), l*sin(theta)
        dx, dy = -alpha*y - w*w*x, alpha*x - w*w*y
        rows.append((x, y, mass*(ax+dx/2), mass*(ay+dy/2), mass*l*l*alpha/12))
        ax, ay = ax+dx, ay+dy

    # P 为环境对杆向下的有符号力，回传工具对环境向上的需求。
    fx, fy, moment = 0.0, P, 0.0
    tau = [0.0]*n
    for i in reversed(range(n)):
        x, y, bx, by, spin = rows[i]
        moment += x*fy - y*fx + (x*by - y*bx)/2 + spin
        fx, fy = fx+bx, fy+by
        tau[i] = moment
    return tau


# 水平单杆  planar_rnea([1], [2], [0], [0], [3], 3)
# 静止两杆  planar_rnea([1,1], [2,2], [0,0], [0,0], [0,0], 3)
