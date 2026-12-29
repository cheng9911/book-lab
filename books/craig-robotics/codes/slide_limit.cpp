#include <iostream>
#include <initializer_list>
int main() {
    const double D = 0.1;
    for (double T : {1., 0.5, 0.6}) {
        double a = 6*D/(T*T);
        std::cout << 1.5*D/T << " " << a << " " << 2*a << "\n";
    }
}
