#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {.25, .5, 1};
    for (double t : samples) {
        double value = 8*t*t-.5/(t*t);
        cout << t << " " << value << '\n';
    }
}
