#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-4, -3, -.1};
    for (double t : samples) {
        double value = -1-t;
        cout << t << " " << value << '\n';
    }
}
