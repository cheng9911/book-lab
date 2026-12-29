// C++11. Vertical lifting, SI. Finger gravity compensated.
#include <algorithm>
#include <cmath>
#include <iostream>
#include <initializer_list>

int main() {
    struct Case { double a, pressure; };
    for (Case c : {Case{0.2,10}, Case{0.5,10}, Case{1,10}, Case{1,11}}) {
        double a=c.a, total=0.8*(10+a);
        double left=(total+0.08/0.05)/2, right=total-left;
        double ul=left+0.1*a, ur=right+0.1*a;
        double margin=0.5*c.pressure-std::max(std::abs(left),std::abs(right));
        std::cout << ul << ' ' << ur << ' ' << margin << ' '
                  << ul+ur-8-a << ' ' << 0.05*(right-left)+0.08 << '\n';
    }
}
