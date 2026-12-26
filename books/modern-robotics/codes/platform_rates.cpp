#include <array>
#include <cmath>
#include <stdexcept>
// 三腿 RPR，输入中心位姿与速度，m、rad、s，返回三行长度与伸速
std::array<std::array<double,2>,3> platform_rates(
    double x,double y,double phi,double vx,double vy,double w) {
    for(double a:{x,y,phi,vx,vy,w})
        if(!std::isfinite(a)) throw std::invalid_argument("input");
    std::array<std::array<double,2>,3> rows{};
    for(int i=0;i<3;++i) {
        double t=i*2*std::acos(-1.0)/3, c=std::cos(t+phi), s=std::sin(t+phi);
        double dx=x+c-2*std::cos(t),dy=y+s-2*std::sin(t),L=std::hypot(dx,dy);
        if(L<1e-10) throw std::domain_error("leg direction undefined");
        rows[i]={L,(dx*(vx-w*s)+dy*(vy+w*c))/L};
    }
    return rows;
}
