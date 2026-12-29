// C++11. One second, positive orientation.
#include <cmath>
#include <iostream>
int main() {
    double pi=std::acos(-1.), goal=0.04, r=std::sqrt(goal/(2*pi));
    for(int n=8; n<=128; n*=2) {
        double twice=0;
        for(int k=0; k<n; ++k) {
            double a=2*pi*k/n, b=2*pi*((k+1)%n)/n;
            twice+=r*r*(std::sin(a)*(1-std::cos(b))-std::sin(b)*(1-std::cos(a)));
        }
        std::cout << n << ' ' << twice/2 << ' ' << twice << ' ' << twice-goal << '\n';
    }
}
