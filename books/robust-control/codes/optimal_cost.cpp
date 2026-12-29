#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-3, 2, 3};
    for (double t : samples) {
        double value = 3*t*t;
        cout << t << " " << value << '\n';
    }
}
