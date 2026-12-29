#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, 1.98, 3};
    for (double t : samples) {
        double value = t-2;
        cout << t << " " << value << '\n';
    }
}
