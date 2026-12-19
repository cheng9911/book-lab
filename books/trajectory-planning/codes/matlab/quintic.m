function y = quintic(D,T,t)
% Example: quintic(100,1.2,0.6)
assert(all(isfinite([D T t])) && T>0 && t>=0 && t<=T)
u=t/T;
y=[D*u^3*(10-15*u+6*u^2),30*D*u^2*(1-u)^2/T, ...
   60*D*u*(1-u)*(1-2*u)/T^2,60*D*(1-6*u+6*u^2)/T^3];
end
