#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=0.5-9*cos(pi*x)/16+cos(3*pi*x)/16;
    cout.precision(15);
    cout << y << endl;
}
