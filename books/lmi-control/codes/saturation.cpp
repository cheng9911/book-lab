#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-3, 2, 3};
    for (double t : samples) {
        double value = max(-1.0,min(t,1.0));
        cout << t << " " << value << '\n';
    }
}
