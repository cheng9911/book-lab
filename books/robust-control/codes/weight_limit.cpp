#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, 10, 60};
    for (double t : samples) {
        double value = hypot(t,.1)/hypot(.5*t,10);
        cout << t << " " << value << '\n';
    }
}
