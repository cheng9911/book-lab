#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=((2*x-3)*x+4)*x-1;
    cout.precision(15);
    cout << y << endl;
}
