% Point power by centered differences vs. joint moments. SI units.
h = 1e-5;
wrist = @(t) 0.4*[cos(t);sin(t)] + 0.2*[cos(pi/2+t/2);sin(pi/2+t/2)];
v = (wrist(h) - wrist(-h))/(2*h);
p = wrist(0);
f = [3;4];
moment = @(r) r(1)*f(2) - r(2)*f(1);
disp([f.'*v, moment(p)-0.5*moment(p-[0.4;0])])
