#include <iostream>
int main(){
    for(int i=0;i<=4;++i){
        double s=i/4.;
        std::cout<<2*s<<" "<<60*s*s*(3-2*s)<<" "<<60*s*s*s*(10-15*s+6*s*s)
                 <<" "<<180*s*(1-s)<<" "<<900*s*s*(1-s)*(1-s)<<"\n";
    }
}
