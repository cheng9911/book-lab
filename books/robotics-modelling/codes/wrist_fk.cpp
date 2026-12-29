#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double pi = acos(-1.0);
    const double samples[] = {0,90,180};
    for (double q : samples) {
        double u=q*pi/180;
        double x=400+200*cos(u);
        double y=200*sin(u);
        double radius=sqrt((x-100)*(x-100)+y*y);
        cout << q << " " << x << " " << y << " " << radius << '\n';
    }
}
