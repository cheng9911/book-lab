#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=60;
    double y=min(1.5,x/60);
    cout.precision(15);
    cout << y << endl;
}
