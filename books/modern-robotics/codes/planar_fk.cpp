// C++17. Planar two-link arm. Metres and radians.
#include <cmath>
#include <iostream>
#include <stdexcept>
#include <initializer_list>

struct Point { double x, y; };
Point turn(Point p, double x, double t) {
    double dx=p.x-x, c=std::cos(t), s=std::sin(t);
    return {x+c*dx-s*p.y, s*dx+c*p.y};
}
struct Poses { Point direct, space, body, toolX; };
Poses planar_fk(double q1, double q2, double a=0.1, double b=0.1) {
    for(double value : {a,b,q1,q2})
        if(!std::isfinite(value)) throw std::invalid_argument("nonfinite input");
    if(a<=0 || b<=0) throw std::invalid_argument("expected positive lengths");
    Point u{std::cos(q1+q2),std::sin(q1+q2)};
    Point direct{a*std::cos(q1)+b*u.x, a*std::sin(q1)+b*u.y};
    Point space=turn(turn({a+b,0},a,q2),0,q1);
    Point body=turn(turn({0,0},-b,q2),-(a+b),q1);
    body.x+=a+b;
    return {direct,space,body,u};
}
int main() {
    const double pi=std::acos(-1.);
    auto fk=planar_fk(pi/6,pi/3);
    std::cout << "direct, space, body, unit tool x:\n";
    for(Point p : {fk.direct,fk.space,fk.body,fk.toolX})
        std::cout << p.x << " " << p.y << "\n";
    std::cout << "position differences (m):\n";
    for(Point p : {fk.space,fk.body})
        std::cout << std::hypot(p.x-fk.direct.x,p.y-fk.direct.y) << "\n";
}
