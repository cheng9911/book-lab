for q = [0,10,30,90]
    u=q*pi/180;
    width=sin(u)+0.4*cos(u);
    clearance=0.6-width;
    disp([q width clearance])
end
