#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {.125, .5, 1.5};
    for (double t : samples) {
        double value = max(4*t,1/t);
        cout << t << " " << value << '\n';
    }
}
