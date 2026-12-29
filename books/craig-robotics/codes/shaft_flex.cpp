#include <iostream>
int main(){
    double k=1/(1./(10*10*500)+1./5000);
    for(int t=0;t<=10;t+=5) std::cout<<t<<" "<<k<<" "<<t/k<<"\n";
}
