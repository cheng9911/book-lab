"""Planar box, quasi-static, SI. Each contact is a point with friction."""
a, normal, weight, moment = 0.05, 10., 8., 0.08
left = weight/2 + moment/(2*a)
right = weight - left
vy, limit = 0.03, 0.04
for mu, omega in [(0.5, 0.4), (0.47, 0.2), (0.5, 0.1)]:
    vl, vr = vy - a*omega, vy + a*omega
    force_margin = mu*normal - max(abs(left), abs(right))
    speed_margin = limit - max(abs(vl), abs(vr))
    residual = left*vl + right*vr - (weight*vy - moment*omega)
    print(force_margin, speed_margin, residual)
