#include <iostream>
int main(){
    for(double h=.5;h<=1;h+=.5){
        double y=0,v=1;
        for(int i=0;i<=8;++i){
            std::cout<<h<<" "<<i<<" "<<y<<" "<<v<<"\n";
            double a=-y-2*v;
            y+=h*v+h*h*a/2;
            v+=h*a;
        }
    }
}
