% Craig planar link: translation along previous x and rotation about z
H = @(a,q) [cos(q) -sin(q) a; sin(q) cos(q) 0; 0 0 1];
for q = [0 0; 0 90; 90 -90; 20 35].' * pi/180
    u=q(1); v=q(2);
    tip=H(0,u)*H(300,v)*[200;0;1];
    direct=300*[cos(u);sin(u)]+200*[cos(u+v);sin(u+v)];
    disp([tip(1:2);tip(1:2)-direct].')
end
