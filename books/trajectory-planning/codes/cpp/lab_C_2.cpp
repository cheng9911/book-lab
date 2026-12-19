#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=cos(2*pi*x/3);
    cout.precision(15);
    cout << y << endl;
}
