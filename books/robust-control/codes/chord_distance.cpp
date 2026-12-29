#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, 3, 8};
    for (double t : samples) {
        double value = abs(t-2)/sqrt(5*(1+t*t));
        cout << t << " " << value << '\n';
    }
}
