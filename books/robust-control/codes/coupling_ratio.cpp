#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {1.1, 2, 3};
    for (double t : samples) {
        double value = 1/(t*t-1);
        cout << t << " " << value << '\n';
    }
}
