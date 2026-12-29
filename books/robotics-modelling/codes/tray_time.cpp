#include <iostream>
int main(){
    double times[]={.4,.6,.658},D=120;
    for(double t:times) std::cout<<t<<" "<<1.5*D/t<<" "<<6*D/(t*t)<<"\n";
}
