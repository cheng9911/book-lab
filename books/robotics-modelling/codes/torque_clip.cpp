#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {1.8,2.2,2.5,3};
    for (double q : samples) {
        double virtualacc=1-20*0.1+100*0.02;
        double command=min(q,0.5*virtualacc+2);
        double actual=(command-2)/0.5;
        cout << q << " " << virtualacc << " " << command << " " << actual << '\n';
    }
}
