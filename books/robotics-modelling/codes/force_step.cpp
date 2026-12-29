#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0.01,0.02,0.04,0.05};
    for (double q : samples) {
        double factor=1-50*q;
        double pressure=6+50*q*4;
        double delta=10-pressure;
        cout << q << " " << factor << " " << pressure << " " << delta << '\n';
    }
}
