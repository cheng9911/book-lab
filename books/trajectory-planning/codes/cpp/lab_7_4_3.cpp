#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=50;
    double y=sqrt(1+pow(0.02*x,2));
    cout.precision(15);
    cout << y << endl;
}
