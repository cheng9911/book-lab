#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=10;
    double y=50-sqrt(2500-x*x/4);
    cout.precision(15);
    cout << y << endl;
}
