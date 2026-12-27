function mobile(twist, r, ell, widthHalf, limit)
% §13.2.1 四轮麦克纳姆车。保存为 mobile.m，运行 mobile 或传入全部五项参数。
% 车身 x 向前，y 向左，逆时针为正。轮序为左前、右前、右后、左后。
% 体速度单位为 rad/s、m/s、m/s。几何参数用 m，轮速上限用 rad/s。
% 理想平地无滑动。若轮速不相容，拟合值不能作为真实打滑速度。
if nargin == 0
    twist = [0.5; 0.30; 0.20];
    r = 0.05;
    ell = 0.25;
    widthHalf = 0.15;
    limit = 10;
elseif nargin ~= 5
    error('Supply all five parameters or use mobile without arguments.');
end
validateattributes(twist, {'double'}, {'real','finite','vector','numel',3});
for value = {r, ell, widthHalf, limit}
    validateattributes(value{1}, {'double'}, {'real','finite','scalar','positive'});
end
L = ell + widthHalf;
H = [-L 1 -1; L 1 1; L 1 -1; -L 1 1] / r;
u = H * twist(:);
if any(~isfinite(u))
    error('Wheel rate outside representable range.');
end
peak = norm(u, inf);
scale = 1;
if peak > limit
    scale = limit / peak;
end
scaled = scale * u;
clipped = max(-limit, min(limit, u));
fprintf('uniform scale = %.6f\n', scale);
report('requested', H, u, limit);
report('uniform scaling', H, scaled, limit);
report('individual clipping', H, clipped, limit);
end

function report(name, H, u, limit)
% 满列秩 4×3 矩阵的左除给等权最小二乘估计。
fit = H \ u;
rebuilt = H * fit;
residual = u - rebuilt;
gap = [1 1 -1 -1] * u;
tol = 1e-9 * max([1, limit, norm(u, inf)]);
fprintf('\n%s\n', name);
fprintf('wheel input (rad/s)        % .6f % .6f % .6f % .6f\n', u);
fprintf('fit (rad/s, m/s, m/s)      % .6f % .6f % .6f\n', fit);
fprintf('reconstructed (rad/s)      % .6f % .6f % .6f % .6f\n', rebuilt);
fprintf('input - rebuilt (rad/s)    % .6f % .6f % .6f % .6f\n', residual);
fprintf('gap = %.6f, residual norm = %.6f rad/s\n', gap, norm(residual));
fprintf('compatible: %d, input within limit: %d, fit within limit: %d\n', ...
    norm(residual) <= tol, norm(u, inf) <= limit + tol, ...
    norm(rebuilt, inf) <= limit + tol);
end
