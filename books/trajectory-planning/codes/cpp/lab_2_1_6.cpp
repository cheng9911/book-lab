#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=14000*pow(x*(1-x),3);
    cout.precision(15);
    cout << y << endl;
}
