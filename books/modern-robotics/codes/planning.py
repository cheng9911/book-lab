"""§10.2.2 + §10.5.2. Run: python planning.py  (Python 3, metres).
Disk robot, one post at the origin, straight reversible edges. R is the
SUM of the two radii. Contact and gaps <= 1e-12 m are rejected.
The five PRM samples are fixed for comparison. On a radius change we
recheck the original candidate edges, without resampling or adding pairs.
"""
from math import hypot, inf, isfinite

POINT = {"S": (-2, .3), "X": (-1.1, .3), "A": (-1, 1.2),
         "W": (0, 1), "B": (1, 1.2), "Y": (1.1, .3), "G": (2, .3)}
SAMPLES = "XAWBY"
EPS = 1e-12


def clearance(p, q, R):
    """Signed minimum gap along the entire closed segment, in metres."""
    x, y = p
    a, b = q
    if R < 0 or not all(map(isfinite, (x, y, a, b, R))):
        raise ValueError("Expected finite coordinates and a nonnegative radius")
    dx, dy = a-x, b-y
    h = dx*dx + dy*dy
    t = 0.0 if h == 0 else max(0.0, min(1.0, -(x*dx+y*dy)/h))
    return hypot(x+t*dx, y+t*dy) - R


def length(u, v):
    x, y = POINT[u]
    a, b = POINT[v]
    return hypot(x-a, y-b)


def planning(R=0.80):
    """Return (route, length, roadmap edge count); count excludes query edges."""
    graph = {u: {} for u in POINT}

    def connect(u, v):
        if clearance(POINT[u], POINT[v], R) <= EPS:
            return False
        graph[u][v] = graph[v][u] = length(u, v)
        return True

    # Two nearest samples per node. Symmetric insertion merges duplicate pairs.
    for u in SAMPLES:
        others = [v for v in SAMPLES if v != u]
        for v in sorted(others, key=lambda v: length(u, v))[:2]:
            connect(u, v)
    count = sum(len(graph[u]) for u in SAMPLES) // 2

    # First try the direct edge. Attach each end to one visible sample.
    connect("S", "G")
    for u in "SG":
        for v in sorted(SAMPLES, key=lambda v: length(u, v)):
            if connect(u, v):
                break

    # Dijkstra on seven nodes. Both endpoints are included in each gap test.
    cost = {u: inf for u in POINT}
    cost["S"] = 0.0
    parent, done = {}, set()
    while len(done) < len(graph):
        u = min((v for v in POINT if v not in done), key=cost.get)
        if not isfinite(cost[u]):
            break
        if u == "G":
            path = [u]
            while path[-1] != "S":
                path.append(parent[path[-1]])
            return "-".join(reversed(path)), cost[u], count
        done.add(u)
        for v, w in graph[u].items():
            if cost[u] + w < cost[v]:
                cost[v] = cost[u] + w
                parent[v] = u
    return "NO_PATH", inf, count  # This graph only, not a proof of impossibility.


if __name__ == "__main__":
    # Hand checks at R=.80: -0.5, +0.143858, +0.143858, +0.2, 0 (contact).
    for u, v in ("SG", "SW", "WG", "WW"):
        print(u+v, "gap (m):", round(clearance(POINT[u], POINT[v], .80), 6))
    print("touch gap (m):", clearance((-1, .8), (1, .8), .8))
    # .80: 6 edges, S-X-W-Y-G, 4.407681 m.  .85: 4, S-X-A-W-B-Y-G, 5.650685 m.
    # 1.00: W touches the post. The two remaining edges XA and BY are disconnected.
    for radius in (.80, .85, 1.00):
        path, distance, edges = planning(radius)
        print(f"R={radius:.2f}  edges={edges}  {path}  length={distance:.6f} m")
