// §11.4.2、§11.4.2.2、练习 11.9/11.11。g++ -std=c++17 control.cpp -o control
// 运行生成的 control 或 control.exe。平面 2R，x 向右、y 向上，逆时针为正。
// 肘角相对上臂。SI，角用 rad。刚性、无摩擦、无接触、未限幅。
// 只算一个瞬间，不把算例当作实机指令。
#include <cmath>
#include <iomanip>
#include <initializer_list>
#include <iostream>
#include <stdexcept>

struct Pair { double x, y; };                // 依次为肩和肘
struct Mass { double A, B, D; };             // 对称阵 M11, M12, M22
struct Model { Mass M; Pair h; };            // M(q) ddq + h(q,v) = tau
struct Command { Pair ac, tau; };

Model dynamics(Pair q, Pair v, double scale = 1.) {
    if (!(std::isfinite(q.x) && std::isfinite(q.y) &&
          std::isfinite(v.x) && std::isfinite(v.y) &&
          std::isfinite(scale) && scale > 0))
        throw std::invalid_argument("Finite state and positive mass scale required");
    const double m1 = 3*scale, m2 = 2*scale;
    const double L1 = 1., r1 = .5, r2 = .5, g = 9.81;
    // I1、I2 已绕近端关节轴给出。只改质量，暂不改题给惯量。
    const double I1 = 2., I2 = 1.;
    if (I1 <= m1*r1*r1 || I2 <= m2*r2*r2)
        throw std::invalid_argument("Link inertia about its mass centre must be positive");
    const double a = m2*L1*r2;
    const double c = a*std::cos(q.y), s = a*std::sin(q.y);
    const Mass M{I1+I2+m2*L1*L1+2*c, I2+c, I2};
    // 第二杆绝对角是 q1+q2。速度项和重力项都随质量估计改变。
    const double b1 = -s*(2*v.x*v.y + v.y*v.y), b2 = s*v.x*v.x;
    const double g2 = g*m2*r2*std::cos(q.x+q.y);
    const double g1 = g*(m1*r1 + m2*L1)*std::cos(q.x) + g2;
    return {M, {b1+g1, b2+g2}};
}

Pair torque(Mass M, Pair h, Pair a) {
    // 给定角加速度，返回两个请求转矩，N m。h=(0,0) 时给净转矩。
    return {M.A*a.x + M.B*a.y + h.x, M.B*a.x + M.D*a.y + h.y};
}

Pair acceleration(Mass M, Pair h, Pair tau) {
    // 由驱动力矩恢复加速度，消去第二行的第一个未知量。
    const auto [A, B, D] = M;
    if (!(A > 0 && D > 0 && D - B*B/A > 1e-12*D))
        throw std::invalid_argument("Ill-conditioned or indefinite inertia");
    const double u1 = tau.x - h.x, u2 = tau.y - h.y;
    const double a2 = (u2 - B*u1/A) / (D - B*B/A);
    return {(u1 - B*a2)/A, a2};
}

Command control(Pair q, Pair v, Pair qd, Pair vd, Pair ad, double scale = 1.) {
    // 式 11.37，Kp = 4/s^2，Kd = 4/s，Ki = 0。在实际状态上求估计模型。
    for (Pair ref : {qd, vd, ad})
        if (!std::isfinite(ref.x) || !std::isfinite(ref.y))
            throw std::invalid_argument("Finite reference required");
    const Pair ac{ad.x + 4*(qd.x-q.x) + 4*(vd.x-v.x),
                  ad.y + 4*(qd.y-q.y) + 4*(vd.y-v.y)};
    const Model estimate = dynamics(q, v, scale);
    return {ac, torque(estimate.M, estimate.h, ac)};
}

void show(const char* name, Pair p) {
    std::cout << name << "  " << p.x << "  " << p.y << '\n';
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    const double pi = std::acos(-1.);
    const Pair zero{0,0};
    // §11.4.2，初速零，重力已补偿。净转矩 (4,0) 不等于电机总转矩。
    // q2 = 0, 90, 180 度时 ddq 分别为 (4/3,-8/3)、(1,-1)、(4/3,0)。
    for (double angle : {0., pi/2, pi}) {
        const Mass M = dynamics({0, angle}, zero).M;
        std::cout << "q2 | M11 M12 M22  " << angle << "  "
                  << M.A << "  " << M.B << "  " << M.D << '\n';
        show("net for ddq=(1,0)", torque(M, zero, {1,0}));
        show("ddq for net=(4,0)", acceleration(M, zero, {4,0}));
    }
    // §11.4.2.2，位置误差 (.1,0)，速度误差为零，参考加速度 (.6,0)。
    const Pair q{0, pi/2}, v{.2,-.1};
    const auto [M, h] = dynamics(q,v); // 真实对象始终不变。
    show("true h", h);                 // (34.365, .04) N m
    for (double scale : {1., 1.2}) {
        const auto [ac, tau] = control(q, v, {.1,pi/2}, v, {.6,0}, scale);
        const Pair actual = acceleration(M, h, tau);
        std::cout << "model scale " << scale << " | ";
        show("ac", ac);
        show("tau (N m)", tau);
        show("actual ddq (rad/s^2)", actual);
        show("actual - ac (rad/s^2)", {actual.x-ac.x, actual.y-ac.y});
        const Pair back = torque(M, h, actual);
        show("balance residual (N m)", {back.x-tau.x, back.y-tau.y});
    }
    // 手算核对：模型准确时 tau=(39.365,1.04)，ddq=(1,0)。
    // 只把估计质量提高 20% 时 tau=(46.638,1.048)，ddq=(2.81625,-1.80825)。
    // 两次动力学回代残差都应接近零。后者仍有加速度偏差，不能混淆两种检查。
}
