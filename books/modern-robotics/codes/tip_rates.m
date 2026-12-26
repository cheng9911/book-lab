function [vel,tau,res] = tip_rates(a,b,u,v,fx,fy)
% 两杆各长 1 m，角度 rad，速率 rad/s，对外点力 N
validateattributes([a b u v fx fy],{'double'},{'finite','real','size',[1 6]});
s = sin(a+b); c = cos(a+b);
J = [-sin(a)-s, -s; cos(a)+c, c];
vel = J*[u;v]; tau = J.'*[fx;fy];
res = tau.'*[u;v] - [fx fy]*vel;
end
