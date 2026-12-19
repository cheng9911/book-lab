#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.25;
    double y=60*(1-cos(4*pi*x));
    cout.precision(15);
    cout << y << endl;
}
