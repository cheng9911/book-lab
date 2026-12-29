#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, .6, 1};
    for (double t : samples) {
        double value = 2*t-1.4;
        cout << t << " " << value << '\n';
    }
}
