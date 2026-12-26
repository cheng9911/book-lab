function tau = planar_rnea(L,m,q,dq,ddq,P,g)
% 平面串联均匀杆。q 为逆时针相对角。输入 m, kg, rad, s, N，返回 N·m。
% 示例 planar_rnea([1 1],[2 2],[0 0],[0 0],[0 0],3)
if nargin < 7, g = 9.81; end
n = numel(q);
assert(n > 0);
for v = {L,m,q,dq,ddq}
    validateattributes(v{1},{'double'},{'vector','real','finite','numel',n});
end
validateattributes(P,{'double'},{'scalar','real','finite'});
validateattributes(g,{'double'},{'scalar','real','finite','nonnegative'});
assert(all(L > 0) && all(m > 0));
% 世界系平面坐标，基座等效加速度向上
a = [0;g]; th = 0; w = 0; alpha = 0;
r = zeros(2,n); B = r; spin = zeros(n,1);
for i = 1:n
    th = th+q(i); w = w+dq(i); alpha = alpha+ddq(i);
    u = L(i)*[cos(th);sin(th)];
    da = alpha*[-u(2);u(1)] - w^2*u;
    r(:,i) = u; B(:,i) = m(i)*(a+da/2);
    spin(i) = m(i)*L(i)^2*alpha/12;
    a = a+da;
end
% 环境向下的 P 对应工具向上的需求
F = [0;P]; moment = 0; tau = zeros(n,1);
for i = n:-1:1
    lever = [-r(2,i), r(1,i)];
    moment = moment + lever*(F+B(:,i)/2)+spin(i);
    F = F+B(:,i);
    tau(i) = moment;
end
end
