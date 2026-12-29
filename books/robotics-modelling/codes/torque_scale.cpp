#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0.25,0.5,0.6,1};
    for (double q : samples) {
        double dyn=8*q*q;
        double drag=2*q;
        double total=dyn+drag+6;
        cout << q << " " << dyn << " " << drag << " " << total << '\n';
    }
}
