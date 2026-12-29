for q = [-0.1,0.1,0.3]
    angle=(q-0.1)/0.4;
    u=angle/2;
    ratio=1;
    if abs(u)>=1e-9, ratio=sin(u)/u; end
    chord=(q+0.1)*ratio/2;
    x=chord*cos(u);
    y=chord*sin(u);
    disp([q x y angle])
end
