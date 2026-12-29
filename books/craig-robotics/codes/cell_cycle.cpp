#include <algorithm>
#include <iostream>
int main(){
    for(int v=3;v<=9;v+=3){
        int first=v+2+6,cycle=2+std::max(v,6);
        std::cout<<v<<" "<<first<<" "<<cycle<<" "<<first+2*cycle<<"\n";
    }
}
