function [status, rows] = two_link(x, y, a, b)
% Example: [status, rows] = two_link(100,100,100,100)
% Each row is [q1 (rad), q2 (rad), position error (mm)].
if ~isreal([x y a b]) || any(~isfinite([x y a b])) || min(a,b) <= 0
    error('Finite real inputs and positive lengths required')
end
rows = zeros(0,3);
r = hypot(x,y);
if r == 0 && a == b
    status = 'q1 arbitrary, q2 = pi';
    return
end
lo = abs(a-b);
hi = a+b;
if r < lo-1e-12*hi || r > hi+1e-12*hi
    status = 'unreachable';
    return
end
d = min(hi,max(lo,r));
c = min(1,max(-1,(d*d-a*a-b*b)/(2*a*b)));
h = sqrt((hi-d)*(hi+d)*(d-lo)*(d+lo))/(2*a*b);
branches = h;
if h > 0
    branches = [h -h];
end
for s = branches
    q2 = atan2(s,c);
    q1 = atan2(y,x)-atan2(b*s,a+b*c);
    dx = a*cos(q1)+b*cos(q1+q2)-x;
    dy = a*sin(q1)+b*sin(q1+q2)-y;
    rows(end+1,:) = [q1 q2 hypot(dx,dy)];
end
status = 'discrete';
end
