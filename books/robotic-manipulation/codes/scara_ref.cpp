// C++11. SCARA geometric reference. Units: m, rad.
#include <cmath>
#include <iostream>
int main() {
    const double h = std::acos(-1.0)/2;
    struct Pose { double a,b,c,d; };
    Pose cases[] = {{0,0,0,0},{h,-h,h,0.04},{0,0,h,0}};
    for (auto p : cases) {
        double x = -0.3*std::sin(p.a)-0.2*std::sin(p.a+p.b);
        double y =  0.3*std::cos(p.a)+0.2*std::cos(p.a+p.b);
        std::cout << x << ' ' << y << ' ' << p.d << ' ' << p.a+p.b+p.c << '\n';
    }
}
