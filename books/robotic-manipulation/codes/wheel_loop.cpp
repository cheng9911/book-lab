// C++11. Wheel radius 100 mm, yaw and spin in radians.
#include <cmath>
#include <iostream>
#include <initializer_list>
struct Displacement { double x, y; };
Displacement loop(double e) {
    return {100*e*(std::cos(e)-1), 100*e*std::sin(e)};
}
int main() {
    for(double e : {0.4, 0.2, 0.1}) {
        auto a = loop(e), b = loop(-e);
        std::cout << e << ' ' << a.x << ' ' << a.y << ' '
                  << a.x+b.x << ' ' << a.y+b.y << '\n';
    }
}
