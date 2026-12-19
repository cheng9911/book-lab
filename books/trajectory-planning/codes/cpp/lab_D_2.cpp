#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=0.5;
    double y=abs(sin(pi*x))/pi;
    cout.precision(15);
    cout << y << endl;
}
