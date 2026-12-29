#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, 12};
    for (double t : samples) {
        double value = 3/hypot(2,t);
        cout << t << " " << value << '\n';
    }
}
