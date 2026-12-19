#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=1;
    double y=sqrt(400/x)/(2*pi);
    cout.precision(15);
    cout << y << endl;
}
