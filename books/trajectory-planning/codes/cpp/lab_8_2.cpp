#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=5;
    double y=sin(pi*x/180);
    cout.precision(15);
    cout << y << endl;
}
