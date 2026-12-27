// §13.2.1 四轮麦克纳姆车。C++17，示例编译 g++ -std=c++17 mobile.cpp -o mobile
// 车身 x 向前、y 向左，逆时针为正。轮序为左前、右前、右后、左后。
// 假设刚体平地无打滑。若不相容，最小二乘拟合不代表真实打滑后的运动。
#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <stdexcept>

using Twist = std::array<double, 3>;  // rad/s, m/s, m/s
using Wheels = std::array<double, 4>; // rad/s

Wheels wheel_rates(const Twist& v, double r, double L) {
    const auto [omega, x, y] = v;
    const double k = L * omega;
    return {(x-y-k)/r, (x+y+k)/r, (x-y+k)/r, (x+y-k)/r};
}

Twist reconstruct(const Wheels& u, double r, double L) {
    // H 的三列正交。按列内积除以各列范数平方。
    const auto [a, b, c, d] = u;
    return {r*(-a+b+c-d)/(4*L), r*(a+b+c+d)/4, r*(-a+b-c+d)/4};
}

double peak(const Wheels& u) {
    double p = 0;
    for (double x : u) p = std::max(p, std::abs(x));
    return p;
}

template<class Array>
void show(const char* title, const Array& values) {
    std::cout << title;
    for (double x : values) std::cout << ' ' << x;
    std::cout << '\n';
}

void report(const char* name, const Wheels& u, double r, double L, double limit) {
    const auto fit = reconstruct(u, r, L);
    const auto rebuilt = wheel_rates(fit, r, L);
    Wheels residual{};
    double norm = 0;
    for (std::size_t i=0; i<u.size(); ++i) {
        residual[i] = u[i] - rebuilt[i];
        norm = std::hypot(norm, residual[i]);
    }
    const double gap = u[0]+u[1]-u[2]-u[3];
    const double tol = 1e-9 * std::max({1.0, limit, peak(u)});
    std::cout << '\n' << name << '\n';
    show("wheel input (rad/s)       ", u);
    show("fit (rad/s, m/s, m/s)     ", fit);
    show("reconstructed (rad/s)     ", rebuilt);
    show("input - rebuilt (rad/s)   ", residual);
    std::cout << "gap = " << gap << ", residual norm = " << norm << " rad/s\n"
              << "compatible: " << (norm <= tol)
              << ", input within limit: " << (peak(u) <= limit+tol)
              << ", fit within limit: " << (peak(rebuilt) <= limit+tol) << '\n';
}

int main() {
    const double r=0.05, ell=0.25, width_half=0.15, limit=10.0; // m, m, m, rad/s
    const Twist twist{0.5, 0.30, 0.20};
    for (double x : {r, ell, width_half, limit})
        if (!std::isfinite(x) || x <= 0)
            throw std::invalid_argument("Expected positive finite geometry and limit");
    for (double x : twist)
        if (!std::isfinite(x)) throw std::invalid_argument("Expected finite twist");
    const double L = ell + width_half;
    const auto u = wheel_rates(twist, r, L);
    for (double x : u)
        if (!std::isfinite(x)) throw std::overflow_error("Invalid wheel rate");
    const double top = peak(u);
    const double factor = top > limit ? limit/top : 1.0;
    Wheels scaled{}, clipped{};
    for (std::size_t i=0; i<u.size(); ++i) {
        scaled[i] = factor*u[i];
        clipped[i] = std::clamp(u[i], -limit, limit);
    }
    std::cout << std::fixed << std::setprecision(6) << std::boolalpha
              << "uniform scale = " << factor << '\n';
    report("requested", u, r, L, limit);
    report("uniform scaling", scaled, r, L, limit);
    report("individual clipping", clipped, r, L, limit);
}
