#include <algorithm>
#include <array>
#include <cmath>
#include <stdexcept>
#include <iostream>
std::array<double,5> double_s(double D,double V,double A,double J,double t){
    for(double z:{D,V,A,J,t}) if(!std::isfinite(z)) throw std::invalid_argument("nonfinite");
    if(D<0||t<0||V<=0||A<=0||J<=0) throw std::invalid_argument("range");
    double r=std::min(A/J,std::sqrt(V/J)), b=r+V/(J*r), c=D/V-b;
    if(c<0){
        c=0;
        if(D>=2*A*A*A/(J*J)){r=A/J;b=r/2+std::sqrt(r*r/4+D/A);}
        else {r=std::cbrt(D/(2*J));b=2*r;}
    }
    double f=std::max(0.,b-2*r),H[]={r,f,r,c,r,f,r},L[]={J,0.,-J,0.,-J,0.,J};
    double q=0,v=0,a=0;
    for(int i=0;i<7;i++){
        double h=std::min(t,H[i]),j=L[i];
        q+=v*h+a*h*h/2+j*h*h*h/6;
        v+=a*h+j*h*h/2;a+=j*h;
        if(t<H[i])return {2*b+c,q,v,a,j};
        t-=h;
    }
    return {2*b+c,q,v,a,0};
}
int main(){std::cout.precision(15);for(double x:double_s(100,200,500,5000,0.25))std::cout<<x<<" ";}
