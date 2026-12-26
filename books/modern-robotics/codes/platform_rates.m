function rows = platform_rates(x,y,phi,vx,vy,w)
% 三腿 RPR，输入中心位姿与速度，m、rad、s
validateattributes([x y phi vx vy w],{'double'},{'finite','real','size',[1 6]});
t = (0:2)'*(2*pi/3);
c = cos(t+phi); s = sin(t+phi);
dx = x+c-2*cos(t); dy = y+s-2*sin(t);
L = hypot(dx,dy);
if any(L<1e-10), error('leg direction undefined'); end
rows = [L, (dx.*(vx-w*s)+dy.*(vy+w*c))./L];
end
