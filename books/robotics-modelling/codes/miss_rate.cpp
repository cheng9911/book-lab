#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;
int main() {
    const double samples[] = {1,100,299,500};
    for (double q : samples) {
        double miss=pow(0.99,q);
        double hit=1-miss;
        cout << q << " " << miss << " " << hit << '\n';
    }
}
