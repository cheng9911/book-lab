"""Instantaneous planar power in SI. Positive rotation is counterclockwise."""
r, omega, force = 0.2, 3.0, 10.0
for base_speed, couple in [(0., 0.), (0.1, 0.), (0., -0.5)]:
    direct = force * (base_speed + r * omega) + couple * omega
    for q in (0., 0.08, r):
        speed = base_speed + omega * q
        moment = (r - q) * force + couple
        power = speed * force + omega * moment
        print(f"q={q:g} m, P={power:g} W, residual={power-direct:g} W")
