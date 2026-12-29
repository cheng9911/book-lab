#include <iostream>
int main(){
    double pairs[][2]={{2,2},{2,6},{-2,2}};
    for(const auto& p:pairs){
        double L=p[0],R=p[1];
        std::cout<<.05*(R+L)/2<<" "<<.05*(R-L)/.4<<"\n";
    }
}
