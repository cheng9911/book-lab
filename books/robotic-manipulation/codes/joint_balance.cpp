// Horizontal arm in SI. Local trajectory u=t+t^2, v=pi/2-t/2.
#include <cmath>
#include <iostream>

double kinetic(double t) {
    double u=t+t*t, w=std::acos(-1.0)/2+t/2+t*t;
    double du=1+2*t, dw=0.5+2*t;
    double vx=-0.4*std::sin(u)*du-0.1*std::sin(w)*dw;
    double vy=0.4*std::cos(u)*du+0.1*std::cos(w)*dw;
    return (2*0.4*0.4/3*du*du+vx*vx+vy*vy+0.2*0.2/12*dw*dw)/2;
}
int main() {
    const double h=1e-5, du=1, dv=-0.5, fx=3, fy=4;
    double m1=0.28*2-0.04*(2*du*dv+dv*dv)-(0.4*fy-0.2*fx);
    double m2=(0.2*0.2/3)*2+0.04*du*du+0.2*fx;
    double power=m1*du+m2*dv-0.1*fx+0.4*fy;
    std::cout << m1 << ' ' << m2 << ' ' << power << ' '
              << (kinetic(h)-kinetic(-h))/(2*h) << '\n';
}
