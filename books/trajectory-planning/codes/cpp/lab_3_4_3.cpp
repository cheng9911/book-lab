#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=1.25;
    double y=4*pow(x/10000,1.0/3.0);
    cout.precision(15);
    cout << y << endl;
}
