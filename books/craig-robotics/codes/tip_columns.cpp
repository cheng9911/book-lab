#include <iostream>
#include <cmath>
#include <complex>
using Vec = std::complex<double>;
Vec pos(double x,double y) {
    return std::polar(.3,x)+std::polar(.2,x+y);
}
int main() {
    double u=0,v=std::acos(-1.)/2,h=1e-5;
    for (int i=0;i<2;++i) {
        double x=h*(1-i),y=h*i;
        Vec fd=(pos(u+x,v+y)-pos(u-x,v-y))/(2*h);
        Vec col=Vec(0,1)*(std::polar(.3*(1-i),u)+std::polar(.2,u+v));
        std::cout << col << " " << fd << "\n";
    }
}
