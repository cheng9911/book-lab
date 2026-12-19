#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=90;
    double y=100*(1-cos(x*pi/360));
    cout.precision(15);
    cout << y << endl;
}
