// C++11. Point and joint powers in SI units.
#include <cmath>
#include <iostream>

struct Point { double x, y; };
Point wrist(double t) {
    double heading = std::acos(-1.0)/2 + t/2;
    return {0.4*std::cos(t)+0.2*std::cos(heading),
            0.4*std::sin(t)+0.2*std::sin(heading)};
}
int main() {
    const double h = 1e-5, fx = 3, fy = 4;
    Point p = wrist(0), a = wrist(h), b = wrist(-h);
    double power = (fx*(a.x-b.x)+fy*(a.y-b.y))/(2*h);
    double m1 = p.x*fy - p.y*fx, m2 = (p.x-0.4)*fy - p.y*fx;
    std::cout << power << " " << m1-0.5*m2 << "\n";
}
