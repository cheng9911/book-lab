#include <iostream>
int main(){
    double a=1+100*.01,b=0;
    double s=2*a+.5*b+3,t=.5*a+b-1,x=s-3,y=t+1;
    std::cout<<s<<" "<<t<<" "<<(x-.5*y)/1.75<<" "<<(2*y-.5*x)/1.75<<"\n";
}
