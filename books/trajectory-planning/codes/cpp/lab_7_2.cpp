#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=8;
    double y=sqrt(0.09+x*x/400);
    cout.precision(15);
    cout << y << endl;
}
