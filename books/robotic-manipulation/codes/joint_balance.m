% Horizontal arm in SI. Local trajectory u=t+t^2, v=pi/2-t/2.
h = 1e-5;
du = 1; dv = -0.5; fx = 3; fy = 4;
m1 = 0.28*2 - 0.04*(2*du*dv + dv^2) - (0.4*fy-0.2*fx);
m2 = (0.2^2/3)*2 + 0.04*du^2 + 0.2*fx;
power = m1*du + m2*dv - 0.1*fx + 0.4*fy;
disp([m1, m2, power, (kinetic(h)-kinetic(-h))/(2*h)])

function energy = kinetic(t)
    u = t+t^2; w = pi/2 + t/2+t^2;
    du = 1+2*t; dw = 0.5+2*t;
    vx = -0.4*sin(u)*du - 0.1*sin(w)*dw;
    vy = 0.4*cos(u)*du + 0.1*cos(w)*dw;
    energy = (2*0.4^2/3*du^2 + vx^2 + vy^2 + 0.2^2/12*dw^2)/2;
end
