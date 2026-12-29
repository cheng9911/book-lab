#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-2, 1, 2};
    for (double t : samples) {
        double value = 2-t*t;
        cout << t << " " << value << '\n';
    }
}
