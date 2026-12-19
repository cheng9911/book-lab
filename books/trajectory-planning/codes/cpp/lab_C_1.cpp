#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=sqrt(pow(1-x,2)+x*x);
    cout.precision(15);
    cout << y << endl;
}
