#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=1;
    double y=(1+6*x)/(1+4*x);
    cout.precision(15);
    cout << y << endl;
}
