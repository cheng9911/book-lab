"""Planar 2R example. Units: mm, rad. No stops or collisions."""
from math import atan2, cos, hypot, isfinite, sin, sqrt


def two_link(x, y, a=100.0, b=100.0):
    """Return a status and rows of (q1, q2, position_error_mm)."""
    if not all(map(isfinite, (x, y, a, b))) or min(a, b) <= 0:
        raise ValueError("Finite inputs and positive lengths required")
    r = hypot(x, y)
    if r == 0 and a == b:
        return "q1 arbitrary, q2 = pi", []
    lo, hi = abs(a-b), a+b
    if r < lo - 1e-12*hi or r > hi + 1e-12*hi:
        return "unreachable", []
    d = min(hi, max(lo, r))
    c = max(-1.0, min(1.0, (d*d-a*a-b*b)/(2*a*b)))
    # Factored sine avoids subtracting nearly equal cosines.
    h = sqrt((hi-d)*(hi+d)*(d-lo)*(d+lo))/(2*a*b)
    rows = []
    for s in ([h, -h] if h else [0.0]):
        q2 = atan2(s, c)
        q1 = atan2(y, x) - atan2(b*s, a+b*c)
        dx = a*cos(q1) + b*cos(q1+q2) - x
        dy = a*sin(q1) + b*sin(q1+q2) - y
        rows.append((q1, q2, hypot(dx, dy)))
    return "discrete", rows


if __name__ == "__main__":
    print(two_link(100, 100))
