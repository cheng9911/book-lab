#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=1.5;
    double y=2*abs(sin(pi*x))/x;
    cout.precision(15);
    cout << y << endl;
}
