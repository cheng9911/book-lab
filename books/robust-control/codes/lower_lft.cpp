#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-1, 1, 1.5};
    for (double t : samples) {
        double value = 2+12*t/(1-.5*t);
        cout << t << " " << value << '\n';
    }
}
