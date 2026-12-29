#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0,100,160,200,240};
    for (double q : samples) {
        double current=min(4.0,(24-0.1*q)/2);
        double torque=0.1*current;
        double power=torque*q;
        cout << q << " " << current << " " << torque << " " << power << '\n';
    }
}
