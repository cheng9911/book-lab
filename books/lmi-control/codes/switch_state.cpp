#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, .5, 1};
    for (double t : samples) {
        double value = exp(2*t-3);
        cout << t << " " << value << '\n';
    }
}
