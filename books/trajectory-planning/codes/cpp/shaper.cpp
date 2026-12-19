#include <array>
#include <cmath>
#include <complex>
#include <stdexcept>
#include <iostream>
std::array<double,8> shaper(double f,double z,double r){
    if(!(std::isfinite(f)&&std::isfinite(r)&&f>0&&r>0&&z>=0&&z<1))
        throw std::invalid_argument("invalid mode");
    double pi=std::acos(-1.),w=2*pi*f,d=pi/(w*std::sqrt(1-z*z));
    double k=std::exp(-z*w*d),a=1/(1+k),b=k/(1+k);
    double h=std::abs(a*std::exp(std::complex<double>(-z*w*r*d,pi*r))+b);
    return {d,a,b,a*a,2*a*b,b*b,h,h*h};
}
int main(){std::cout.precision(15);for(double x:shaper(8,.05,1.1))std::cout<<x<<" ";}
