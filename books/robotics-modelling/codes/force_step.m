for q = [0.01,0.02,0.04,0.05]
    factor=1-50*q;
    pressure=6+50*q*4;
    delta=10-pressure;
    disp([q factor pressure delta])
end
