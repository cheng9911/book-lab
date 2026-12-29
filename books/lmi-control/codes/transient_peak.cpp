#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, 1, 6};
    for (double t : samples) {
        double value = 4*t*exp(-t);
        cout << t << " " << value << '\n';
    }
}
