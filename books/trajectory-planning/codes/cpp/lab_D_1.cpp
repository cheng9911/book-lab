#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=10;
    double y=abs(cos(pi*x*0.05));
    cout.precision(15);
    cout << y << endl;
}
