for q = [0,100,230,300]
    elapsed=80+180+420+90+q;
    slack=1000-elapsed;
    disp([q elapsed slack])
end
