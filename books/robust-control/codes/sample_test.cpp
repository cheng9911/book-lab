#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, .7, .9};
    for (double t : samples) {
        double value = 1-3*t*t+t*t*t*t;
        cout << t << " " << value << '\n';
    }
}
