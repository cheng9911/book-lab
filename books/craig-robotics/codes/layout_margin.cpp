#include <iostream>
int main(){
    int gaps[]={4,6,9};
    for(int err=1;err<=5;err+=2)
        for(int d:gaps) std::cout<<err<<" "<<d-err<<" "<<(d-err>=2)<<"\n";
}
