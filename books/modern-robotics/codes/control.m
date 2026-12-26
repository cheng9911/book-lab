function [tau,actual,ac] = control(q,v,qd,vd,ad,massScale)
% §11.4.2、§11.4.2.2、练习 11.9/11.11。在 MATLAB 文件目录中输入 control。
% 单次调用：[tau,a,ac] = control([0;pi/2],[.2;-.1],[.1;pi/2],[.2;-.1],[.6;0],1.2);
% 平面 2R，x 向右、y 向上，逆时针为正，肘角相对上臂。SI，角用 rad。
% 刚性、无摩擦、无接触、未限幅。只算一个瞬间，不把算例当作实机指令。
if nargin == 0
    % §11.4.2，初速零，重力已补偿。净转矩 (4,0) 不等于电机总转矩。
    % q2 = 0, 90, 180 度时 ddq 分别为 (4/3,-8/3)、(1,-1)、(4/3,0)。
    for angle = [0 pi/2 pi]
        M = dynamics([0;angle],[0;0],1);
        fprintf('q2 | M11 M12 M22: %.6f  %.6f %.6f %.6f\n',angle,M(1,1),M(1,2),M(2,2))
        fprintf('net for ddq=(1,0): %.6f %.6f\n',M*[1;0])
        fprintf('ddq for net=(4,0): %.6f %.6f\n',M\[4;0])
    end
    % §11.4.2.2，位置误差 (.1,0)，速度误差为零，参考加速度 (.6,0)。
    q = [0;pi/2]; v = [.2;-.1]; qd = [.1;pi/2]; vd = v; ad = [.6;0];
    [M,h] = dynamics(q,v,1);
    fprintf('true h: %.6f %.6f\n',h) % (34.365, .04) N m
    for scale = [1 1.2]
        [tau,actual,ac] = control(q,v,qd,vd,ad,scale);
        fprintf('model scale | ac: %.1f  %.6f %.6f\n',scale,ac(1),ac(2))
        fprintf('tau (N m): %.6f %.6f\n',tau)
        fprintf('actual ddq (rad/s^2): %.6f %.6f\n',actual)
        fprintf('actual - ac (rad/s^2): %.6f %.6f\n',actual-ac)
        fprintf('balance residual (N m): %.6f %.6f\n',M*actual+h-tau)
    end
    % 手算核对：准确模型 tau=(39.365,1.04)，ddq=(1,0)。
    % 只把估计质量提高 20% 时 tau=(46.638,1.048)，ddq=(2.81625,-1.80825)。
    % 两次回代残差都应接近零，但后者有加速度偏差。无参数调用返回最后一组。
    return
end
if nargin == 5
    massScale = 1;
elseif nargin ~= 6
    error('Use control, or supply five state vectors and an optional mass scale.')
end
for x = {q,v,qd,vd,ad}
    validateattributes(x{1},{'double'},{'real','finite','size',[2,1]})
end
validateattributes(massScale,{'double'},{'real','finite','positive','scalar'})
% 式 11.37。Kp = 4/s^2，Kd = 4/s，Ki = 0。估计模型在实际状态上求值。
ac = ad + 4*(qd-q) + 4*(vd-v);
[Mhat,hhat] = dynamics(q,v,massScale);
tau = Mhat*ac + hhat;
[M,h] = dynamics(q,v,1); % 两次试验中的真实对象保持不变。
actual = M\(tau-h);       % 求解联立方程，不显式求逆。
end

function [M,h] = dynamics(q,v,scale)
% M(q)*ddq + h(q,v) = tau。I1、I2 已绕近端关节轴给出，质量变化时保持不变。
m1 = 3*scale; m2 = 2*scale; L1 = 1; r1 = .5; r2 = .5; g = 9.81;
I1 = 2; I2 = 1;
if I1 <= m1*r1^2 || I2 <= m2*r2^2
    error('Link inertia about its mass centre must be positive')
end
a = m2*L1*r2;
c = a*cos(q(2)); s = a*sin(q(2));
M = [I1+I2+m2*L1^2+2*c, I2+c; I2+c, I2];
if M(1,1) <= 0 || M(2,2)-M(1,2)^2/M(1,1) <= 1e-12*M(2,2)
    error('Ill-conditioned or indefinite inertia')
end
% 第二杆绝对角是 q1+q2。速度项和重力项都随质量估计改变。
b = [-s*(2*v(1)*v(2)+v(2)^2); s*v(1)^2];
g2 = g*m2*r2*cos(q(1)+q(2));
h = b + [g*(m1*r1+m2*L1)*cos(q(1))+g2; g2];
end
