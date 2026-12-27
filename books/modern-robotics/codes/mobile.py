"""§13.2.1 四轮麦克纳姆车，Python 3，运行 python mobile.py。
车身 x 向前，y 向左，逆时针为正。轮序为左前、右前、右后、左后。
理想刚体、平地、无打滑。拟合值是数学估计，无法预测打滑后的实际运动。
"""
from math import isfinite, sqrt


def wheel_rates(twist, r, L):
    """输入 (rad/s, m/s, m/s)，按式 13.10 返回四个轮速 rad/s。"""
    omega, vx, vy = twist
    k = L * omega
    return ((vx - vy - k) / r, (vx + vy + k) / r,
            (vx - vy + k) / r, (vx + vy - k) / r)


def reconstruct(u, r, L):
    """H 三列正交。按列内积除以列范数平方，求等权最小二乘解。"""
    a, b, c, d = u
    return (r * (-a + b + c - d) / (4 * L),
            r * (a + b + c + d) / 4,
            r * (-a + b - c + d) / 4)


def report(name, u, r, L, limit):
    fit = reconstruct(u, r, L)
    rebuilt = wheel_rates(fit, r, L)
    residual = tuple(x - y for x, y in zip(u, rebuilt))
    norm = sqrt(sum(e * e for e in residual))
    gap = u[0] + u[1] - u[2] - u[3]
    tol = 1e-9 * max(1.0, limit, max(map(abs, u)))

    def show(values):
        return "(" + ", ".join(f"{x:.6f}" for x in values) + ")"

    print("\n" + name)
    print("wheel input (rad/s)       ", show(u))
    print("fit (rad/s, m/s, m/s)     ", show(fit))
    print("reconstructed (rad/s)     ", show(rebuilt))
    print("input - rebuilt (rad/s)   ", show(residual))
    print(f"gap = {gap:.6f}, residual norm = {norm:.6f} rad/s")
    print("compatible:", norm <= tol, "input within limit:",
          max(map(abs, u)) <= limit + tol, "fit within limit:",
          max(map(abs, rebuilt)) <= limit + tol)


def mobile(twist=(0.5, 0.30, 0.20), r=0.05, ell=0.25, width_half=0.15, limit=10.0):
    """r、前后半距 ell、左右半距 width_half 用 m，统一轮速上限用 rad/s。"""
    if len(twist) != 3 or not all(map(isfinite, twist)):
        raise ValueError("Expected three finite body velocity components")
    if not all(isfinite(x) and x > 0 for x in (r, ell, width_half, limit)):
        raise ValueError("Geometry and wheel limit must be finite and positive")
    L = ell + width_half
    u = wheel_rates(twist, r, L)
    if not all(map(isfinite, u)):
        raise ValueError("Wheel rate outside representable range")
    peak = max(map(abs, u))
    # 零速度时保留系数 1，同时避免除零。
    scale = limit / peak if peak > limit else 1.0
    scaled = tuple(scale * x for x in u)
    clipped = tuple(max(-limit, min(limit, x)) for x in u)
    print(f"uniform scale = {scale:.6f}")
    report("requested", u, r, L, limit)
    report("uniform scaling", scaled, r, L, limit)
    report("individual clipping", clipped, r, L, limit)


if __name__ == "__main__":
    mobile()
