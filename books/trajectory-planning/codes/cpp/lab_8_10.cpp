#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=6*x*(1-x)*(1-x)+18*x*x*(1-x)+10*pow(x,3);
    cout.precision(15);
    cout << y << endl;
}
