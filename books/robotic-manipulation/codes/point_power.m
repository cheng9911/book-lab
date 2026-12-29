% Instantaneous planar power in SI. Columns are independent cases.
r = 0.2; omega = 3; force = 10;
for scenario = [0 0.1 0; 0 0 -0.5]
    baseSpeed = scenario(1); couple = scenario(2);
    direct = force * (baseSpeed + r * omega) + couple * omega;
    for q = [0 0.08 r]
        speed = baseSpeed + omega * q;
        moment = (r - q) * force + couple;
        power = speed * force + omega * moment;
        fprintf('q=%g m, P=%g W, residual=%g W\n', q, power, power-direct);
    end
end
