#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-3, 1, 3};
    for (double t : samples) {
        double value = abs(t)-2;
        cout << t << " " << value << '\n';
    }
}
