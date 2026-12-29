#include <iostream>
#include <cmath>
struct Point {double x,y;};
Point link(Point p, double a, double q) {
    return {a+p.x*std::cos(q)-p.y*std::sin(q), p.x*std::sin(q)+p.y*std::cos(q)};
}
int main() {
    const double rad=std::acos(-1.)/180;
    const double angles[][2]={{0,0},{0,90},{90,-90},{20,35}};
    for (const auto& q : angles) {
        double u=q[0]*rad,v=q[1]*rad;
        Point p=link(link({200,0},300,v),0,u);
        std::cout << p.x << " " << p.y << " "
                  << p.x-(300*std::cos(u)+200*std::cos(u+v)) << " "
                  << p.y-(300*std::sin(u)+200*std::sin(u+v)) << "\n";
    }
}
