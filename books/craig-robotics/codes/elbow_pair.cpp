// Regular, reachable planar target. Units: mm and degrees.
#include <cmath>
#include <initializer_list>
#include <iostream>
int main() {
    using namespace std;
    double x=300,y=200,a=300,b=200,pi=acos(-1.);
    double c=(x*x+y*y-a*a-b*b)/(2*a*b);
    if (abs(c)>=1) return 1;
    for (int sign : {1,-1}) {
        double s=sign*sqrt(1-c*c);
        double v=atan2(s,c),u=atan2(y,x)-atan2(b*s,a+b*c),w=pi/2-u-v;
        double X=a*cos(u)+b*cos(u+v)+50*cos(u+v+w);
        double Y=a*sin(u)+b*sin(u+v)+50*sin(u+v+w);
        cout<<u*180/pi<<" "<<v*180/pi<<" "<<w*180/pi<<" "<<X<<" "<<Y<<"\n";
    }
}
