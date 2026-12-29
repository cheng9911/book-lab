#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {10,20,40,80};
    for (double q : samples) {
        double depth=80/q;
        double delta=1000*(80/(q+1)-depth);
        double approx=-80000/(q*q);
        cout << q << " " << depth << " " << delta << " " << approx << '\n';
    }
}
