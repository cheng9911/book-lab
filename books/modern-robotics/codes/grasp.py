"""§12.3. Example 12.9. Prescribed translation; test the sticking mode only.
Run: python grasp.py. Units: N, m. u = -ax/g. No force caps or other contacts.
"""
from math import isfinite

def grasp(u, mu, W=10.0, ell=.01):
    if not all(map(isfinite, (u, mu, W, ell))) or mu < 0 or W <= 0 or ell <= 0:
        raise ValueError("Need finite inputs, mu >= 0, positive weight and length")
    # Bottom force (H,N) at (-3*ell,-ell); upper (-P,0) at (ell,ell).
    N = W
    H, P = (3-u)*W/2, (3+u)*W/2
    residual = (H-P+u*W, N-W, ell*(-3*N+H+P))
    margin = min(mu*N-abs(H), P)
    state = "outside" if margin < -1e-10*W else ("boundary" if margin <= 1e-10*W else "inside")
    return (H, N, P), residual, margin, state

if __name__ == "__main__":
    for u in (-4, 0, 1, 2, 3, 5, 6):
        print("u =", u, "forces, residuals, margin, state:", grasp(u, 1.0))
    # u=2: (5,10,25) N. Equations balance even at u=0, but friction is insufficient.
    print("Reduced friction:", grasp(2, .5))
