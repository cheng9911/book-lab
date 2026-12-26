function [direct, space, body, toolX, differences] = planar_fk(q1,q2,a,b)
% Example: planar_fk(pi/6,pi/3). Units: radians, metres.
if nargin == 2
    a = 0.1; b = 0.1;
end
assert(isscalar(q1) && isscalar(q2) && isscalar(a) && isscalar(b))
vals = [q1 q2 a b];
assert(isreal(vals) && all(isfinite(vals)) && min(a,b)>0)
toolX = [cos(q1+q2); sin(q1+q2)];
direct = a*[cos(q1); sin(q1)] + b*toolX;
space = turn_point(turn_point([a+b;0],a,q2),0,q1);
body = turn_point(turn_point([0;0],-b,q2),-(a+b),q1) + [a+b;0];
differences = [norm(space-direct), norm(body-direct)];
if nargout == 0
    disp('direct, space, body, unit tool x');
    disp([direct space body toolX]);
    disp('position differences in metres'); disp(differences);
end
end

function p = turn_point(p,x,t)
origin = [x;0];
p = origin + [cos(t) -sin(t);sin(t) cos(t)]*(p-origin);
end
