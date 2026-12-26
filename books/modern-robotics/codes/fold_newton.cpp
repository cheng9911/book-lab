#include <algorithm>
#include <cmath>
#include <stdexcept>
struct Fold {double shoulder, residual; int steps; const char* status;};
// 输入肩角 rad，肘角 −2a，目标 (1,0) m
Fold fold_newton(double a) {
    if(!std::isfinite(a)) throw std::invalid_argument("angle");
    for(int k=0;;++k) {
        double r=2*std::cos(a)-1;
        if(std::abs(r)<1e-9) return {a,r,k,"ok"};
        if(k==30) return {a,r,k,"limit"};
        if(std::abs(std::sin(a))<1e-10) return {a,r,k,"stalled"};
        a+=std::clamp(r/(2*std::sin(a)),-0.5,0.5);
    }
}
