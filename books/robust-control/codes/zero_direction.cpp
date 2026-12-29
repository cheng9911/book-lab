#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double pi = acos(-1.0);
    const double samples[] = {0, 90, 180};
    for (double t : samples) {
        double value = abs(sin(t*(pi/180)));
        cout << t << " " << value << '\n';
    }
}
