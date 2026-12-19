#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.1;
    double y=2*abs(sin(5*pi*x));
    cout.precision(15);
    cout << y << endl;
}
