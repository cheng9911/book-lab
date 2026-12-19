#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=(pow(1-x,2)+sqrt(2)*x*(1-x))/(pow(1-x,2)+sqrt(2)*x*(1-x)+x*x);
    cout.precision(15);
    cout << y << endl;
}
