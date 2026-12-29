for h=[0.5,1]
    y=0; v=1;
    for i=0:8
        disp([h,i,y,v])
        a=-y-2*v;
        y=y+h*v+h*h*a/2;
        v=v+h*a;
    end
end
