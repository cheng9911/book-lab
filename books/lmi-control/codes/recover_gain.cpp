#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-6, -4, 1};
    for (double t : samples) {
        double value = 1+t/2;
        cout << t << " " << value << '\n';
    }
}
