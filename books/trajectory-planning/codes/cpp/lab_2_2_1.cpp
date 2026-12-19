#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.25;
    double y=10*pi*pi*cos(pi*x);
    cout.precision(15);
    cout << y << endl;
}
