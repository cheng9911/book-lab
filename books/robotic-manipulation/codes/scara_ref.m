% SCARA geometric reference. Outputs in m and rad.
for q = [0 0 0 0; pi/2 -pi/2 pi/2 0.04; 0 0 pi/2 0].'
    a = q(1); b = q(2); c = q(3); d = q(4);
    x = -0.3*sin(a)-0.2*sin(a+b);
    y = 0.3*cos(a)+0.2*cos(a+b);
    disp([x y d a+b+c])
end
