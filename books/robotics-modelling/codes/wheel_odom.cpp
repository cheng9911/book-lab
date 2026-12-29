#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {-0.1,0.1,0.3};
    for (double q : samples) {
        double angle=(q-0.1)/0.4;
        double u=angle/2;
        double ratio=abs(u)<1e-9 ? 1.0 : sin(u)/u;
        double chord=(q+0.1)*ratio/2;
        double x=chord*cos(u);
        double y=chord*sin(u);
        cout << q << " " << x << " " << y << " " << angle << '\n';
    }
}
