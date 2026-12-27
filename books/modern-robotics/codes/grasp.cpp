// Section 12.3. g++ -std=c++17 grasp.cpp -o grasp
// Force balance for sticking only. N and m. u = -ax/g. No actuator limits.
#include <algorithm>
#include <cmath>
#include <iostream>
#include <stdexcept>

void check_hold(double u, double mu, double W=10, double ell=.01) {
    if (!std::isfinite(u) || !std::isfinite(mu) || !std::isfinite(W) ||
        !std::isfinite(ell) || mu<0 || W<=0 || ell<=0)
        throw std::invalid_argument("Invalid input");
    // Bottom force (H,N) at (-3*ell,-ell); upper (-P,0) at (ell,ell).
    const double N=W, H=(3-u)*W/2, P=(3+u)*W/2;
    const double margin=std::min(mu*N-std::abs(H),P);
    const char* state=margin < -1e-10*W ? "outside" :
                      margin <= 1e-10*W ? "boundary" : "inside";
    std::cout << "u=" << u << " mu=" << mu << " H,N,P=" << H << ' ' << N << ' ' << P
              << " res=" << H-P+u*W << ' ' << N-W << ' ' << ell*(-3*N+H+P)
              << " margin=" << margin << ' ' << state << '\n';
}
int main() {
    for (int u : {-4,0,1,2,3,5,6}) check_hold(u,1);
    check_hold(2,.5);
}
