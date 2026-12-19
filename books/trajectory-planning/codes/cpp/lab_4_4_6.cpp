#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=2*pow(9,x)/(1+pow(9,x));
    cout.precision(15);
    cout << y << endl;
}
