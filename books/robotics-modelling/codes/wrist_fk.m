for q = [0,90,180]
    u=q*pi/180;
    x=400+200*cos(u);
    y=200*sin(u);
    radius=sqrt((x-100)*(x-100)+y*y);
    disp([q x y radius])
end
