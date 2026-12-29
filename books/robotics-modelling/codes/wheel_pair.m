r=0.05; width=0.4;
pairs=[2 2; 2 6; -2 2];
for k=1:size(pairs,1)
    L=pairs(k,1); R=pairs(k,2);
    disp([r*(R+L)/2, r*(R-L)/width])
end
