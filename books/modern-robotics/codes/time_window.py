from math import isfinite


def time_window(s, v):
    """双转台教学例。进度 s，速率 v (1/s)，返回进度加速度区间或 None。"""
    if not (isfinite(s) and 0 <= s <= 1 and isfinite(v) and v >= 0):
        raise ValueError("invalid state")
    B = 0.5 + 8*(s-0.5)**2
    u = B - v*v
    return None if u < 0 else (-u, u)
