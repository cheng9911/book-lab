#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {1, 2, 12};
    for (double t : samples) {
        double value = 2*t/(1+t*t);
        cout << t << " " << value << '\n';
    }
}
