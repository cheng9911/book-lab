#include <array>
#include <cmath>
#include <stdexcept>
#include <iostream>
std::array<double,4> quintic(double D,double T,double t){
    if(!(std::isfinite(D)&&std::isfinite(T)&&T>0&&t>=0&&t<=T))
        throw std::invalid_argument("invalid time or displacement");
    double u=t/T;
    return {D*u*u*u*(10-15*u+6*u*u),30*D*u*u*(1-u)*(1-u)/T,
      60*D*u*(1-u)*(1-2*u)/(T*T),60*D*(1-6*u+6*u*u)/(T*T*T)};
}
int main(){std::cout.precision(15);for(double x:quintic(100,1.2,0.6))std::cout<<x<<" ";}
