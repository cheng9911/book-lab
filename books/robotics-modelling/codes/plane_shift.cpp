#include <iostream>
int main(){
    double rows[][2]={{500,20},{1000,40},{750,30}};
    for(const auto& p:rows) std::cout<<p[0]<<" "<<p[1]<<" "<<800*p[1]/p[0]<<"\n";
}
