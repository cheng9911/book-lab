#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-1, 1};
    for (double t : samples) {
        double value = 1/(2-t);
        cout << t << " " << value << '\n';
    }
}
