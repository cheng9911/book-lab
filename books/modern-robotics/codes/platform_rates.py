from math import sin, cos, hypot, pi, isfinite


def platform_rates(x, y, phi, vx, vy, w):
    """三腿 RPR，输入中心位姿与速度，m、rad、s。返回各腿长度与伸速。"""
    if not all(map(isfinite,(x,y,phi,vx,vy,w))):
        raise ValueError("input")
    rows=[]
    for i in range(3):
        t = i*2*pi/3
        c,s = cos(t+phi),sin(t+phi)
        dx,dy = x+c-2*cos(t),y+s-2*sin(t)
        L = hypot(dx,dy)
        if L < 1e-10:
            raise ValueError("leg direction undefined")
        rows.append((L,(dx*(vx-w*s)+dy*(vy+w*c))/L))
    return rows
