// C++11, quasi-static planar box, SI units.
#include <algorithm>
#include <cmath>
#include <iostream>
#include <initializer_list>

int main() {
    double a=0.05, normal=10, weight=8, moment=0.08;
    double left=weight/2+moment/(2*a), right=weight-left;
    double vy=0.03, limit=0.04;
    struct Case { double mu, omega; };
    for (Case c : {Case{0.5,0.4}, Case{0.47,0.2}, Case{0.5,0.1}}) {
        double vl=vy-a*c.omega, vr=vy+a*c.omega;
        double df=c.mu*normal-std::max(std::abs(left),std::abs(right));
        double dv=limit-std::max(std::abs(vl),std::abs(vr));
        double residual=left*vl+right*vr-(weight*vy-moment*c.omega);
        std::cout << df << ' ' << dv << ' ' << residual << '\n';
    }
}
