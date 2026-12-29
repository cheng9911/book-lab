#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0,100,230,300};
    for (double q : samples) {
        double elapsed=80+180+420+90+q;
        double slack=1000-elapsed;
        cout << q << " " << elapsed << " " << slack << '\n';
    }
}
