#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=60;
    double y=abs(cos(pi*x/180));
    cout.precision(15);
    cout << y << endl;
}
