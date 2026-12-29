#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-1.5, -.6, .3};
    for (double t : samples) {
        double value = 2*(t+.6)*(t+.6)+.72;
        cout << t << " " << value << '\n';
    }
}
