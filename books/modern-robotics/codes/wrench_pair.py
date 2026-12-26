"""Map body twist and wrench to the world. Units: m, s, N, rad."""
from math import isfinite


def add(x, y):
    return tuple(x[i] + y[i] for i in range(3))


def dot(x, y):
    return sum(x[i] * y[i] for i in range(3))


def cross(x, y):
    return (x[1]*y[2]-x[2]*y[1], x[2]*y[0]-x[0]*y[2], x[0]*y[1]-x[1]*y[0])


def wrench_pair(R, p, w, v, m, f):
    """R is given by rows. w,v,m,f refer to the body origin in body axes."""
    if len(R) != 3 or any(len(x) != 3 or not all(map(isfinite, x))
                         for x in (*R, p, w, v, m, f)):
        raise ValueError("Expected a 3x3 matrix and finite three-vectors")
    err = max(abs(dot(R[i], R[j]) - (i == j)) for i in range(3) for j in range(3))
    if err > 1e-9 or abs(dot(cross(R[0], R[1]), R[2]) - 1) > 1e-9:
        raise ValueError("Expected a right-handed rotation matrix")

    def rotate(x):
        return tuple(dot(row, x) for row in R)

    ws, fs = rotate(w), rotate(f)
    vs = add(rotate(v), cross(p, ws))
    ms = add(rotate(m), cross(p, fs))
    pb = dot(w, m) + dot(v, f)
    ps = dot(ws, ms) + dot(vs, fs)
    return (ws, vs), (ms, fs), pb, ps, ps-pb


if __name__ == "__main__":
    R = ((0, -1, 0), (1, 0, 0), (0, 0, 1))
    pair = wrench_pair(R, (0.2, 0, 0), (0, 0, 3), (0.6, 0, 0),
                       (0, 0, 0), (10, 0, 0))
    print("twist, wrench, body W, world W, difference W", pair)
