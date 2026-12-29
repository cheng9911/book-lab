#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {.5, 2, 6};
    for (double t : samples) {
        double value = 125/(2*t);
        cout << t << " " << value << '\n';
    }
}
