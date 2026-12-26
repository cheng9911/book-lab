function [Vs, Fs, Pb, Ps, delta] = wrench_pair(R, p, w, v, m, f)
% All five vectors are 3x1. Use m, s, N, rad. Demo: call with no inputs.
if nargin == 0
    R = [0 -1 0; 1 0 0; 0 0 1];
    p = [0.2;0;0]; w = [0;0;3]; v = [0.6;0;0];
    m = zeros(3,1); f = [10;0;0];
end
assert(isequal(size(R),[3 3]) && isreal(R) && all(isfinite(R(:))));
assert(max(max(abs(R*R' - eye(3)))) <= 1e-9 && abs(det(R)-1) <= 1e-9);
for a = {p,w,v,m,f}
    x = a{1};
    assert(isequal(size(x),[3 1]) && isreal(x) && all(isfinite(x)));
end
ws = R*w; fs = R*f;
vs = R*v + cross(p,ws);
ms = R*m + cross(p,fs);
Vs = [ws; vs]; Fs = [ms; fs];
Pb = m'*w + f'*v;
Ps = Fs'*Vs;
delta = Ps-Pb;
if nargin == 0
    disp('columns: world twist, world wrench'); disp([Vs Fs]);
    disp('body W, world W, difference W'); disp([Pb Ps delta]);
end
end
