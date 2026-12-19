#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.25;
    double y=8*x*(1-x)+2*x*x;
    cout.precision(15);
    cout << y << endl;
}
