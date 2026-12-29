#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-4,0,4};
    for (double q : samples) {
        double acc=5.0;
        double force=2*(10+0.3*acc);
        double back=0.3*force+0.06*acc+0.5*q;
        double energy=(0.06+2*0.3*0.3)*acc+6+0.5*q;
        double gap=back-energy;
        cout << q << " " << back << " " << energy << " " << gap << '\n';
    }
}
