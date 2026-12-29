#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-2, 3, 4};
    for (double t : samples) {
        double value = 2*t-t*t+3;
        cout << t << " " << value << '\n';
    }
}
