"""Planar 2R forward kinematics, in metres and radians."""
from math import cos, sin, isfinite, pi, hypot


def turn(point, axis_x, angle):
    x, y = point
    dx = x - axis_x
    c, s = cos(angle), sin(angle)
    return axis_x + c*dx - s*y, s*dx + c*y


def planar_fk(q1, q2, a=0.1, b=0.1):
    if not all(map(isfinite, (q1, q2, a, b))) or min(a, b) <= 0:
        raise ValueError("Expected finite angles and positive lengths")
    c, s = cos(q1+q2), sin(q1+q2)
    direct = a*cos(q1)+b*c, a*sin(q1)+b*s
    space = turn(turn((a+b, 0), a, q2), 0, q1)
    x, y = turn(turn((0, 0), -b, q2), -(a+b), q1)
    body = x+a+b, y
    differences = [hypot(p[0]-direct[0], p[1]-direct[1]) for p in (space, body)]
    return direct, space, body, (c, s), differences


if __name__ == "__main__":
    for angles in ((0, 0), (0, pi/2), (pi/2, -pi/2), (pi/6, pi/3), (pi/2, pi/2)):
        print(angles, planar_fk(*angles))
