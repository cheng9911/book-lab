from math import sin, cos, isfinite


def tip_rates(a, b, u, v, fx, fy):
    """1 m 双杆。关节角 rad，速率 rad/s，机器人对外点力 N。"""
    if not all(map(isfinite, (a,b,u,v,fx,fy))):
        raise ValueError("finite inputs required")
    c, s = cos(a+b), sin(a+b)
    j11, j21 = -sin(a)-s, cos(a)+c
    vx, vy = j11*u-s*v, j21*u+c*v
    t1, t2 = j11*fx+j21*fy, -s*fx+c*fy
    return (vx,vy), (t1,t2), t1*u+t2*v-fx*vx-fy*vy
