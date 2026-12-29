f=800;
samples=[500 20;1000 40;750 30];
for k=1:size(samples,1)
    d=samples(k,1); t=samples(k,2);
    disp([d,t,f*t/d])
end
