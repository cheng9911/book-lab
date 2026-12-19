#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.25;
    double y=exp(4-1/(x*(1-x)));
    cout.precision(15);
    cout << y << endl;
}
