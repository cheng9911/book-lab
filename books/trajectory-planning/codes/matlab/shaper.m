function [d,zv,zvd,res] = shaper(f,z,r)
% [d,zv,zvd,res] = shaper(8,0.05,1.1)
assert(all(isfinite([f z r])) && f>0 && r>0 && z>=0 && z<1)
w=2*pi*f; d=pi/(w*sqrt(1-z*z)); k=exp(-z*w*d);
zv=[1 k]/(1+k); zvd=conv(zv,zv);
a=abs(zv(1)*exp(-z*w*r*d+1i*pi*r)+zv(2));
res=[a a*a];
end
