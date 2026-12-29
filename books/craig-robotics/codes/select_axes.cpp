#include <iostream>
int main(){
    int p[]={3,9,-2},f[]={1,6,4};
    for(int n=0;n<3;++n){
        for(int i=0;i<3;++i) std::cout<<(i==n?f[i]:p[i])<<" ";
        std::cout<<"\n";
    }
}
