// SI units. Compile with C++11 or later.
#include <iostream>
#include <initializer_list>

int main() {
    const double r = 0.2, omega = 3, force = 10;
    struct Case { double baseSpeed, couple; };
    for (Case c : {Case{0,0}, Case{0.1,0}, Case{0,-0.5}}) {
        double direct = force * (c.baseSpeed + r * omega) + c.couple * omega;
        for (double q : {0., 0.08, r}) {
            double speed = c.baseSpeed + omega * q;
            double moment = (r - q) * force + c.couple;
            double power = speed * force + omega * moment;
            std::cout << "q=" << q << " m, P=" << power
                      << " W, residual=" << power-direct << " W\n";
        }
    }
}
