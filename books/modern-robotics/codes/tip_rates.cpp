#include <array>
#include <cmath>
#include <stdexcept>
// 两杆各长 1 m，角度 rad，速率 rad/s，机器人对外点力 N
// 返回 vx,vy (m/s), 肩肘转矩 (N·m), 功率残差 (W)
std::array<double,5> tip_rates(double a,double b,double u,double v,double fx,double fy) {
    for(double x:{a,b,u,v,fx,fy})
        if(!std::isfinite(x)) throw std::invalid_argument("input");
    double s=std::sin(a+b), c=std::cos(a+b);
    double A=-std::sin(a)-s,B=std::cos(a)+c;
    double x=A*u-s*v,y=B*u+c*v,t=A*fx+B*fy,w=-s*fx+c*fy;
    return {x,y,t,w,t*u+w*v-fx*x-fy*y};
}
