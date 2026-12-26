#include <cmath>
#include <array>
#include <optional>
#include <stdexcept>
// C++17。空表示无可行进度加速度。
std::optional<std::array<double,2>> time_window(double s,double v) {
    if(!std::isfinite(s)||!std::isfinite(v)||s<0||s>1||v<0)
        throw std::invalid_argument("invalid state");
    double u=0.5+8*(s-0.5)*(s-0.5)-v*v;
    if(u<0) return std::nullopt;
    return std::array<double,2>{-u,u};
}
