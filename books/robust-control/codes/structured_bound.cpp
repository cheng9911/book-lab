#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {.1, .25, 1};
    for (double t : samples) {
        double value = max(8*t,.5/t);
        cout << t << " " << value << '\n';
    }
}
