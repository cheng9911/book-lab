function [a,r,k,status] = fold_newton(a)
% 输入肩角 rad，肘角 −2a，目标 (1,0) m
validateattributes(a,{'double'},{'finite','real','scalar'});
status = "limit";
for k = 0:30
    r = 2*cos(a)-1;
    if abs(r)<1e-9, status = "ok"; return; end
    if k==30, return; end
    if abs(sin(a))<1e-10, status = "stalled"; return; end
    a = a + max(-0.5,min(0.5,r/(2*sin(a))));
end
end
