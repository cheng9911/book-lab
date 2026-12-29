#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double pi = acos(-1.0);
    const double samples[] = {-90, 45, 90};
    for (double t : samples) {
        double value = sqrt(5+4*sin(2*t*(pi/180)));
        cout << t << " " << value << '\n';
    }
}
