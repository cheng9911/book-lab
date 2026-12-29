% q1 = 0 rad. q2, speed pair, acceleration pair
for state = [0 0 0 0 0;0 0 0 2 0;pi/2 1 2 0 3].'
    c=cos(state(1)); s=sin(state(1)); u=state(2); v=state(3);
    M=[0.22+0.12*c,0.04+0.06*c;0.04+0.06*c,0.04];
    V=0.06*s*[-2*u*v-v*v;u*u];
    G=9.81*[0.6+0.2*c;0.2*c];
    disp((M*state(4:5)+V+G).')
end
