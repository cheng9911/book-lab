#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=20;
    double y=min(200.0,sqrt(500*x));
    cout.precision(15);
    cout << y << endl;
}
