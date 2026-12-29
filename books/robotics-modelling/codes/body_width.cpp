#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double pi = acos(-1.0);
    const double samples[] = {0,10,30,90};
    for (double q : samples) {
        double u=q*pi/180;
        double width=sin(u)+0.4*cos(u);
        double clearance=0.6-width;
        cout << q << " " << width << " " << clearance << '\n';
    }
}
