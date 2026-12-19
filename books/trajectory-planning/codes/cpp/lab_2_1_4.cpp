#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=1;
    double y=120*x*(1-x/2);
    cout.precision(15);
    cout << y << endl;
}
