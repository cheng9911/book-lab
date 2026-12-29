#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0, .15, .6};
    for (double t : samples) {
        double value = .72/(1-t);
        cout << t << " " << value << '\n';
    }
}
