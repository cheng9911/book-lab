#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=160;
    double y=min(2.5,sqrt(x/40));
    cout.precision(15);
    cout << y << endl;
}
