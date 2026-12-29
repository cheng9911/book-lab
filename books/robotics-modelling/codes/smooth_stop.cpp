#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {0.6,0.643,0.9};
    for (double q : samples) {
        double vthree=180/q;
        double vfive=225/q;
        double acc=720/(q*q);
        cout << q << " " << vthree << " " << vfive << " " << acc << '\n';
    }
}
