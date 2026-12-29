% Wheel radius 100 mm. Yaw and spin in radians.
loop = @(e) 100*e*[cos(e)-1 sin(e)];
for e = [0.4 0.2 0.1]
    p = loop(e);
    disp([e p p+loop(-e)])
end
