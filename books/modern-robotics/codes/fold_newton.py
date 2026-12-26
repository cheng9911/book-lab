from math import sin, cos, isfinite


def fold_newton(a):
    """肩角 a 用 rad，肘角 −2a，目标 (1,0) m。返回角、残差、更新次数、状态。"""
    if not isfinite(a):
        raise ValueError("angle")
    for k in range(31):
        r = 2*cos(a)-1
        if abs(r) < 1e-9:
            return a, r, k, "ok"
        if k == 30 or abs(sin(a)) < 1e-10:
            return a, r, k, "limit" if k == 30 else "stalled"
        a += max(-0.5, min(0.5, r/(2*sin(a))))
