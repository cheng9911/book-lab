#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0,0.01,0.03,0.1};
    for (double q : samples) {
        double w=0.001/(0.0001+q*q);
        double v=0.01*w;
        double residual=0.1-v;
        cout << q << " " << w << " " << v << " " << residual << '\n';
    }
}
