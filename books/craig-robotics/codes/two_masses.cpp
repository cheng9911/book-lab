#include <iostream>
#include <cmath>
int main() {
    // q1 = 0 rad. q2, speed pair, acceleration pair
    const double states[][5]={{0,0,0,0,0},{0,0,0,2,0},{std::acos(-1.)/2,1,2,0,3}};
    for (const auto& z : states) {
        double c=std::cos(z[0]),s=std::sin(z[0]),u=z[1],v=z[2],x=z[3],y=z[4];
        double t1=(.22+.12*c)*x+(.04+.06*c)*y-.06*s*(2*u*v+v*v)+9.81*(.6+.2*c);
        double t2=(.04+.06*c)*x+.04*y+.06*s*u*u+9.81*.2*c;
        std::cout << t1 << " " << t2 << "\n";
    }
}
